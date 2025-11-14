# 配置完成说明

## ✅ Supabase 配置已完成

您的 Supabase 配置已经设置完成：

- **项目 URL**: `https://gpfyresdoufjawipnmdq.supabase.co`
- **Anon Key**: 已配置在 `src/lib/supabase.js` 中

## 📋 下一步操作

### 1. 创建数据库表

请在 Supabase 的 SQL Editor 中执行以下 SQL 来创建所需的表：

```sql
-- 创建博客文章表
CREATE TABLE blog_posts (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  title TEXT NOT NULL,
  content TEXT NOT NULL,
  author TEXT NOT NULL,
  image_url TEXT,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- 创建评论表
CREATE TABLE comments (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  post_id UUID REFERENCES blog_posts(id) ON DELETE CASCADE,
  author_name TEXT NOT NULL,
  content TEXT NOT NULL,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- 创建项目表
CREATE TABLE projects (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  title TEXT NOT NULL,
  description TEXT NOT NULL,
  image_url TEXT,
  link TEXT,
  tech_stack TEXT,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- 创建联系消息表
CREATE TABLE contact_messages (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  name TEXT NOT NULL,
  email TEXT NOT NULL,
  message TEXT NOT NULL,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);
```

### 2. 设置 Row Level Security (RLS)

执行以下 SQL 来启用 RLS 并设置访问策略：

```sql
-- 启用 Row Level Security
ALTER TABLE blog_posts ENABLE ROW LEVEL SECURITY;
ALTER TABLE comments ENABLE ROW LEVEL SECURITY;
ALTER TABLE projects ENABLE ROW LEVEL SECURITY;
ALTER TABLE contact_messages ENABLE ROW LEVEL SECURITY;

-- 允许所有人读取博客文章
CREATE POLICY "Allow public read access on blog_posts" 
ON blog_posts FOR SELECT 
USING (true);

-- 允许所有人读取项目
CREATE POLICY "Allow public read access on projects" 
ON projects FOR SELECT 
USING (true);

-- 允许所有人读取评论
CREATE POLICY "Allow public read access on comments" 
ON comments FOR SELECT 
USING (true);

-- 允许所有人插入评论
CREATE POLICY "Allow public insert on comments" 
ON comments FOR INSERT 
WITH CHECK (true);

-- 允许所有人插入联系消息
CREATE POLICY "Allow public insert on contact_messages" 
ON contact_messages FOR INSERT 
WITH CHECK (true);
```

### 3. 插入示例数据（可选）

```sql
-- 插入示例博客文章
INSERT INTO blog_posts (title, content, author) VALUES
('欢迎来到我的博客', '这是我的第一篇博客文章。我将在这里分享我的技术见解和学习经验。希望你能在这里找到有价值的内容！', '张三'),
('React Hooks 入门指南', 'React Hooks 是 React 16.8 引入的新特性，它让我们可以在函数组件中使用状态和生命周期方法。这篇文章将介绍 useState、useEffect 等常用 Hooks。', '张三'),
('Supabase 使用体验', 'Supabase 是一个开源的 Firebase 替代品，提供了数据库、认证、存储等功能。使用 Supabase 可以快速构建全栈应用，无需自己搭建后端服务。', '张三'),
('Tailwind CSS 快速上手', 'Tailwind CSS 是一个实用优先的 CSS 框架，通过组合预定义的类来快速构建界面。它大大提高了开发效率，让样式编写变得更加简单。', '张三');

-- 插入示例项目
INSERT INTO projects (title, description, tech_stack, link) VALUES
('个人网站', '使用 React 和 Supabase 构建的个人网站，包含博客、项目展示和联系功能', 'React, Supabase, Tailwind CSS, Vite', 'https://github.com'),
('待办事项应用', '一个功能完整的待办事项管理应用，支持添加、编辑、删除和标记完成', 'React, Node.js, MongoDB', 'https://github.com'),
('在线商城', '一个响应式的电商网站，包含商品展示、购物车和订单管理功能', 'React, Express, PostgreSQL', 'https://github.com');
```

### 4. 安装依赖并运行

```bash
# 安装依赖
npm install

# 运行开发服务器
npm run dev
```

### 5. 部署到 Netlify

1. 将代码推送到 GitHub
2. 在 Netlify 中连接 GitHub 仓库
3. 设置构建命令: `npm run build`
4. 设置发布目录: `dist`
5. 添加环境变量（可选，因为密钥已硬编码在代码中）：
   - `VITE_SUPABASE_URL`: `https://gpfyresdoufjawipnmdq.supabase.co`
   - `VITE_SUPABASE_ANON_KEY`: `eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6ImdwZnlyZXNkb3VmamF3aXBubWRxIiwicm9sZSI6ImFub24iLCJpYXQiOjE3NjI3NDAyODQsImV4cCI6MjA3ODMxNjI4NH0.mzSTrGY7zBwrSA3h5J02O7eFR8izPIR4jzmjbWNyTxU`

## ⚠️ 安全提示

**注意**: 当前配置中，Supabase 密钥直接写在代码中。对于生产环境，建议：

1. 使用环境变量（`.env` 文件）
2. 在 Netlify 中配置环境变量
3. 确保 RLS 策略正确设置，保护数据安全

## 🔍 验证配置

完成数据库设置后，访问以下页面验证功能：

- 首页: `http://localhost:5173/`
- 博客: `http://localhost:5173/blog`
- 项目: `http://localhost:5173/projects`
- 关于: `http://localhost:5173/about`

如果看到数据正常显示，说明配置成功！

