// lib/supabase.ts
import { createClient } from "@supabase/supabase-js";

// 1. 安全读取环境变量（移除非空断言，增加显式校验）
const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL;
const supabaseAnonKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY;

// 2. 显式校验环境变量，给出清晰的错误提示
if (!supabaseUrl) {
  throw new Error(
    "NEXT_PUBLIC_SUPABASE_URL is missing in .env.local. " +
      "Please add it from your Supabase project settings > API.",
  );
}

if (!supabaseAnonKey) {
  throw new Error(
    "NEXT_PUBLIC_SUPABASE_ANON_KEY is missing in .env.local. " +
      "Please add it from your Supabase project settings > API.",
  );
}

// 3. 初始化 Supabase 客户端（增加类型安全和基础配置）
export const supabase = createClient(supabaseUrl, supabaseAnonKey, {
  // 可选：添加默认配置，提升开发体验
  auth: {
    persistSession: true, // 客户端持久化会话
    autoRefreshToken: true, // 自动刷新 token
  },
  // 可选：自定义请求超时
  global: {
    headers: {
      "Content-Type": "application/json",
    },
    fetch: fetch, // 使用浏览器/Node.js 的原生 fetch
  },
});

// 4. 导出类型（可选，TypeScript 项目推荐）
export type SupabaseClient = typeof supabase;
