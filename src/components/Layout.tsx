import { Outlet, Link, useLocation } from 'react-router-dom';

const Layout = () => {
  const location = useLocation();

  const navItems = [
    { path: '/', label: '数据看板', icon: '📊' },
    { path: '/elders', label: '长者档案', icon: '👥' },
    { path: '/care', label: '护理打卡', icon: '💊' },
    { path: '/rooms', label: '房间管理', icon: '🛏️' },
  ];

  return (
    <div className="min-h-screen bg-gray-50 flex">
      <aside className="w-64 bg-white shadow-lg flex-shrink-0">
        <div className="p-6 border-b border-gray-100">
          <h1 className="text-2xl font-bold text-primary-700">🏠 养老院管理系统</h1>
        </div>
        <nav className="p-4">
          {navItems.map((item) => (
            <Link
              key={item.path}
              to={item.path}
              className={`flex items-center gap-3 px-5 py-4 rounded-xl mb-2 text-lg transition-all duration-200 ${
                location.pathname === item.path
                  ? 'bg-primary-50 text-primary-700 font-semibold border-2 border-primary-200'
                  : 'text-gray-600 hover:bg-gray-50 hover:text-gray-900'
              }`}
            >
              <span className="text-2xl">{item.icon}</span>
              <span>{item.label}</span>
            </Link>
          ))}
        </nav>
      </aside>
      <main className="flex-1 overflow-auto">
        <div className="p-8">
          <Outlet />
        </div>
      </main>
    </div>
  );
};

export default Layout;
