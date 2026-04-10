import { useState } from 'react';
import { NavLink, Outlet } from 'react-router-dom';
import {
  LayoutDashboard,
  Users,
  ClipboardCheck,
  Building,
  Menu,
  X,
  LogOut,
  Bell,
  Settings,
  ChevronRight,
} from 'lucide-react';
import { useAppStore } from '@/store';

const SidebarItem = ({
  to,
  icon: Icon,
  label,
  onClick,
}: {
  to: string;
  icon: React.ElementType;
  label: string;
  onClick?: () => void;
}) => (
  <NavLink
    to={to}
    onClick={onClick}
    className={({ isActive }) =>
      `flex items-center gap-3 px-4 py-3 rounded-xl transition-all ${
        isActive
          ? 'bg-blue-600 text-white shadow-lg shadow-blue-600/30'
          : 'text-gray-600 hover:bg-gray-100'
      }`
    }
  >
    <Icon className="w-6 h-6" />
    <span className="font-medium text-lg">{label}</span>
    <ChevronRight
      className={`w-4 h-4 ml-auto transition-transform ${
        location.pathname === to ? 'rotate-90' : ''
      }`}
    />
  </NavLink>
);

export default function Layout() {
  const [isSidebarOpen, setIsSidebarOpen] = useState(true);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const { deviceAlerts } = useAppStore();

  const activeAlerts = deviceAlerts.filter((a) => a.status === 'active').length;

  const navigation = [
    { to: '/', icon: LayoutDashboard, label: '数据看板' },
    { to: '/elders', icon: Users, label: '长者档案' },
    { to: '/care-tasks', icon: ClipboardCheck, label: '护理打卡' },
    { to: '/rooms', icon: Building, label: '房间管理' },
  ];

  return (
    <div className="min-h-screen bg-gray-50 flex">
      {/* 桌面端侧边栏 */}
      <aside
        className={`hidden lg:flex flex-col bg-white border-r border-gray-200 transition-all duration-300 ${
          isSidebarOpen ? 'w-72' : 'w-20'
        }`}
      >
        {/* Logo */}
        <div className="h-20 flex items-center justify-center border-b border-gray-200 px-4">
          <div className="flex items-center gap-3">
            <div className="w-12 h-12 bg-blue-600 rounded-xl flex items-center justify-center flex-shrink-0">
              <Building className="w-7 h-7 text-white" />
            </div>
            {isSidebarOpen && (
              <div className="overflow-hidden">
                <h1 className="text-xl font-bold text-gray-900 whitespace-nowrap">
                  养老院管理
                </h1>
                <p className="text-sm text-gray-500 whitespace-nowrap">智能管理系统</p>
              </div>
            )}
          </div>
        </div>

        {/* 导航菜单 */}
        <nav className="flex-1 p-4 space-y-2 overflow-y-auto">
          {navigation.map((item) => (
            <NavLink
              key={item.to}
              to={item.to}
              className={({ isActive }) =>
                `flex items-center gap-3 px-4 py-3 rounded-xl transition-all ${
                  isActive
                    ? 'bg-blue-600 text-white shadow-lg shadow-blue-600/30'
                    : 'text-gray-600 hover:bg-gray-100'
                }`
              }
            >
              <item.icon className="w-6 h-6 flex-shrink-0" />
              {isSidebarOpen && (
                <>
                  <span className="font-medium text-lg whitespace-nowrap">{item.label}</span>
                  {item.to === '/rooms' && activeAlerts > 0 && (
                    <span className="ml-auto bg-red-500 text-white text-xs px-2 py-0.5 rounded-full">
                      {activeAlerts}
                    </span>
                  )}
                </>
              )}
            </NavLink>
          ))}
        </nav>

        {/* 底部操作 */}
        <div className="p-4 border-t border-gray-200 space-y-2">
          <button
            onClick={() => setIsSidebarOpen(!isSidebarOpen)}
            className="w-full flex items-center justify-center gap-3 px-4 py-3 text-gray-600 hover:bg-gray-100 rounded-xl transition-colors"
          >
            {isSidebarOpen ? (
              <>
                <X className="w-5 h-5" />
                <span className="font-medium">收起菜单</span>
              </>
            ) : (
              <Menu className="w-5 h-5" />
            )}
          </button>
        </div>
      </aside>

      {/* 移动端顶部导航 */}
      <div className="lg:hidden fixed top-0 left-0 right-0 h-16 bg-white border-b border-gray-200 z-50 flex items-center justify-between px-4">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 bg-blue-600 rounded-lg flex items-center justify-center">
            <Building className="w-6 h-6 text-white" />
          </div>
          <h1 className="text-lg font-bold text-gray-900">养老院管理</h1>
        </div>
        <button
          onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
          className="p-2 hover:bg-gray-100 rounded-lg"
        >
          {isMobileMenuOpen ? (
            <X className="w-6 h-6 text-gray-600" />
          ) : (
            <Menu className="w-6 h-6 text-gray-600" />
          )}
        </button>
      </div>

      {/* 移动端菜单 */}
      {isMobileMenuOpen && (
        <div className="lg:hidden fixed inset-0 top-16 bg-white z-40 p-4">
          <nav className="space-y-2">
            {navigation.map((item) => (
              <NavLink
                key={item.to}
                to={item.to}
                onClick={() => setIsMobileMenuOpen(false)}
                className={({ isActive }) =>
                  `flex items-center gap-3 px-4 py-4 rounded-xl transition-all ${
                    isActive
                      ? 'bg-blue-600 text-white'
                      : 'text-gray-600 hover:bg-gray-100'
                  }`
                }
              >
                <item.icon className="w-6 h-6" />
                <span className="font-medium text-lg">{item.label}</span>
                {item.to === '/rooms' && activeAlerts > 0 && (
                  <span className="ml-auto bg-red-500 text-white text-xs px-2 py-0.5 rounded-full">
                    {activeAlerts}
                  </span>
                )}
              </NavLink>
            ))}
          </nav>
        </div>
      )}

      {/* 主内容区 */}
      <main className="flex-1 flex flex-col min-h-screen lg:ml-0">
        {/* 顶部栏 */}
        <header className="h-20 bg-white border-b border-gray-200 flex items-center justify-between px-6 lg:px-8">
          <div className="flex items-center gap-4">
            <h2 className="text-xl font-semibold text-gray-900">
              {location.pathname === '/' && '数据看板'}
              {location.pathname === '/elders' && '长者档案管理'}
              {location.pathname === '/care-tasks' && '日常护理打卡'}
              {location.pathname === '/rooms' && '房间与床位管理'}
            </h2>
          </div>
          <div className="flex items-center gap-4">
            <button className="relative p-2 hover:bg-gray-100 rounded-lg transition-colors">
              <Bell className="w-6 h-6 text-gray-600" />
              {activeAlerts > 0 && (
                <span className="absolute top-1 right-1 w-5 h-5 bg-red-500 text-white text-xs rounded-full flex items-center justify-center">
                  {activeAlerts}
                </span>
              )}
            </button>
            <div className="flex items-center gap-3 pl-4 border-l border-gray-200">
              <div className="w-10 h-10 bg-blue-100 rounded-full flex items-center justify-center">
                <span className="text-blue-600 font-semibold">管</span>
              </div>
              <div className="hidden md:block">
                <p className="font-medium text-gray-900">管理员</p>
                <p className="text-sm text-gray-500">系统管理员</p>
              </div>
            </div>
          </div>
        </header>

        {/* 页面内容 */}
        <div className="flex-1 overflow-auto pt-16 lg:pt-0">
          <Outlet />
        </div>
      </main>
    </div>
  );
}
