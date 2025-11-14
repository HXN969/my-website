-- 设置 Row Level Security (RLS) 策略
-- 即使表已存在，也需要运行此脚本来设置 RLS

-- 启用 Row Level Security
ALTER TABLE blog_posts ENABLE ROW LEVEL SECURITY;
ALTER TABLE comments ENABLE ROW LEVEL SECURITY;
ALTER TABLE projects ENABLE ROW LEVEL SECURITY;
ALTER TABLE contact_messages ENABLE ROW LEVEL SECURITY;

-- 删除可能存在的旧策略（如果已存在）
DROP POLICY IF EXISTS "Allow public read access on blog_posts" ON blog_posts;
DROP POLICY IF EXISTS "Allow public read access on projects" ON projects;
DROP POLICY IF EXISTS "Allow public read access on comments" ON comments;
DROP POLICY IF EXISTS "Allow public insert on comments" ON comments;
DROP POLICY IF EXISTS "Allow public insert on contact_messages" ON contact_messages;

-- 创建新的策略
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

