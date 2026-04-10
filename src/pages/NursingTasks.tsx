import { useState } from 'react';
import { useAppStore } from '@/store';
import { NursingTask } from '@/types';

const taskTypeLabels: Record<string, string> = {
  medication: '喂药',
  feeding: '喂食',
  turning: '翻身',
  hygiene: '卫生护理',
  exercise: '康复训练',
  checkup: '检查',
  other: '其他',
};

const taskTypeColors: Record<string, string> = {
  medication: 'bg-red-100 text-red-800 border-red-300',
  feeding: 'bg-orange-100 text-orange-800 border-orange-300',
  turning: 'bg-purple-100 text-purple-800 border-purple-300',
  hygiene: 'bg-blue-100 text-blue-800 border-blue-300',
  exercise: 'bg-green-100 text-green-800 border-green-300',
  checkup: 'bg-cyan-100 text-cyan-800 border-cyan-300',
  other: 'bg-gray-100 text-gray-800 border-gray-300',
};

const priorityColors: Record<string, string> = {
  low: 'bg-gray-200 text-gray-700',
  medium: 'bg-yellow-200 text-yellow-800',
  high: 'bg-red-200 text-red-800',
};

export default function NursingTasks() {
  const { getTodayTasks, completeTask, elders } = useAppStore();
  const [statusFilter, setStatusFilter] = useState<'all' | 'pending' | 'completed'>('all');
  const [typeFilter, setTypeFilter] = useState<string>('all');
  const [showCompleteModal, setShowCompleteModal] = useState<NursingTask | null>(null);
  const [completedBy, setCompletedBy] = useState('');

  const todayTasks = getTodayTasks();

  const filteredTasks = todayTasks.filter((task) => {
    const matchesStatus = statusFilter === 'all' || task.status === statusFilter;
    const matchesType = typeFilter === 'all' || task.type === typeFilter;
    return matchesStatus && matchesType;
  });

  const pendingCount = todayTasks.filter((t) => t.status === 'pending').length;
  const completedCount = todayTasks.filter((t) => t.status === 'completed').length;

  const handleComplete = () => {
    if (showCompleteModal && completedBy.trim()) {
      completeTask(showCompleteModal.id, completedBy);
      setShowCompleteModal(null);
      setCompletedBy('');
    }
  };

  const currentTime = new Date();
  const currentHour = currentTime.getHours();
  const currentMinute = currentTime.getMinutes();
  const currentTimeNum = currentHour * 60 + currentMinute;

  const isTaskOverdue = (task: NursingTask) => {
    if (task.status === 'completed') return false;
    const [hour, minute] = task.scheduledTime.split(':').map(Number);
    const taskTimeNum = hour * 60 + minute;
    return taskTimeNum < currentTimeNum - 30;
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
        <h1 className="text-elder-2xl font-bold text-gray-800">日常护理打卡</h1>
        <div className="flex gap-4">
          <div className="px-4 py-2 bg-yellow-100 rounded-lg">
            <span className="text-elder-base text-yellow-800">待完成: {pendingCount}</span>
          </div>
          <div className="px-4 py-2 bg-green-100 rounded-lg">
            <span className="text-elder-base text-green-800">已完成: {completedCount}</span>
          </div>
        </div>
      </div>

      <div className="elder-card">
        <div className="flex flex-col md:flex-row gap-4">
          <div className="flex gap-2">
            {['all', 'pending', 'completed'].map((status) => (
              <button
                key={status}
                onClick={() => setStatusFilter(status as 'all' | 'pending' | 'completed')}
                className={`px-4 py-3 rounded-lg text-elder-base font-medium transition-all ${
                  statusFilter === status
                    ? 'bg-primary-600 text-white'
                    : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                }`}
              >
                {status === 'all' ? '全部' : status === 'pending' ? '待完成' : '已完成'}
              </button>
            ))}
          </div>
          <div className="flex gap-2 flex-wrap">
            <button
              onClick={() => setTypeFilter('all')}
              className={`px-4 py-2 rounded-lg text-base font-medium transition-all ${
                typeFilter === 'all'
                  ? 'bg-primary-600 text-white'
                  : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
              }`}
            >
              全部类型
            </button>
            {Object.entries(taskTypeLabels).map(([key, label]) => (
              <button
                key={key}
                onClick={() => setTypeFilter(key)}
                className={`px-4 py-2 rounded-lg text-base font-medium transition-all ${
                  typeFilter === key
                    ? 'bg-primary-600 text-white'
                    : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                }`}
              >
                {label}
              </button>
            ))}
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
        {filteredTasks.map((task) => {
          const overdue = isTaskOverdue(task);
          
          return (
            <div
              key={task.id}
              className={`elder-card ${
                task.status === 'completed'
                  ? 'bg-green-50 border-2 border-green-200'
                  : overdue
                  ? 'bg-red-50 border-2 border-red-200'
                  : 'bg-white border-2 border-gray-200'
              }`}
            >
              <div className="flex items-start justify-between mb-4">
                <div className="flex items-center gap-3">
                  <span
                    className={`elder-badge ${taskTypeColors[task.type]}`}
                  >
                    {taskTypeLabels[task.type]}
                  </span>
                  <span
                    className={`elder-badge ${priorityColors[task.priority]}`}
                  >
                    {task.priority === 'high' ? '高优先' : task.priority === 'medium' ? '中优先' : '低优先'}
                  </span>
                </div>
                <span
                  className={`elder-badge ${
                    task.status === 'completed' ? 'elder-badge-success' : overdue ? 'elder-badge-danger' : 'elder-badge-warning'
                  }`}
                >
                  {task.status === 'completed' ? '已完成' : overdue ? '已超时' : '待完成'}
                </span>
              </div>

              <h3 className="text-elder-xl font-bold text-gray-800 mb-2">{task.title}</h3>
              <p className="text-elder-base text-gray-600 mb-4">{task.description}</p>

              <div className="flex items-center justify-between">
                <div className="flex items-center gap-4">
                  <div className="flex items-center gap-2">
                    <span className="text-2xl">👴</span>
                    <span className="text-elder-lg font-medium text-gray-700">{task.elderName}</span>
                  </div>
                  <div className="text-elder-base text-gray-500">
                    🕐 {task.scheduledTime}
                  </div>
                </div>

                {task.status === 'pending' && (
                  <button
                    onClick={() => setShowCompleteModal(task)}
                    className="elder-btn elder-btn-success"
                  >
                    打卡完成
                  </button>
                )}

                {task.status === 'completed' && task.completedBy && (
                  <div className="text-elder-base text-gray-500">
                    完成人: {task.completedBy}
                  </div>
                )}
              </div>
            </div>
          );
        })}
      </div>

      {filteredTasks.length === 0 && (
        <div className="elder-card text-center py-12">
          <p className="text-elder-xl text-gray-500">暂无匹配的护理任务</p>
        </div>
      )}

      {showCompleteModal && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
          <div className="bg-white rounded-xl p-6 max-w-md w-full mx-4">
            <h3 className="text-elder-xl font-bold text-gray-800 mb-4">确认完成</h3>
            <p className="text-elder-base text-gray-600 mb-4">
              任务: {showCompleteModal.title} - {showCompleteModal.elderName}
            </p>
            <div className="mb-6">
              <label className="elder-label">完成人姓名</label>
              <input
                type="text"
                value={completedBy}
                onChange={(e) => setCompletedBy(e.target.value)}
                placeholder="请输入您的姓名"
                className="elder-input"
              />
            </div>
            <div className="flex gap-4">
              <button
                onClick={() => {
                  setShowCompleteModal(null);
                  setCompletedBy('');
                }}
                className="flex-1 elder-btn bg-gray-100 text-gray-700 hover:bg-gray-200"
              >
                取消
              </button>
              <button
                onClick={handleComplete}
                disabled={!completedBy.trim()}
                className={`flex-1 elder-btn ${
                  completedBy.trim() ? 'elder-btn-success' : 'bg-gray-300 text-gray-500 cursor-not-allowed'
                }`}
              >
                确认完成
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
