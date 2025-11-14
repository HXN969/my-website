import { useState } from 'react'
import { supabase } from '../lib/supabase'

export default function About() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    message: '',
  })
  const [submitted, setSubmitted] = useState(false)

  const handleSubmit = async (e) => {
    e.preventDefault()
    
    try {
      const { error } = await supabase.from('contact_messages').insert([
        {
          name: formData.name,
          email: formData.email,
          message: formData.message,
        },
      ])

      if (error) throw error
      setSubmitted(true)
      setFormData({ name: '', email: '', message: '' })
      setTimeout(() => setSubmitted(false), 5000)
    } catch (error) {
      console.error('Error submitting message:', error)
      alert('消息提交失败，请检查 Supabase 配置')
    }
  }

  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
      <div className="grid md:grid-cols-2 gap-12">
        {/* About Section */}
        <div>
          <h1 className="text-4xl font-bold text-gray-900 mb-6">关于我</h1>
          <div className="prose text-gray-700 space-y-4">
            <p>
              欢迎来到我的个人网站！我是一名充满热情的全栈开发者，专注于
              Web 开发和现代技术栈。
            </p>
            <p>
              这个网站使用 React + Vite 构建前端，Supabase
              作为后端数据库服务，部署在 Netlify 上。
            </p>
            <p>
              我热爱编程，喜欢学习新技术，并乐于分享我的知识和经验。如果您对我的项目感兴趣，或者想要合作，欢迎通过右侧的联系表单与我取得联系。
            </p>
          </div>
          <div className="mt-8">
            <h2 className="text-2xl font-semibold mb-4">技术栈</h2>
            <div className="flex flex-wrap gap-2">
              {['React', 'JavaScript', 'Supabase', 'Tailwind CSS', 'Vite'].map(
                (tech) => (
                  <span
                    key={tech}
                    className="px-4 py-2 bg-indigo-100 text-indigo-800 rounded-lg"
                  >
                    {tech}
                  </span>
                )
              )}
            </div>
          </div>
        </div>

        {/* Contact Form */}
        <div>
          <h2 className="text-3xl font-bold text-gray-900 mb-6">联系我</h2>
          {submitted && (
            <div className="mb-6 p-4 bg-green-100 border border-green-400 text-green-700 rounded-lg">
              消息已成功发送！我会尽快回复您。
            </div>
          )}
          <form onSubmit={handleSubmit} className="space-y-6">
            <div>
              <label
                htmlFor="name"
                className="block text-sm font-medium text-gray-700 mb-2"
              >
                姓名
              </label>
              <input
                type="text"
                id="name"
                required
                value={formData.name}
                onChange={(e) =>
                  setFormData({ ...formData, name: e.target.value })
                }
                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-transparent"
              />
            </div>
            <div>
              <label
                htmlFor="email"
                className="block text-sm font-medium text-gray-700 mb-2"
              >
                邮箱
              </label>
              <input
                type="email"
                id="email"
                required
                value={formData.email}
                onChange={(e) =>
                  setFormData({ ...formData, email: e.target.value })
                }
                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-transparent"
              />
            </div>
            <div>
              <label
                htmlFor="message"
                className="block text-sm font-medium text-gray-700 mb-2"
              >
                消息
              </label>
              <textarea
                id="message"
                required
                rows="6"
                value={formData.message}
                onChange={(e) =>
                  setFormData({ ...formData, message: e.target.value })
                }
                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-transparent"
              />
            </div>
            <button
              type="submit"
              className="w-full bg-indigo-600 text-white px-6 py-3 rounded-lg hover:bg-indigo-700 transition font-semibold"
            >
              发送消息
            </button>
          </form>
        </div>
      </div>
    </div>
  )
}


