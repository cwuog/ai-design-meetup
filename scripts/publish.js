#!/usr/bin/env node

/**
 * 跨平台 publish 脚本
 * 功能：构建项目并将构建产物复制到 .rush/dist 目录
 * 兼容：Windows、macOS、Linux
 */

import { execSync } from 'node:child_process';
import { cpSync, existsSync, mkdirSync, rmSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';

// 获取当前脚本所在目录的父目录（项目根目录）
const __filename = fileURLToPath(import.meta.url);
const __dirname = dirname(__filename);
const projectRoot = join(__dirname, '..');

// 定义路径
const distDir = join(projectRoot, 'dist');
const rushDistDir = join(projectRoot, '.rush', 'dist');

console.log('🚀 开始 publish 流程...\n');

// 步骤 1: 安装依赖
console.log('📦 步骤 1/4: 安装依赖...');
try {
  execSync('npm install', {
    cwd: projectRoot,
    stdio: 'inherit',
  });
  console.log('✅ 依赖安装完成\n');
} catch (_error) {
  console.error('❌ 依赖安装失败\n');
  process.exit(1);
}

// 步骤 2: 构建项目（使用生产模式配置）
console.log('📦 步骤 2/4: 构建项目...');
try {
  // 使用宽松的生产构建配置
  execSync('npm run build:prod', {
    cwd: projectRoot,
    stdio: 'inherit',
  });
  console.log('✅ 构建完成\n');
} catch (_error) {
  console.error('❌ 构建失败\n');
  console.error(
    '💡 提示：如果遇到构建错误，请在 Rush Chat 中描述问题，AI 将帮你解决！\n'
  );
  process.exit(1);
}

// 步骤 3: 检查构建产物
if (!existsSync(distDir)) {
  console.error('❌ 构建产物目录不存在:', distDir);
  process.exit(1);
}

// 步骤 3: 清理并创建 .rush/dist 目录
console.log('🗑️  步骤 3/4: 准备目标目录...');
if (existsSync(rushDistDir)) {
  rmSync(rushDistDir, { recursive: true, force: true });
  console.log('   清理旧的 .rush/dist 目录');
}

mkdirSync(rushDistDir, { recursive: true });
console.log('   创建 .rush/dist 目录');
console.log('✅ 目标目录准备完成\n');

// 步骤 4: 复制构建产物
console.log('📋 步骤 4/4: 复制构建产物...');
try {
  cpSync(distDir, rushDistDir, {
    recursive: true,
    force: true,
  });
  console.log('✅ 复制完成\n');
} catch (error) {
  console.error('❌ 复制失败:', error.message);
  process.exit(1);
}

console.log('🎉 Publish 完成！');
console.log(`📁 构建产物已复制到: ${rushDistDir}`);
console.log('\n💡 如何预览（在项目根目录运行以下命令）：');
console.log('   npm run preview          # 推荐，访问 http://localhost:4173');
console.log('   npx serve .rush/dist     # 访问 http://localhost:3000');
console.log('\n⚠️  注意：不要使用 file:// 协议直接打开 index.html');
console.log('   原因：浏览器会阻止 ES 模块加载（安全策略）\n');
