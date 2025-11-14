# 个人网站项目

这是一个使用 React + Vite + Supabase + Netlify 构建的个人博客/作品集网站。

## 项目特点

- ✅ 至少 3 个独立页面（首页、博客、项目、关于）
- ✅ Supabase 数据库集成（3 张数据表）
- ✅ 响应式设计，使用 Tailwind CSS
- ✅ 支持 Netlify 部署

## 技术栈

- **前端框架**: React 18
- **构建工具**: Vite
- **路由**: React Router
- **样式**: Tailwind CSS
- **后端/数据库**: Supabase
- **部署**: Netlify

## 数据库表结构

### 1. blog_posts (博客文章表)
```sql
CREATE TABLE blog_posts (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  title TEXT NOT NULL,
  content TEXT NOT NULL,
  author TEXT NOT NULL,
  image_url TEXT,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);
```

### 2. comments (评论表)
```sql
CREATE TABLE comments (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  post_id UUID REFERENCES blog_posts(id) ON DELETE CASCADE,
  author_name TEXT NOT NULL,
  content TEXT NOT NULL,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);
```

### 3. projects (项目表)
```sql
CREATE TABLE projects (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  title TEXT NOT NULL,
  description TEXT NOT NULL,
  image_url TEXT,
  link TEXT,
  tech_stack TEXT,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);
```

### 4. contact_messages (联系消息表)
```sql
CREATE TABLE contact_messages (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  name TEXT NOT NULL,
  email TEXT NOT NULL,
  message TEXT NOT NULL,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);
```

## 安装和运行

### 1. 安装依赖
```bash
npm install
```

### 2. 配置 Supabase

1. 在 [Supabase](https://supabase.com) 创建新项目
2. 在项目设置中获取 URL 和 Anon Key
3. 创建 `.env` 文件：
```env
VITE_SUPABASE_URL=your_supabase_url
VITE_SUPABASE_ANON_KEY=your_supabase_anon_key
```

### 3. 设置数据库

在 Supabase SQL Editor 中执行以下 SQL 创建表：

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

-- 启用 Row Level Security (RLS) 并设置策略
ALTER TABLE blog_posts ENABLE ROW LEVEL SECURITY;
ALTER TABLE comments ENABLE ROW LEVEL SECURITY;
ALTER TABLE projects ENABLE ROW LEVEL SECURITY;
ALTER TABLE contact_messages ENABLE ROW LEVEL SECURITY;

-- 允许所有人读取博客文章和项目
CREATE POLICY "Allow public read access on blog_posts" ON blog_posts FOR SELECT USING (true);
CREATE POLICY "Allow public read access on projects" ON projects FOR SELECT USING (true);

-- 允许所有人插入评论和联系消息
CREATE POLICY "Allow public insert on comments" ON comments FOR INSERT WITH CHECK (true);
CREATE POLICY "Allow public insert on contact_messages" ON contact_messages FOR INSERT WITH CHECK (true);

-- 允许所有人读取评论
CREATE POLICY "Allow public read access on comments" ON comments FOR SELECT USING (true);
```

### 4. 插入示例数据（可选）

```sql
-- 插入示例博客文章
INSERT INTO blog_posts (title, content, author) VALUES
('欢迎来到我的博客', '这是我的第一篇博客文章。我将在这里分享我的技术见解和学习经验。', '作者'),
('React Hooks 入门指南', 'React Hooks 是 React 16.8 引入的新特性，它让我们可以在函数组件中使用状态和生命周期方法。', '作者'),
('Supabase 使用体验', 'Supabase 是一个开源的 Firebase 替代品，提供了数据库、认证、存储等功能。', '作者');

-- 插入示例项目
INSERT INTO projects (title, description, tech_stack, link) VALUES
('个人网站', '使用 React 和 Supabase 构建的个人网站', 'React, Supabase, Tailwind CSS', 'https://example.com'),
('待办事项应用', '一个功能完整的待办事项管理应用', 'React, Node.js, MongoDB', 'https://example.com');
```

### 5. 运行开发服务器
```bash
npm run dev
```

### 6. 构建生产版本
```bash
npm run build
```

## 部署到 Netlify

### 方法 1: 通过 Netlify CLI
```bash
# 安装 Netlify CLI
npm install -g netlify-cli

# 登录 Netlify
netlify login

# 初始化并部署
netlify init
netlify deploy --prod
```

### 方法 2: 通过 GitHub
1. 将代码推送到 GitHub 仓库
2. 在 [Netlify](https://netlify.com) 登录并创建新站点
3. 连接 GitHub 仓库
4. 设置构建命令: `npm run build`
5. 设置发布目录: `dist`
6. 添加环境变量:
   - `VITE_SUPABASE_URL`
   - `VITE_SUPABASE_ANON_KEY`
7. 部署

## 项目结构

```
my-website/
├── public/
├── src/
│   ├── components/
│   │   └── Navbar.jsx
│   ├── lib/
│   │   └── supabase.js
│   ├── pages/
│   │   ├── Home.jsx
│   │   ├── Blog.jsx
│   │   ├── Projects.jsx
│   │   └── About.jsx
│   ├── App.jsx
│   ├── main.jsx
│   └── index.css
├── index.html
├── package.json
├── vite.config.js
├── tailwind.config.js
├── netlify.toml
└── README.md
```

## 功能说明

1. **首页**: 展示网站介绍和功能概览
2. **博客**: 显示博客文章列表，支持查看文章详情和评论
3. **项目**: 展示项目作品集
4. **关于**: 个人介绍和联系表单

## 注意事项

- 确保在 Supabase 中正确配置了 Row Level Security (RLS) 策略
- 环境变量需要在 Netlify 部署时配置
- 所有表都需要启用 RLS 并设置适当的访问策略

## 许可证

MIT


