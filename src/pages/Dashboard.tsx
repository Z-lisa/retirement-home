import { useEffect } from 'react';
import { useAppStore } from '../store';

const Dashboard = () => {
  const { elders, rooms, careTasks, deviceAlerts, initializeData } = useAppStore();

  useEffect(() => {
    initializeData();
  }, [initializeData]);

  const activeElders = elders.filter((e) => e.status === 'active').length;
  const totalBeds = rooms.reduce((sum, room) => sum + room.beds.length, 0);
  const occupiedBeds = rooms.reduce((sum, room) => sum + room.beds.filter((b) => b.occupied).length, 0);
  const occupancyRate = totalBeds > 0 ? Math.round((occupiedBeds / totalBeds) * 100) : 0;
  
  const today = new Date().toISOString().split('T')[0];
  const todayTasks = careTasks.filter((t) => t.date === today);
  const completedTasks = todayTasks.filter((t) => t.status === 'completed').length;
  const taskCompletionRate = todayTasks.length > 0 ? Math.round((completedTasks / todayTasks.length) * 100) : 0;
  
  const activeAlerts = deviceAlerts.filter((a) => a.status === 'active').length;
  const highAlerts = deviceAlerts.filter((a) => a.status === 'active' && a.level === 'high').length;

  const stats = [
    { label: '入住长者', value: activeElders, unit: '人', color: 'bg-primary-500', icon: '👴' },
    { label: '床位入住率', value: occupancyRate, unit: '%', color: 'bg-success-500', icon: '🛏️' },
    { label: '护理任务完成率', value: taskCompletionRate, unit: '%', color: 'bg-warning-500', icon: '✅' },
    { label: '活跃预警', value: activeAlerts, unit: '条', color: 'bg-danger-500', icon: '⚠️' },
  ];

  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-3xl font-bold text-gray-800 mb-2">数据看板</h1>
        <p className="text-lg text-gray-500">实时监控养老院运营状况</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {stats.map((stat) => (
          <div key={stat.label} className="bg-white rounded-2xl shadow-sm p-6 border border-gray-100">
            <div className="flex items-center justify-between mb-4">
              <div className={`w-14 h-14 ${stat.color} rounded-xl flex items-center justify-center text-3xl`}>
                {stat.icon}
              </div>
              {stat.label === '活跃预警' && highAlerts > 0 && (
                <span className="bg-danger-50 text-danger-600 px-3 py-1 rounded-full text-sm font-semibold animate-pulse">
                  高危 {highAlerts} 条
                </span>
              )}
            </div>
            <p className="text-4xl font-bold text-gray-800">
              {stat.value}<span className="text-xl text-gray-400 ml-1">{stat.unit}</span>
            </p>
            <p className="text-lg text-gray-500 mt-2">{stat.label}</p>
          </div>
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div className="bg-white rounded-2xl shadow-sm p-6 border border-gray-100">
          <h2 className="text-xl font-bold text-gray-800 mb-6">📋 今日护理任务</h2>
          <div className="space-y-4">
            {todayTasks.slice(0, 5).map((task) => (
              <div key={task.id} className="flex items-center justify-between p-4 bg-gray-50 rounded-xl">
                <div className="flex items-center gap-4">
                  <span className={`w-4 h-4 rounded-full ${task.status === 'completed' ? 'bg-success-500' : 'bg-warning-500'}`}></span>
                  <div>
                    <p className="text-lg font-semibold text-gray-800">{task.elderName} - {task.type}</p>
                    <p className="text-gray-500">⏰ {task.time}</p>
                  </div>
                </div>
                <span className={`px-4 py-2 rounded-lg text-sm font-semibold ${
                  task.status === 'completed'
                    ? 'bg-success-50 text-success-600'
                    : 'bg-warning-50 text-warning-600'
                }`}>
                  {task.status === 'completed' ? '已完成' : '待执行'}
                </span>
              </div>
            ))}
          </div>
        </div>

        <div className="bg-white rounded-2xl shadow-sm p-6 border border-gray-100">
          <h2 className="text-xl font-bold text-gray-800 mb-6">🚨 设备预警</h2>
          <div className="space-y-4">
            {deviceAlerts.filter((a) => a.status === 'active').map((alert) => (
              <div key={alert.id} className={`flex items-center justify-between p-4 rounded-xl border-l-4 ${
                alert.level === 'high'
                  ? 'bg-danger-50 border-danger-500'
                  : alert.level === 'medium'
                  ? 'bg-warning-50 border-warning-500'
                  : 'bg-gray-50 border-gray-400'
              }`}>
                <div className="flex items-center gap-4">
                  <span className="text-2xl">
                    {alert.level === 'high' ? '🔴' : alert.level === 'medium' ? '🟡' : '🔵'}
                  </span>
                  <div>
                    <p className="text-lg font-semibold text-gray-800">{alert.type}</p>
                    <p className="text-gray-500">📍 {alert.location}</p>
                  </div>
                </div>
                <span className={`px-4 py-2 rounded-lg text-sm font-semibold ${
                  alert.level === 'high'
                    ? 'bg-danger-500 text-white'
                    : alert.level === 'medium'
                    ? 'bg-warning-500 text-white'
                    : 'bg-gray-400 text-white'
                }`}>
                  {alert.level === 'high' ? '高危' : alert.level === 'medium' ? '中等' : '一般'}
                </span>
              </div>
            ))}
          </div>
        </div>
      </div>

      <div className="bg-white rounded-2xl shadow-sm p-6 border border-gray-100">
        <h2 className="text-xl font-bold text-gray-800 mb-6">🏠 房间状态概览</h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <div className="text-center p-6 bg-success-50 rounded-xl">
            <p className="text-4xl font-bold text-success-600">
              {rooms.filter((r) => r.status === 'available').length}
            </p>
            <p className="text-lg text-gray-600 mt-2">空闲房间</p>
          </div>
          <div className="text-center p-6 bg-primary-50 rounded-xl">
            <p className="text-4xl font-bold text-primary-600">
              {rooms.filter((r) => r.status === 'occupied').length}
            </p>
            <p className="text-lg text-gray-600 mt-2">已入住房间</p>
          </div>
          <div className="text-center p-6 bg-warning-50 rounded-xl">
            <p className="text-4xl font-bold text-warning-600">
              {rooms.filter((r) => r.status === 'maintenance').length}
            </p>
            <p className="text-lg text-gray-600 mt-2">维护中房间</p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;
