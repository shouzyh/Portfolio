import projects from '../data/projects'

// 技术栈 → 颜色映射（渐变标签用）
const tagColors: Record<string, string> = {
  React: 'bg-blue-500/20 text-blue-300',
  'Node.js': 'bg-green-500/20 text-green-300',
  MongoDB: 'bg-emerald-500/20 text-emerald-300',
  Stripe: 'bg-indigo-500/20 text-indigo-300',
  TypeScript: 'bg-sky-500/20 text-sky-300',
  'Tailwind CSS': 'bg-cyan-500/20 text-cyan-300',
  'REST API': 'bg-orange-500/20 text-orange-300',
  Vue: 'bg-emerald-500/20 text-emerald-300',
  Express: 'bg-gray-500/20 text-gray-300',
  PostgreSQL: 'bg-blue-500/20 text-blue-300',
  WebSocket: 'bg-purple-500/20 text-purple-300',
  'Next.js': 'bg-gray-500/20 text-gray-300',
  MDX: 'bg-yellow-500/20 text-yellow-300',
  Vercel: 'bg-slate-500/20 text-slate-300',
}

function getTagClass(tag: string): string {
  return tagColors[tag] ?? 'bg-white/10 text-gray-300'
}

function Projects() {
  return (
    <section id="projects" className="max-w-6xl mx-auto px-6 py-24">
      {/* 区域标题 */}
      <h2 className="text-3xl md:text-4xl font-bold text-center mb-4">
        <span className="bg-gradient-to-r from-indigo-400 to-purple-400 bg-clip-text text-transparent">
          项目展示
        </span>
      </h2>
      <p className="text-center text-gray-500 mb-16 max-w-lg mx-auto">
        以下是我参与和独立开发的部分项目
      </p>

      {/* 项目卡片网格 */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
        {projects.map((project) => (
          <article
            key={project.id}
            className="group rounded-2xl border border-white/10 bg-white/[0.02] overflow-hidden hover:border-purple-500/30 hover:bg-white/[0.04] transition-all duration-300"
          >
            {/* 截图区域 */}
            <div className="aspect-video bg-gradient-to-br from-indigo-500/20 to-purple-500/20 flex items-center justify-center overflow-hidden">
              {project.screenshot ? (
                <img
                  src={project.screenshot}
                  alt={project.title}
                  loading="lazy"
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                />
              ) : (
                <div className="flex flex-col items-center gap-2 text-gray-600">
                  <svg className="w-12 h-12" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5}
                      d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z" />
                  </svg>
                  <span className="text-sm">项目截图</span>
                </div>
              )}
            </div>

            {/* 卡片内容 */}
            <div className="p-6">
              <h3 className="text-xl font-semibold mb-2 group-hover:text-purple-300 transition-colors">
                {project.title}
              </h3>
              <p className="text-gray-400 text-sm leading-relaxed mb-4">
                {project.description}
              </p>

              {/* 技术栈标签 */}
              <div className="flex flex-wrap gap-2">
                {project.techStack.map((tag) => (
                  <span
                    key={tag}
                    className={`px-3 py-1 rounded-full text-xs font-medium ${getTagClass(tag)}`}
                  >
                    {tag}
                  </span>
                ))}
              </div>

              {/* 项目链接 */}
              {project.link && (
                <a
                  href={project.link}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 mt-4 text-sm text-purple-400 hover:text-purple-300 transition-colors"
                >
                  查看项目
                  <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14" />
                  </svg>
                </a>
              )}
            </div>
          </article>
        ))}
      </div>
    </section>
  )
}

export default Projects
