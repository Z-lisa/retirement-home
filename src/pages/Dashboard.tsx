import { useAppStore } from '@/store';
import { Link } from 'react-router-dom';

const statCards = [
  { key: 'activeElders', label: '在住长者', icon: '👴', color: 'bg-blue-500', link: '/elders' },
  { key: 'occupancyRate', label: '入住率', icon: '📊', color: 'bg-green-500', suffix: '%' },
  { key: 'todayTasks', label: '今日任务', icon: '📋', color: 'bg-purple-500', link: '/nursing' },
  { key: 'activeAlerts', label: '活跃预警', icon: '⚠️', color: 'bg-red-500' },
] as const;

const taskTypeLabels: Record<string, string> = {
  medication: '喂药',
  feeding: '喂食',
  turning: '翻身',
  hygiene: '卫生护理',
  exercise: '康复训练',
  checkup: '检查',
  other: '其他',
};

const priorityColors: Record<string, string> = {
  low: 'bg-gray-100 text-gray-800',
  medium: 'bg-yellow-100 text-yellow-800',
  high: 'bg-red-100 text-red-800',
};

export default function Dashboard() {
  const { getStats, getTodayTasks, alerts, elders, rooms } = useAppStore();
  const stats = getStats();
  const todayTasks = getTodayTasks().slice(0, 8);
  const activeAlerts = alerts.filter((a) => a.status === 'active').slice(0, 5);
  const recentElders = elders.filter((e) => e.status === 'active').slice(0, 6);

  const floorStats = [1, 2, 3].map((floor) => {
    const floorRooms = rooms.filter((r) => r.floor === floor);
    const occupied = floorRooms.filter((r) => r.status === 'occupied').length;
    const total = floorRooms.length;
    return { floor, occupied, total, rate: Math.round((occupied / total) * 100) };
  });

  return (
    <div className="space-y-4">
      <div className="flex items-center justify-between">
        <h1 className="text-elder-xl font-bold text-gray-800">数据看板</h1>
        <div className="text-elder-base text-gray-500">
          {new Date().toLocaleDateString('zh-CN', {
            year: 'numeric',
            month: 'long',
            day: 'numeric',
            weekday: 'long',
          })}
        </div>
      </div>

      <div className="grid grid-cols-2 lg:grid-cols-4 gap-3">
        {statCards.map((card) => (
          <Link
            key={card.key}
            to={card.link || '#'}
            className={`elder-card !p-4 ${card.link ? 'cursor-pointer hover:scale-[1.02]' : ''}`}
          >
            <div className="flex items-center justify-between">
              <div>
                <p className="text-base text-gray-500">{card.label}</p>
                <p className="text-elder-xl font-bold text-gray-800 mt-1">
                  {stats[card.key]}
                  {card.suffix}
                </p>
              </div>
              <div className={`w-12 h-12 ${card.color} rounded-full flex items-center justify-center text-2xl`}>
                {card.icon}
              </div>
            </div>
          </Link>
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-4">
        <div className="lg:col-span-2 elder-card !p-4">
          <h2 className="text-elder-lg font-bold text-gray-800 mb-3">今日护理任务</h2>
          <div className="space-y-2">
            {todayTasks.length === 0 ? (
              <p className="text-elder-base text-gray-500 text-center py-6">暂无今日任务</p>
            ) : (
              todayTasks.map((task) => (
                <div
                  key={task.id}
                  className={`p-3 rounded-lg border ${
                    task.status === 'completed'
                      ? 'bg-green-50 border-green-200'
                      : 'bg-white border-gray-200'
                  }`}
                >
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-3">
                      <span
                        className={`elder-badge text-sm ${
                          task.status === 'completed' ? 'elder-badge-success' : 'elder-badge-warning'
                        }`}
                      >
                        {task.status === 'completed' ? '已完成' : '待完成'}
                      </span>
                      <div>
                        <p className="text-base font-medium text-gray-800">
                          {task.elderName} - {task.title}
                        </p>
                        <p className="text-sm text-gray-500">
                          {taskTypeLabels[task.type]} | {task.scheduledTime}
                        </p>
                      </div>
                    </div>
                    <span className={`elder-badge text-sm ${priorityColors[task.priority]}`}>
                      {task.priority === 'high' ? '高优先' : task.priority === 'medium' ? '中优先' : '低优先'}
                    </span>
                  </div>
                </div>
              ))
            )}
          </div>
          <Link
            to="/nursing"
            className="block mt-3 text-center text-base text-primary-600 hover:text-primary-700"
          >
            查看全部任务 →
          </Link>
        </div>

        <div className="elder-card !p-4">
          <h2 className="text-elder-lg font-bold text-gray-800 mb-3">设备预警</h2>
          <div className="space-y-2">
            {activeAlerts.length === 0 ? (
              <p className="text-elder-base text-gray-500 text-center py-6">暂无活跃预警</p>
            ) : (
              activeAlerts.map((alert) => (
                <div
                  key={alert.id}
                  className={`p-3 rounded-lg ${
                    alert.type === 'error'
                      ? 'bg-red-50 border-l-4 border-red-500'
                      : alert.type === 'warning'
                      ? 'bg-yellow-50 border-l-4 border-yellow-500'
                      : 'bg-blue-50 border-l-4 border-blue-500'
                  }`}
                >
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="text-base font-medium text-gray-800">{alert.roomNumber}号房</p>
                      <p className="text-sm text-gray-600">{alert.message}</p>
                    </div>
                    <span
                      className={`elder-badge text-sm ${
                        alert.type === 'error'
                          ? 'elder-badge-danger'
                          : alert.type === 'warning'
                          ? 'elder-badge-warning'
                          : 'elder-badge-info'
                      }`}
                    >
                      {alert.type === 'error' ? '错误' : alert.type === 'warning' ? '警告' : '信息'}
                    </span>
                  </div>
                </div>
              ))
            )}
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
        <div className="elder-card !p-4">
          <h2 className="text-elder-lg font-bold text-gray-800 mb-3">楼层入住情况</h2>
          <div className="space-y-3">
            {floorStats.map((floor) => (
              <div key={floor.floor} className="flex items-center gap-3">
                <span className="text-base font-medium text-gray-700 w-16">{floor.floor}楼</span>
                <div className="flex-1 bg-gray-200 rounded-full h-6 overflow-hidden">
                  <div
                    className="bg-primary-500 h-full rounded-full flex items-center justify-end pr-2 transition-all duration-500"
                    style={{ width: `${floor.rate}%` }}
                  >
                    {floor.rate > 15 && (
                      <span className="text-white text-sm font-medium">{floor.rate}%</span>
                    )}
                  </div>
                </div>
                <span className="text-base text-gray-600 w-20">
                  {floor.occupied}/{floor.total}间
                </span>
              </div>
            ))}
          </div>
        </div>

        <div className="elder-card !p-4">
          <div className="flex items-center justify-between mb-3">
            <h2 className="text-elder-lg font-bold text-gray-800">在住长者</h2>
            <Link to="/elders" className="text-base text-primary-600 hover:text-primary-700">
              查看全部 →
            </Link>
          </div>
          <div className="space-y-2">
            {recentElders.map((elder) => (
              <Link
                key={elder.id}
                to={`/elders/${elder.id}`}
                className="flex items-center gap-3 p-2 rounded-lg hover:bg-gray-50 transition-colors"
              >
                <div className="w-10 h-10 bg-primary-100 rounded-full flex items-center justify-center text-lg">
                  {elder.gender === 'male' ? '👴' : '👵'}
                </div>
                <div className="flex-1 min-w-0">
                  <p className="text-base font-medium text-gray-800 truncate">{elder.name}</p>
                  <p className="text-sm text-gray-500">
                    {elder.age}岁 | {elder.gender === 'male' ? '男' : '女'}
                  </p>
                </div>
                <span
                  className={`elder-badge text-sm whitespace-nowrap ${
                    elder.healthStatus.mobility === 'independent'
                      ? 'elder-badge-success'
                      : elder.healthStatus.mobility === 'assisted'
                      ? 'elder-badge-warning'
                      : 'elder-badge-danger'
                  }`}
                >
                  {elder.healthStatus.mobility === 'independent'
                    ? '自理'
                    : elder.healthStatus.mobility === 'assisted'
                    ? '半护理'
                    : '全护理'}
                </span>
              </Link>
            ))}
          </div>
        </div>
      </div>

      <div className="grid grid-cols-4 gap-3">
        <div className="elder-card !p-3 text-center">
          <p className="text-sm text-gray-500">活跃长者</p>
          <p className="text-elder-xl font-bold text-green-600 mt-1">{stats.activeElders}</p>
        </div>
        <div className="elder-card !p-3 text-center">
          <p className="text-sm text-gray-500">住院中</p>
          <p className="text-elder-xl font-bold text-orange-600 mt-1">{stats.hospitalizedElders}</p>
        </div>
        <div className="elder-card !p-3 text-center">
          <p className="text-sm text-gray-500">已完成任务</p>
          <p className="text-elder-xl font-bold text-blue-600 mt-1">{stats.completedTasks}</p>
        </div>
        <div className="elder-card !p-3 text-center">
          <p className="text-sm text-gray-500">待完成任务</p>
          <p className="text-elder-xl font-bold text-purple-600 mt-1">{stats.pendingTasks}</p>
        </div>
      </div>
    </div>
  );
}
