import { useAppStore } from '../store';

const CareTasks = () => {
  const { careTasks, updateCareTask } = useAppStore();
  const today = new Date().toISOString().split('T')[0];
  
  const todayTasks = careTasks.filter((t) => t.date === today);
  const pendingTasks = todayTasks.filter((t) => t.status === 'pending');
  const completedTasks = todayTasks.filter((t) => t.status === 'completed');

  const handleCheckIn = (taskId: string) => {
    updateCareTask(taskId, 'completed', '当前护士');
  };

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold text-gray-800 mb-2">日常护理打卡</h1>
        <p className="text-lg text-gray-500">今日护理任务执行与打卡</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="bg-white rounded-2xl shadow-sm p-6 border border-gray-100 text-center">
          <p className="text-4xl font-bold text-gray-800">{todayTasks.length}</p>
          <p className="text-lg text-gray-500 mt-2">今日总任务</p>
        </div>
        <div className="bg-white rounded-2xl shadow-sm p-6 border border-gray-100 text-center">
          <p className="text-4xl font-bold text-success-600">{completedTasks.length}</p>
          <p className="text-lg text-gray-500 mt-2">已完成</p>
        </div>
        <div className="bg-white rounded-2xl shadow-sm p-6 border border-gray-100 text-center">
          <p className="text-4xl font-bold text-warning-600">{pendingTasks.length}</p>
          <p className="text-lg text-gray-500 mt-2">待执行</p>
        </div>
      </div>

      <div className="bg-white rounded-2xl shadow-sm border border-gray-100 overflow-hidden">
        <div className="p-6 border-b border-gray-100">
          <h2 className="text-xl font-bold text-gray-800">⏰ 待执行任务</h2>
        </div>
        {pendingTasks.length === 0 ? (
          <div className="p-12 text-center text-gray-500">
            <span className="text-6xl">🎉</span>
            <p className="text-xl mt-4">太棒了！所有任务都已完成！</p>
          </div>
        ) : (
          <div className="divide-y divide-gray-100">
            {pendingTasks.map((task) => (
              <div key={task.id} className="p-6 flex items-center justify-between hover:bg-gray-50 transition-colors">
                <div className="flex items-center gap-6">
                  <div className="w-20 h-20 bg-warning-50 rounded-2xl flex items-center justify-center">
                    <span className="text-4xl">💊</span>
                  </div>
                  <div>
                    <h3 className="text-xl font-bold text-gray-800">{task.type}</h3>
                    <p className="text-lg text-gray-600 mt-1">
                      👤 {task.elderName} · ⏰ {task.time}
                    </p>
                  </div>
                </div>
                <button
                  onClick={() => handleCheckIn(task.id)}
                  className="bg-success-600 hover:bg-success-700 text-white px-8 py-4 rounded-xl text-lg font-semibold transition-colors flex items-center gap-2"
                >
                  ✅ 打卡完成
                </button>
              </div>
            ))}
          </div>
        )}
      </div>

      <div className="bg-white rounded-2xl shadow-sm border border-gray-100 overflow-hidden">
        <div className="p-6 border-b border-gray-100">
          <h2 className="text-xl font-bold text-gray-800">✅ 已完成任务</h2>
        </div>
        {completedTasks.length === 0 ? (
          <div className="p-12 text-center text-gray-500">
            <p className="text-xl">暂无已完成任务</p>
          </div>
        ) : (
          <div className="divide-y divide-gray-100">
            {completedTasks.map((task) => (
              <div key={task.id} className="p-6 flex items-center justify-between bg-success-50/30">
                <div className="flex items-center gap-6">
                  <div className="w-20 h-20 bg-success-50 rounded-2xl flex items-center justify-center">
                    <span className="text-4xl">✅</span>
                  </div>
                  <div>
                    <h3 className="text-xl font-bold text-gray-800">{task.type}</h3>
                    <p className="text-lg text-gray-600 mt-1">
                      👤 {task.elderName} · ⏰ 原定 {task.time}
                    </p>
                  </div>
                </div>
                <div className="text-right">
                  <span className="inline-block bg-success-100 text-success-700 px-4 py-2 rounded-xl text-lg font-semibold">
                    已完成
                  </span>
                  <p className="text-gray-500 mt-2">
                    {task.completedBy} 于 {task.completedAt} 完成
                  </p>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};

export default CareTasks;
