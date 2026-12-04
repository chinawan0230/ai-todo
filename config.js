// ========================================================
// AI 待办管家 — 配置文件
// 当前为空云端配置：应用运行在「本机模式」（待办存浏览器 localStorage）
// 填入下面两项后，应用会自动切换为「云模式」并启用全部 AI 功能
// ========================================================
window.TODO_CONFIG = {
  // 应用标题（可自定义）
  APP_NAME: 'AI 待办管家',
  APP_SUBTITLE: '说句话，自动帮你管好待办',

  // 1. Supabase 项目地址（Project Settings -> Data API -> Project URL）
  SUPABASE_URL: 'https://etakqkrlyhuwkhxswaew.supabase.co',

  // 2. Supabase 公钥（Project Settings -> API Keys -> publishable key）
  SUPABASE_ANON_KEY: 'sb_publishable_ObqNETAolgZA6dSzxu6iOA_EK-qFU0C',

  // 3. 私人访问暗号（需与 Supabase Secrets 中的 TODO_PASSCODE 保持一致）
  PASSCODE: '1234',

  // 4. 常用任务分类（可按个人习惯自由增删改）
  CATEGORIES: ['工作', '项目', '学习', '行政', '生活'],
};
