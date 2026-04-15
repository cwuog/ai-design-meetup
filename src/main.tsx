import { octopusRum } from '@octopus-sdk/browser-rum';
import type { RumEvent } from '@octopus-sdk/browser-rum/lib/esm/rumEvent.type';

// Rush 预览 iframe 的唯一标识
const RUSH_PREVIEW_IFRAME_ID = 'rush-preview-iframe';

// Debug RUM 函数：将 RUM 事件上报到 Agent API
const __debugRum = function(event: RumEvent) {
  // 只在 Rush 预览 iframe 中执行
  // 通过 window.name 判断（iframe 的 name 属性会设置到 window.name）
  if (window.name !== RUSH_PREVIEW_IFRAME_ID || event.type !== 'error') {
    return;
  }

  try {
    fetch('https://ftwifyyavqb1-preview.rush.zhenguanyu.com//agent/api/rum/events', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        projectId: 'ftwifyyavqb1',
        event: event
      })
    }).catch(function(err) {
      console.warn('[RUM Debug] Failed to report error:', err);
    });
  } catch (err) {
    console.warn('[RUM Debug] Failed to report error:', err);
  }
};

octopusRum.init({
  site: 'octopus-ingest-cn.zhenguanyu.com',
  service: 'ftwifyyavqb1',
  env: 'online',
  version: '1776239762094',
  applicationId: '4c041b48-f590-4dcf-b8cd-2066ce6ef5ee',
  clientToken: 'eedc97bcaeca462c9b45798a6d3f0f1f',
  trackUserInteractions: true,
  trackResources: true,
  trackViewsManually: false,
  beforeSend: function(event) {
    // 过滤掉指向收集服务的事件，避免循环上报
    if (event.type === 'resource' &&
      (event as { resource?: { url?: string } }).resource?.url?.includes('https://ftwifyyavqb1-preview.rush.zhenguanyu.com//agent/api/rum/events')) {
      return false; // 不发送这个事件
    }

    // 调用 debug 函数上报到 Agent
    __debugRum(event);

    // 返回 true 继续正常上报到 Octopus
    return true;
  }
});import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import './index.css';
import App from './App.tsx';
import './hmr-bridge'; // 导入 HMR Bridge

const rootElement = document.getElementById('root');
if (rootElement) {
  createRoot(rootElement).render(
    <StrictMode>
      <App />
    </StrictMode>
  );
}
