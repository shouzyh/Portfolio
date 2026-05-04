export interface Project {
  id: string
  title: string
  description: string
  /** 项目截图 URL，留空则显示占位图 */
  screenshot: string
  techStack: string[]
  link?: string
}

const projects: Project[] = [
  {
    id: '1',
    title: '电商平台',
    description: '一个全栈电商平台，支持商品浏览、购物车、订单管理和在线支付功能。',
    screenshot: '',
    techStack: ['React', 'Node.js', 'MongoDB', 'Stripe'],
    link: 'https://github.com',
  },
  {
    id: '2',
    title: '天气预报 App',
    description: '基于 OpenWeather API 的天气预报应用，支持城市搜索和五日天气趋势展示。',
    screenshot: '',
    techStack: ['React', 'TypeScript', 'Tailwind CSS', 'REST API'],
    link: 'https://github.com',
  },
  {
    id: '3',
    title: '任务管理工具',
    description: '团队协作任务管理工具，支持看板视图、任务分配、截止日期提醒和实时同步。',
    screenshot: '',
    techStack: ['Vue', 'Express', 'PostgreSQL', 'WebSocket'],
    link: 'https://github.com',
  },
  {
    id: '4',
    title: '个人博客系统',
    description: '基于 Markdown 的静态博客系统，支持标签分类、全文搜索和暗色主题切换。',
    screenshot: '',
    techStack: ['Next.js', 'MDX', 'Vercel', 'Tailwind CSS'],
    link: 'https://github.com',
  },
]

export default projects
