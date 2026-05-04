// 首页英雄区域：大标题 + 简介 + 头像
function Hero() {
  return (
    <section className="flex flex-col items-center justify-center min-h-screen px-6 text-center">
      {/* 头像区域 */}
      <div className="mb-8">
        <div className="relative w-40 h-40 mx-auto rounded-full overflow-hidden ring-2 ring-purple-500/50">
          {/* 头像占位 — 替换 src 为实际头像路径 */}
          <div className="w-full h-full bg-gradient-to-br from-indigo-500 to-purple-600 flex items-center justify-center text-5xl select-none">
            👤
          </div>
        </div>
      </div>

      {/* 大标题 — 渐变色文字 */}
      <h1 className="text-5xl md:text-7xl font-bold mb-6 leading-tight">
        <span className="bg-gradient-to-r from-indigo-400 via-purple-400 to-pink-400 bg-clip-text text-transparent">
          你好，我是张亚豪
        </span>
      </h1>

      {/* 简介 */}
      <p className="max-w-2xl text-lg md:text-xl text-gray-400 leading-relaxed">
        一名热爱开发的新手工程师，专注于构建简洁、高效、用户友好的
        Web 应用。喜欢探索新技术，并将创意转化为代码。
      </p>

      {/* CTA 按钮 */}
      <div className="mt-10 flex gap-4">
        <a
          href="#projects"
          className="px-6 py-3 rounded-full bg-gradient-to-r from-indigo-500 to-purple-600 text-white font-medium hover:opacity-90 transition-opacity"
        >
          查看项目
        </a>
        <a
          href="#contact"
          className="px-6 py-3 rounded-full border border-gray-700 text-gray-300 font-medium hover:border-gray-500 hover:text-white transition-colors"
        >
          联系我
        </a>
      </div>
    </section>
  )
}

export default Hero
