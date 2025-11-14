-- 删除现有表的 SQL（如果需要重新创建）
-- ⚠️ 警告：这将删除所有现有数据！

-- 注意：由于外键约束，需要按正确顺序删除
DROP TABLE IF EXISTS comments CASCADE;
DROP TABLE IF EXISTS blog_posts CASCADE;
DROP TABLE IF EXISTS projects CASCADE;
DROP TABLE IF EXISTS contact_messages CASCADE;

