-- 插入示例数据（可选）
-- 如果表中已有数据，可以跳过此步骤

-- 插入示例博客文章
INSERT INTO blog_posts (title, content, author) VALUES
('欢迎来到我的博客', '这是我的第一篇博客文章。我将在这里分享我的技术见解和学习经验。希望你能在这里找到有价值的内容！', '张三'),
('React Hooks 入门指南', 'React Hooks 是 React 16.8 引入的新特性，它让我们可以在函数组件中使用状态和生命周期方法。这篇文章将介绍 useState、useEffect 等常用 Hooks。', '张三'),
('Supabase 使用体验', 'Supabase 是一个开源的 Firebase 替代品，提供了数据库、认证、存储等功能。使用 Supabase 可以快速构建全栈应用，无需自己搭建后端服务。', '张三'),
('Tailwind CSS 快速上手', 'Tailwind CSS 是一个实用优先的 CSS 框架，通过组合预定义的类来快速构建界面。它大大提高了开发效率，让样式编写变得更加简单。', '张三')
ON CONFLICT DO NOTHING; -- 如果数据已存在则跳过

-- 插入示例项目
INSERT INTO projects (title, description, tech_stack, link) VALUES
('个人网站', '使用 React 和 Supabase 构建的个人网站，包含博客、项目展示和联系功能', 'React, Supabase, Tailwind CSS, Vite', 'https://github.com'),
('待办事项应用', '一个功能完整的待办事项管理应用，支持添加、编辑、删除和标记完成', 'React, Node.js, MongoDB', 'https://github.com'),
('在线商城', '一个响应式的电商网站，包含商品展示、购物车和订单管理功能', 'React, Express, PostgreSQL', 'https://github.com')
ON CONFLICT DO NOTHING; -- 如果数据已存在则跳过

