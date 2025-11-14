import { useState, useEffect } from 'react'
import { supabase } from '../lib/supabase'

export default function Blog() {
  const [posts, setPosts] = useState([])
  const [loading, setLoading] = useState(true)
  const [selectedPost, setSelectedPost] = useState(null)
  const [comments, setComments] = useState([])
  const [newComment, setNewComment] = useState({ author_name: '', content: '' })

  useEffect(() => {
    fetchPosts()
  }, [])

  useEffect(() => {
    if (selectedPost) {
      fetchComments(selectedPost.id)
    }
  }, [selectedPost])

  const fetchPosts = async () => {
    try {
      const { data, error } = await supabase
        .from('blog_posts')
        .select('*')
        .order('created_at', { ascending: false })

      if (error) throw error
      setPosts(data || [])
    } catch (error) {
      console.error('Error fetching posts:', error)
    } finally {
      setLoading(false)
    }
  }

  const fetchComments = async (postId) => {
    try {
      const { data, error } = await supabase
        .from('comments')
        .select('*')
        .eq('post_id', postId)
        .order('created_at', { ascending: false })

      if (error) throw error
      setComments(data || [])
    } catch (error) {
      console.error('Error fetching comments:', error)
    }
  }

  const handleSubmitComment = async (e) => {
    e.preventDefault()
    if (!selectedPost || !newComment.author_name || !newComment.content) {
      alert('请填写完整信息')
      return
    }

    try {
      const { error } = await supabase.from('comments').insert([
        {
          post_id: selectedPost.id,
          author_name: newComment.author_name,
          content: newComment.content,
        },
      ])

      if (error) throw error
      setNewComment({ author_name: '', content: '' })
      fetchComments(selectedPost.id)
    } catch (error) {
      console.error('Error submitting comment:', error)
      alert('评论提交失败，请检查 Supabase 配置')
    }
  }

  if (loading) {
    return (
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="text-center">加载中...</div>
      </div>
    )
  }

  if (selectedPost) {
    return (
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <button
          onClick={() => setSelectedPost(null)}
          className="mb-6 text-indigo-600 hover:text-indigo-800"
        >
          ← 返回博客列表
        </button>
        <article className="bg-white rounded-lg shadow-md p-8 mb-8">
          <h1 className="text-4xl font-bold mb-4">{selectedPost.title}</h1>
          <div className="text-gray-500 mb-6">
            作者: {selectedPost.author} |{' '}
            {new Date(selectedPost.created_at).toLocaleDateString('zh-CN')}
          </div>
          <div className="prose max-w-none">
            <p className="text-gray-700 whitespace-pre-wrap">
              {selectedPost.content}
            </p>
          </div>
        </article>

        <div className="bg-white rounded-lg shadow-md p-8">
          <h2 className="text-2xl font-bold mb-6">评论 ({comments.length})</h2>
          <form onSubmit={handleSubmitComment} className="mb-8">
            <div className="mb-4">
              <input
                type="text"
                placeholder="您的姓名"
                value={newComment.author_name}
                onChange={(e) =>
                  setNewComment({ ...newComment, author_name: e.target.value })
                }
                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-transparent"
              />
            </div>
            <div className="mb-4">
              <textarea
                placeholder="写下您的评论..."
                value={newComment.content}
                onChange={(e) =>
                  setNewComment({ ...newComment, content: e.target.value })
                }
                rows="4"
                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-transparent"
              />
            </div>
            <button
              type="submit"
              className="bg-indigo-600 text-white px-6 py-2 rounded-lg hover:bg-indigo-700 transition"
            >
              提交评论
            </button>
          </form>
          <div className="space-y-4">
            {comments.map((comment) => (
              <div key={comment.id} className="border-l-4 border-indigo-500 pl-4">
                <div className="font-semibold text-gray-900">
                  {comment.author_name}
                </div>
                <div className="text-sm text-gray-500 mb-2">
                  {new Date(comment.created_at).toLocaleString('zh-CN')}
                </div>
                <div className="text-gray-700">{comment.content}</div>
              </div>
            ))}
            {comments.length === 0 && (
              <p className="text-gray-500">暂无评论，成为第一个评论者吧！</p>
            )}
          </div>
        </div>
      </div>
    )
  }

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
      <div className="text-center mb-12">
        <h1 className="text-4xl font-bold text-gray-900 mb-4">博客文章</h1>
        <p className="text-gray-600">分享技术见解和生活感悟</p>
      </div>
      {posts.length === 0 ? (
        <div className="text-center py-12">
          <p className="text-gray-500 mb-4">暂无博客文章</p>
          <p className="text-sm text-gray-400">
            请在 Supabase 数据库中添加 blog_posts 表并插入一些数据
          </p>
        </div>
      ) : (
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {posts.map((post) => (
            <div
              key={post.id}
              className="bg-white rounded-lg shadow-md overflow-hidden hover:shadow-lg transition cursor-pointer"
              onClick={() => setSelectedPost(post)}
            >
              <div className="p-6">
                <h2 className="text-xl font-semibold mb-2 text-gray-900">
                  {post.title}
                </h2>
                <p className="text-gray-500 text-sm mb-4">
                  {post.author} ·{' '}
                  {new Date(post.created_at).toLocaleDateString('zh-CN')}
                </p>
                <p className="text-gray-600 line-clamp-3">
                  {post.content.substring(0, 150)}...
                </p>
                <button className="mt-4 text-indigo-600 hover:text-indigo-800 font-medium">
                  阅读更多 →
                </button>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  )
}


