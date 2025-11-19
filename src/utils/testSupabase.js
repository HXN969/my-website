// 测试 Supabase 连接和数据库操作
import { supabase } from '../lib/supabase.js'

async function testSupabase() {
  console.log('开始测试 Supabase 连接...')
  
  try {
    // 测试连接
    const { data, error } = await supabase.from('blog_posts').select('*').limit(1)
    
    if (error) {
      console.error('Supabase 连接错误:', error)
      return false
    }
    
    console.log('Supabase 连接成功!')
    console.log('当前博客文章数量:', data ? data.length : 0)
    
    // 测试其他表
    const projects = await supabase.from('projects').select('*')
    const comments = await supabase.from('comments').select('*')
    const contact_messages = await supabase.from('contact_messages').select('*')
    
    console.log('项目数量:', projects.data ? projects.data.length : 0)
    console.log('评论数量:', comments.data ? comments.data.length : 0)
    console.log('联系消息数量:', contact_messages.data ? contact_messages.data.length : 0)
    
    return true
  } catch (error) {
    console.error('测试过程中出现错误:', error)
    return false
  }
}

export { testSupabase }