import { Link } from 'react-router-dom'

export default function Home() {
  return (
    <div>
      {/* Hero Section */}
      <div className="bg-gradient-to-r from-indigo-600 to-purple-600 text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-24">
          <div className="text-center">
            <h1 className="text-4xl md:text-6xl font-bold mb-6">
              欢迎来到我的个人网站
            </h1>
            <p className="text-xl md:text-2xl mb-8 text-indigo-100">
              分享技术、展示项目、记录生活
            </p>
            <div className="flex justify-center space-x-4">
              <Link
                to="/blog"
                className="bg-white text-indigo-600 px-8 py-3 rounded-lg font-semibold hover:bg-indigo-50 transition"
              >
                查看博客
              </Link>
              <Link
                to="/projects"
                className="bg-indigo-700 text-white px-8 py-3 rounded-lg font-semibold hover:bg-indigo-800 transition"
              >
                浏览项目
              </Link>
            </div>
          </div>
        </div>
      </div>

      {/* Features Section */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="text-center mb-12">
          <h2 className="text-3xl font-bold text-gray-900 mb-4">网站功能</h2>
          <p className="text-gray-600">探索网站的各种功能</p>
        </div>
        <div className="grid md:grid-cols-3 gap-8">
          <div className="bg-white p-6 rounded-lg shadow-md">
            <div className="text-indigo-600 text-4xl mb-4">📝</div>
            <h3 className="text-xl font-semibold mb-2">博客文章</h3>
            <p className="text-gray-600">
              阅读最新的技术文章和生活分享，与读者互动交流
            </p>
            <Link
              to="/blog"
              className="text-indigo-600 hover:text-indigo-800 font-medium mt-4 inline-block"
            >
              查看博客 →
            </Link>
          </div>
          <div className="bg-white p-6 rounded-lg shadow-md">
            <div className="text-indigo-600 text-4xl mb-4">💼</div>
            <h3 className="text-xl font-semibold mb-2">项目作品</h3>
            <p className="text-gray-600">
              浏览我的项目作品集，了解我的技术栈和开发经验
            </p>
            <Link
              to="/projects"
              className="text-indigo-600 hover:text-indigo-800 font-medium mt-4 inline-block"
            >
              查看项目 →
            </Link>
          </div>
          <div className="bg-white p-6 rounded-lg shadow-md">
            <div className="text-indigo-600 text-4xl mb-4">📧</div>
            <h3 className="text-xl font-semibold mb-2">联系我</h3>
            <p className="text-gray-600">
              想要合作或交流？欢迎通过联系页面与我取得联系
            </p>
              <Link
                to="/about"
                className="text-indigo-600 hover:text-indigo-800 font-medium mt-4 inline-block"
              >
                联系我 →
              </Link>
          </div>
        </div>
      </div>
    </div>
  )
}


