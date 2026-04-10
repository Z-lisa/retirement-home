import { useState, useMemo, useEffect } from 'react';
import {
  CheckCircle,
  Clock,
  Calendar,
  User,
  Filter,
  Plus,
  X,
  AlertCircle,
  Pill,
  Utensils,
  Bath,
  Activity,
  Stethoscope,
  MoreHorizontal,
  ChevronLeft,
  ChevronRight,
} from 'lucide-react';
import { useAppStore } from '@/store';
import type { CareTask } from '@/types';

const TaskTypeIcon = ({ type }: { type: CareTask['type'] }) => {
  const icons = {
    medication: Pill,
    feeding: Utensils,
    hygiene: Bath,
    mobility: Activity,
    checkup: Stethoscope,
    other: MoreHorizontal,
  };
  const Icon = icons[type];
  return <Icon className="w-5 h-5" />;
};

const TaskTypeLabel = ({ type }: { type: CareTask['type'] }) => {
  const labels: Record<CareTask['type'], string> = {
    medication: '用药',
    feeding: '饮食',
    hygiene: '卫生',
    mobility: '活动',
    checkup: '检查',
    other: '其他',
  };
  return <span>{labels[type]}</span>;
};

const TaskModal = ({
  isOpen,
  onClose,
}: {
  isOpen: boolean;
  onClose: () => void;
}) => {
  const { addCareTask, elders } = useAppStore();
  const [formData, setFormData] = useState({
    title: '',
    description: '',
    type: 'medication' as CareTask['type'],
    elderId: '',
    scheduledTime: '09:00',
    priority: 'medium' as CareTask['priority'],
    recurring: false,
    notes: '',
  });

  // 当弹窗打开时重置表单
  useEffect(() => {
    if (isOpen) {
      setFormData({
        title: '',
        description: '',
        type: 'medication' as CareTask['type'],
        elderId: '',
        scheduledTime: '09:00',
        priority: 'medium' as CareTask['priority'],
        recurring: false,
        notes: '',
      });
    }
  }, [isOpen]);

  if (!isOpen) return null;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const elder = elders.find((e) => e.id === formData.elderId);
    if (elder) {
      addCareTask({
        ...formData,
        elderId: elder.id,
        elderName: elder.name,
        completed: false,
        completedAt: null,
        completedBy: null,
        recurringDays: [1, 2, 3, 4, 5, 6, 0],
      });
      onClose();
    }
  };

  return (
    <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
      <div className="bg-white rounded-2xl w-full max-w-lg">
        <div className="flex items-center justify-between p-6 border-b border-gray-200">
          <h2 className="text-2xl font-bold text-gray-900">新建护理任务</h2>
          <button
            onClick={onClose}
            className="p-2 hover:bg-gray-100 rounded-lg transition-colors"
          >
            <X className="w-6 h-6 text-gray-500" />
          </button>
        </div>

        <form onSubmit={handleSubmit} className="p-6 space-y-4">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              任务名称 <span className="text-red-500">*</span>
            </label>
            <input
              type="text"
              required
              value={formData.title}
              onChange={(e) => setFormData({ ...formData, title: e.target.value })}
              className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
              placeholder="例如：晨间服药"
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              任务类型 <span className="text-red-500">*</span>
            </label>
            <select
              value={formData.type}
              onChange={(e) =>
                setFormData({ ...formData, type: e.target.value as CareTask['type'] })
              }
              className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
            >
              <option value="medication">用药</option>
              <option value="feeding">饮食</option>
              <option value="hygiene">卫生</option>
              <option value="mobility">活动</option>
              <option value="checkup">检查</option>
              <option value="other">其他</option>
            </select>
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              选择长者 <span className="text-red-500">*</span>
            </label>
            <select
              required
              value={formData.elderId}
              onChange={(e) => setFormData({ ...formData, elderId: e.target.value })}
              className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
            >
              <option value="">请选择长者</option>
              {elders
                .filter((e) => e.status === 'active')
                .map((elder) => (
                  <option key={elder.id} value={elder.id}>
                    {elder.name} ({elder.age}岁)
                  </option>
                ))}
            </select>
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              计划时间 <span className="text-red-500">*</span>
            </label>
            <input
              type="time"
              required
              value={formData.scheduledTime}
              onChange={(e) =>
                setFormData({ ...formData, scheduledTime: e.target.value })
              }
              className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              优先级
            </label>
            <select
              value={formData.priority}
              onChange={(e) =>
                setFormData({ ...formData, priority: e.target.value as CareTask['priority'] })
              }
              className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
            >
              <option value="low">低</option>
              <option value="medium">中</option>
              <option value="high">高</option>
              <option value="urgent">紧急</option>
            </select>
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              任务描述
            </label>
            <textarea
              value={formData.description}
              onChange={(e) =>
                setFormData({ ...formData, description: e.target.value })
              }
              rows={2}
              className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
              placeholder="请输入任务描述"
            />
          </div>

          <div className="flex items-center gap-2">
            <input
              type="checkbox"
              id="recurring"
              checked={formData.recurring}
              onChange={(e) =>
                setFormData({ ...formData, recurring: e.target.checked })
              }
              className="w-4 h-4 text-blue-600 border-gray-300 rounded focus:ring-blue-500"
            />
            <label htmlFor="recurring" className="text-sm text-gray-700">
              每日重复任务
            </label>
          </div>

          <div className="flex items-center justify-end gap-3 pt-4">
            <button
              type="button"
              onClick={onClose}
              className="px-6 py-2 border border-gray-300 text-gray-700 rounded-lg hover:bg-gray-50 transition-colors"
            >
              取消
            </button>
            <button
              type="submit"
              className="px-6 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors"
            >
              创建任务
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default function CareTasks() {
  const { careTasks, elders, completeCareTask, deleteCareTask } = useAppStore();
  const [selectedDate, setSelectedDate] = useState(new Date().toISOString().split('T')[0]);
  const [elderFilter, setElderFilter] = useState('');
  const [typeFilter, setTypeFilter] = useState<CareTask['type'] | ''>('');
  const [statusFilter, setStatusFilter] = useState<'all' | 'completed' | 'pending'>('all');
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [viewMode, setViewMode] = useState<'list' | 'card'>('card');

  // 过滤任务
  const filteredTasks = useMemo(() => {
    return careTasks
      .filter((task) => {
        const matchElder = !elderFilter || task.elderId === elderFilter;
        const matchType = !typeFilter || task.type === typeFilter;
        const matchStatus =
          statusFilter === 'all'
            ? true
            : statusFilter === 'completed'
            ? task.completed
            : !task.completed;
        return matchElder && matchType && matchStatus;
      })
      .sort((a, b) => a.scheduledTime.localeCompare(b.scheduledTime));
  }, [careTasks, elderFilter, typeFilter, statusFilter]);

  const handleComplete = (taskId: string) => {
    completeCareTask(taskId, '当前用户');
  };

  const getPriorityColor = (priority: CareTask['priority']) => {
    const map: Record<CareTask['priority'], string> = {
      low: 'bg-gray-100 text-gray-700 border-gray-200',
      medium: 'bg-blue-100 text-blue-700 border-blue-200',
      high: 'bg-orange-100 text-orange-700 border-orange-200',
      urgent: 'bg-red-100 text-red-700 border-red-200',
    };
    return map[priority];
  };

  const getPriorityText = (priority: CareTask['priority']) => {
    const map: Record<CareTask['priority'], string> = {
      low: '低',
      medium: '中',
      high: '高',
      urgent: '紧急',
    };
    return map[priority];
  };

  const stats = {
    total: filteredTasks.length,
    completed: filteredTasks.filter((t) => t.completed).length,
    pending: filteredTasks.filter((t) => !t.completed).length,
    urgent: filteredTasks.filter((t) => t.priority === 'urgent' && !t.completed).length,
  };

  return (
    <div className="p-6 space-y-6">
      {/* 页面标题 */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold text-gray-900">日常护理打卡</h1>
          <p className="text-gray-600 mt-2 text-lg">管理和执行长者的日常护理任务</p>
        </div>
        <button
          onClick={() => setIsModalOpen(true)}
          className="flex items-center gap-2 px-6 py-3 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors text-lg font-medium"
        >
          <Plus className="w-5 h-5" />
          新建任务
        </button>
      </div>

      {/* 统计卡片 */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        <div className="bg-white p-4 rounded-xl shadow-sm border border-gray-200">
          <p className="text-gray-600 text-sm">总任务</p>
          <p className="text-3xl font-bold text-gray-900 mt-1">{stats.total}</p>
        </div>
        <div className="bg-white p-4 rounded-xl shadow-sm border border-gray-200">
          <p className="text-gray-600 text-sm">已完成</p>
          <p className="text-3xl font-bold text-green-600 mt-1">{stats.completed}</p>
        </div>
        <div className="bg-white p-4 rounded-xl shadow-sm border border-gray-200">
          <p className="text-gray-600 text-sm">待完成</p>
          <p className="text-3xl font-bold text-orange-600 mt-1">{stats.pending}</p>
        </div>
        <div className="bg-white p-4 rounded-xl shadow-sm border border-gray-200">
          <p className="text-gray-600 text-sm">紧急任务</p>
          <p className="text-3xl font-bold text-red-600 mt-1">{stats.urgent}</p>
        </div>
      </div>

      {/* 过滤栏 */}
      <div className="bg-white p-4 rounded-xl shadow-sm border border-gray-200">
        <div className="flex flex-wrap gap-4">
          <div className="flex items-center gap-2">
            <Calendar className="w-5 h-5 text-gray-400" />
            <input
              type="date"
              value={selectedDate}
              onChange={(e) => setSelectedDate(e.target.value)}
              className="px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
            />
          </div>

          <select
            value={elderFilter}
            onChange={(e) => setElderFilter(e.target.value)}
            className="px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
          >
            <option value="">所有长者</option>
            {elders
              .filter((e) => e.status === 'active')
              .map((elder) => (
                <option key={elder.id} value={elder.id}>
                  {elder.name}
                </option>
              ))}
          </select>

          <select
            value={typeFilter}
            onChange={(e) => setTypeFilter(e.target.value as CareTask['type'] | '')}
            className="px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
          >
            <option value="">所有类型</option>
            <option value="medication">用药</option>
            <option value="feeding">饮食</option>
            <option value="hygiene">卫生</option>
            <option value="mobility">活动</option>
            <option value="checkup">检查</option>
            <option value="other">其他</option>
          </select>

          <select
            value={statusFilter}
            onChange={(e) => setStatusFilter(e.target.value as typeof statusFilter)}
            className="px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
          >
            <option value="all">全部状态</option>
            <option value="pending">待完成</option>
            <option value="completed">已完成</option>
          </select>

          <div className="flex items-center gap-2 ml-auto">
            <button
              onClick={() => setViewMode('card')}
              className={`px-4 py-2 rounded-lg ${
                viewMode === 'card'
                  ? 'bg-blue-600 text-white'
                  : 'border border-gray-300 hover:bg-gray-50'
              }`}
            >
              卡片视图
            </button>
            <button
              onClick={() => setViewMode('list')}
              className={`px-4 py-2 rounded-lg ${
                viewMode === 'list'
                  ? 'bg-blue-600 text-white'
                  : 'border border-gray-300 hover:bg-gray-50'
              }`}
            >
              列表视图
            </button>
          </div>
        </div>
      </div>

      {/* 任务列表 */}
      {filteredTasks.length === 0 ? (
        <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-12 text-center">
          <CheckCircle className="w-16 h-16 mx-auto mb-4 text-gray-300" />
          <p className="text-xl text-gray-500">暂无护理任务</p>
          <p className="text-gray-400 mt-2">点击"新建任务"按钮添加新的护理任务</p>
        </div>
      ) : viewMode === 'card' ? (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {filteredTasks.map((task) => (
            <div
              key={task.id}
              className={`bg-white rounded-xl shadow-sm border-2 p-5 transition-all hover:shadow-md ${
                task.completed
                  ? 'border-green-200 bg-green-50/30'
                  : task.priority === 'urgent'
                  ? 'border-red-200'
                  : 'border-gray-200'
              }`}
            >
              <div className="flex items-start justify-between mb-4">
                <div className="flex items-center gap-3">
                  <div
                    className={`p-2 rounded-lg ${
                      task.completed ? 'bg-green-100 text-green-600' : 'bg-blue-100 text-blue-600'
                    }`}
                  >
                    <TaskTypeIcon type={task.type} />
                  </div>
                  <div>
                    <p className="font-semibold text-gray-900">{task.title}</p>
                    <p className="text-sm text-gray-500">
                      <TaskTypeLabel type={task.type} />
                    </p>
                  </div>
                </div>
                <span
                  className={`px-2 py-1 text-xs font-medium rounded border ${getPriorityColor(
                    task.priority
                  )}`}
                >
                  {getPriorityText(task.priority)}
                </span>
              </div>

              <div className="space-y-2 mb-4">
                <div className="flex items-center gap-2 text-sm text-gray-600">
                  <User className="w-4 h-4" />
                  <span>{task.elderName}</span>
                </div>
                <div className="flex items-center gap-2 text-sm text-gray-600">
                  <Clock className="w-4 h-4" />
                  <span>{task.scheduledTime}</span>
                  {task.recurring && (
                    <span className="px-2 py-0.5 bg-purple-100 text-purple-700 text-xs rounded">
                      每日
                    </span>
                  )}
                </div>
              </div>

              {task.description && (
                <p className="text-sm text-gray-600 mb-4">{task.description}</p>
              )}

              <div className="flex items-center justify-between pt-4 border-t border-gray-100">
                {task.completed ? (
                  <div className="flex items-center gap-2 text-green-600">
                    <CheckCircle className="w-5 h-5" />
                    <span className="text-sm font-medium">
                      已完成 {task.completedBy && `· ${task.completedBy}`}
                    </span>
                  </div>
                ) : (
                  <>
                    <button
                      onClick={() => handleComplete(task.id)}
                      className="flex items-center gap-2 px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors"
                    >
                      <CheckCircle className="w-4 h-4" />
                      打卡完成
                    </button>
                    <button
                      onClick={() => deleteCareTask(task.id)}
                      className="p-2 text-gray-400 hover:text-red-600 transition-colors"
                    >
                      <X className="w-5 h-5" />
                    </button>
                  </>
                )}
              </div>
            </div>
          ))}
        </div>
      ) : (
        <div className="bg-white rounded-xl shadow-sm border border-gray-200 overflow-hidden">
          <table className="w-full">
            <thead className="bg-gray-50">
              <tr>
                <th className="px-6 py-4 text-left text-sm font-semibold text-gray-900">时间</th>
                <th className="px-6 py-4 text-left text-sm font-semibold text-gray-900">任务</th>
                <th className="px-6 py-4 text-left text-sm font-semibold text-gray-900">长者</th>
                <th className="px-6 py-4 text-left text-sm font-semibold text-gray-900">类型</th>
                <th className="px-6 py-4 text-left text-sm font-semibold text-gray-900">优先级</th>
                <th className="px-6 py-4 text-left text-sm font-semibold text-gray-900">状态</th>
                <th className="px-6 py-4 text-left text-sm font-semibold text-gray-900">操作</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-200">
              {filteredTasks.map((task) => (
                <tr key={task.id} className={task.completed ? 'bg-green-50/30' : ''}>
                  <td className="px-6 py-4">
                    <div className="flex items-center gap-2">
                      <Clock className="w-4 h-4 text-gray-400" />
                      <span className="font-medium text-gray-900">{task.scheduledTime}</span>
                      {task.recurring && (
                        <span className="px-2 py-0.5 bg-purple-100 text-purple-700 text-xs rounded">
                          每日
                        </span>
                      )}
                    </div>
                  </td>
                  <td className="px-6 py-4">
                    <p className="font-medium text-gray-900">{task.title}</p>
                    {task.description && (
                      <p className="text-sm text-gray-500">{task.description}</p>
                    )}
                  </td>
                  <td className="px-6 py-4">
                    <div className="flex items-center gap-2">
                      <User className="w-4 h-4 text-gray-400" />
                      <span>{task.elderName}</span>
                    </div>
                  </td>
                  <td className="px-6 py-4">
                    <div className="flex items-center gap-2">
                      <TaskTypeIcon type={task.type} />
                      <TaskTypeLabel type={task.type} />
                    </div>
                  </td>
                  <td className="px-6 py-4">
                    <span
                      className={`px-2 py-1 text-xs font-medium rounded border ${getPriorityColor(
                        task.priority
                      )}`}
                    >
                      {getPriorityText(task.priority)}
                    </span>
                  </td>
                  <td className="px-6 py-4">
                    {task.completed ? (
                      <span className="inline-flex items-center gap-1 px-2 py-1 bg-green-100 text-green-700 rounded text-sm">
                        <CheckCircle className="w-4 h-4" />
                        已完成
                      </span>
                    ) : (
                      <span className="inline-flex items-center gap-1 px-2 py-1 bg-orange-100 text-orange-700 rounded text-sm">
                        <Clock className="w-4 h-4" />
                        待完成
                      </span>
                    )}
                  </td>
                  <td className="px-6 py-4">
                    {!task.completed ? (
                      <button
                        onClick={() => handleComplete(task.id)}
                        className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors"
                      >
                        打卡
                      </button>
                    ) : (
                      <span className="text-sm text-gray-500">
                        {task.completedAt &&
                          new Date(task.completedAt).toLocaleTimeString('zh-CN', {
                            hour: '2-digit',
                            minute: '2-digit',
                          })}
                      </span>
                    )}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}

      {/* 新建任务弹窗 */}
      <TaskModal isOpen={isModalOpen} onClose={() => setIsModalOpen(false)} />
    </div>
  );
}
