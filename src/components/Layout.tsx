import { NavLink, Outlet } from 'react-router-dom'

const tools = [
  { path: '/json-formatter', label: 'JSON 格式化', icon: '{ }' },
  { path: '/json-viewer', label: 'JSON 视图', icon: '🌲' },
  { path: '/timestamp', label: '时间戳转换', icon: '⏱' },
  { path: '/password-gen', label: '密码生成器', icon: '🔑' },
  { path: '/base64', label: 'Base64 编解码', icon: '🔤' },
]

export default function Layout() {
  return (
    <div className="flex h-screen bg-gray-50 text-gray-800">
      <aside className="w-56 bg-white border-r border-gray-200 flex flex-col">
        <div className="px-5 py-4 border-b border-gray-200">
          <h1 className="text-lg font-bold text-indigo-600">DevTools</h1>
          <p className="text-xs text-gray-400 mt-0.5">开发者工具箱</p>
        </div>
        <nav className="flex-1 py-3 overflow-y-auto">
          {tools.map((t) => (
            <NavLink
              key={t.path}
              to={t.path}
              className={({ isActive }) =>
                `flex items-center gap-3 px-4 py-2.5 text-sm transition-colors ${
                  isActive
                    ? 'bg-indigo-50 text-indigo-600 font-medium border-r-2 border-indigo-500'
                    : 'text-gray-600 hover:bg-gray-50 hover:text-gray-900'
                }`
              }
            >
              <span className="text-base w-5 text-center">{t.icon}</span>
              {t.label}
            </NavLink>
          ))}
        </nav>
      </aside>
      <main className="flex-1 overflow-auto">
        <Outlet />
      </main>
    </div>
  )
}
