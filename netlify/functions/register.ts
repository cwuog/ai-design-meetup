import { createClient } from '@supabase/supabase-js';
import type { Handler } from '@netlify/functions';

// 从环境变量读取 Supabase 配置（在 Netlify 后台设置）
const supabase = createClient(
  process.env.SUPABASE_URL!,
  process.env.SUPABASE_ANON_KEY!
);

const handler: Handler = async (event) => {
  // 只允许 POST 请求
  if (event.httpMethod !== 'POST') {
    return { statusCode: 405, body: JSON.stringify({ error: 'Method not allowed' }) };
  }

  try {
    const body = JSON.parse(event.body || '{}');
    const { name, email, role, company, interests } = body;

    // 基础校验
    if (!name || !email || !role) {
      return {
        statusCode: 400,
        body: JSON.stringify({ error: '缺少必填字段' }),
      };
    }

    // 写入 Supabase 数据库
    const { error } = await supabase.from('registrations').insert({
      name,
      email,
      role,
      company: company || null,
      interests: interests || [],
      created_at: new Date().toISOString(),
    });

    if (error) {
      console.error('Supabase insert error:', error);
      return {
        statusCode: 500,
        body: JSON.stringify({ error: '保存失败，请稍后重试' }),
      };
    }

    return {
      statusCode: 200,
      body: JSON.stringify({ success: true, message: '报名成功' }),
    };
  } catch (err) {
    console.error('Function error:', err);
    return {
      statusCode: 500,
      body: JSON.stringify({ error: '服务器错误' }),
    };
  }
};

export { handler };
