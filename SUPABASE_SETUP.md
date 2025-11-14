# Supabase 数据库设置指南

## 步骤 1: 创建 Supabase 项目

1. 访问 [https://supabase.com](https://supabase.com)
2. 注册/登录账户
3. 点击 "New Project" 创建新项目
4. 填写项目信息（名称、数据库密码等）
5. 等待项目创建完成（约 2 分钟）

## 步骤 2: 获取 API 密钥

1. 在项目仪表板中，点击左侧菜单的 "Settings" (设置)
2. 选择 "API"
3. 复制以下信息：
   - **Project URL** (项目 URL)
   - **anon public** key (匿名公钥)

## 步骤 3: 创建数据库表

1. 在 Supabase 项目仪表板中，点击左侧菜单的 "SQL Editor"
2. 点击 "New query"
3. 复制并执行以下 SQL 代码：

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

## 步骤 4: 设置 Row Level Security (RLS)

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

## 步骤 5: 插入示例数据（可选）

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

## 步骤 6: 配置本地环境变量

在项目根目录创建 `.env` 文件：

```env
VITE_SUPABASE_URL=你的项目URL
VITE_SUPABASE_ANON_KEY=你的匿名公钥
```

**注意**: `.env` 文件已添加到 `.gitignore`，不会被提交到 Git。

## 步骤 7: 验证设置

1. 运行 `npm run dev` 启动开发服务器
2. 访问网站并测试各个功能：
   - 查看博客文章列表
   - 查看文章详情和评论
   - 提交评论
   - 查看项目列表
   - 提交联系表单

## 常见问题

### Q: 为什么无法读取数据？
A: 检查 RLS 策略是否正确设置，确保有对应的 SELECT 策略。

### Q: 为什么无法插入数据？
A: 检查是否有对应的 INSERT 策略，以及字段是否都填写完整。

### Q: 如何查看数据库中的数据？
A: 在 Supabase 仪表板中，点击左侧菜单的 "Table Editor" 可以查看和编辑数据。

### Q: 如何修改表结构？
A: 在 Supabase 仪表板中，点击左侧菜单的 "Table Editor"，然后点击表名，可以添加、删除或修改列。

## 下一步

完成数据库设置后，请参考主 README.md 文件进行项目部署。

                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                            
