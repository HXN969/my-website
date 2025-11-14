-- 检查表是否存在的查询
-- 在 Supabase SQL Editor 中运行此查询来查看已存在的表

SELECT table_name 
FROM information_schema.tables 
WHERE table_schema = 'public' 
AND table_name IN ('blog_posts', 'comments', 'projects', 'contact_messages')
ORDER BY table_name;

