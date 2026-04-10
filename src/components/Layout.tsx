import { NavLink, Outlet } from 'react-router-dom';

const navItems = [
  { to: '/', label: '数据看板', icon: '📊' },
  { to: '/elders', label: '长者档案', icon: '👴' },
  { to: '/nursing', label: '护理打卡', icon: '📋' },
  { to: '/rooms', label: '房间管理', icon: '🏠' },
];

export default function Layout() {
  return (
    <div className="min-h-screen bg-elder-bg">
      <header className="bg-white shadow-md sticky top-0 z-40">
        <div className="px-6 lg:px-8">
          <div className="flex items-center justify-between h-16">
            <div className="flex items-center gap-3">
              <span className="text-3xl">🏥</span>
              <h1 className="text-elder-xl font-bold text-primary-700">养老院管理系统</h1>
            </div>
            <div className="text-elder-base text-gray-500">
              {new Date().toLocaleDateString('zh-CN', {
                year: 'numeric',
                month: 'long',
                day: 'numeric',
              })}
            </div>
          </div>
        </div>
      </header>

      <nav className="bg-white shadow-sm border-b border-gray-200 sticky top-16 z-30">
        <div className="px-6 lg:px-8">
          <div className="flex gap-1">
            {navItems.map((item) => (
              <NavLink
                key={item.to}
                to={item.to}
                end={item.to === '/'}
                className={({ isActive }) =>
                  `flex items-center gap-2 px-5 py-3 text-elder-base font-medium transition-all ${
                    isActive
                      ? 'text-primary-700 border-b-3 border-primary-600 bg-primary-50'
                      : 'text-gray-600 hover:text-primary-600 hover:bg-gray-50'
                  }`
                }
              >
                <span className="text-xl">{item.icon}</span>
                {item.label}
              </NavLink>
            ))}
          </div>
        </div>
      </nav>

      <main className="px-6 lg:px-8 py-5">
        <Outlet />
      </main>

      <footer className="bg-white border-t border-gray-200 py-4 mt-auto">
        <div className="px-6 lg:px-8 text-center">
          <p className="text-elder-base text-gray-500">
            © 2024 养老院管理系统 - 为长者提供贴心服务
          </p>
        </div>
      </footer>
    </div>
  );
}
