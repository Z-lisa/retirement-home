import { useEffect } from 'react';
import {
  Users,
  Bed,
  CheckCircle,
  AlertTriangle,
  TrendingUp,
  Activity,
  Heart,
  Thermometer,
} from 'lucide-react';
import { useAppStore } from '@/store';

const StatCard = ({
  title,
  value,
  subtitle,
  icon: Icon,
  color,
  trend,
}: {
  title: string;
  value: string | number;
  subtitle?: string;
  icon: React.ElementType;
  color: string;
  trend?: string;
}) => (
  <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6 hover:shadow-md transition-shadow">
    <div className="flex items-start justify-between">
      <div className="flex-1">
        <p className="text-gray-600 text-base mb-2">{title}</p>
        <p className="text-4xl font-bold text-gray-900 mb-1">{value}</p>
        {subtitle && <p className="text-sm text-gray-500">{subtitle}</p>}
        {trend && (
          <div className="flex items-center gap-1 mt-2">
            <TrendingUp className="w-4 h-4 text-green-500" />
            <span className="text-sm text-green-600">{trend}</span>
          </div>
        )}
      </div>
      <div className={`p-4 rounded-xl ${color}`}>
        <Icon className="w-8 h-8 text-white" />
      </div>
    </div>
  </div>
);

const HealthDistribution = ({
  data,
}: {
  data: { healthy: number; mild: number; moderate: number; severe: number };
}) => {
  const total = data.healthy + data.mild + data.moderate + data.severe;

  const getPercentage = (value: number) =>
    total > 0 ? Math.round((value / total) * 100) : 0;

  return (
    <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
      <h3 className="text-xl font-bold text-gray-900 mb-6">健康状况分布</h3>
      <div className="space-y-4">
        <div>
          <div className="flex justify-between items-center mb-2">
            <div className="flex items-center gap-2">
              <div className="w-4 h-4 rounded-full bg-green-500" />
              <span className="text-base text-gray-700">健康</span>
            </div>
            <span className="text-base font-semibold text-gray-900">
              {data.healthy}人 ({getPercentage(data.healthy)}%)
            </span>
          </div>
          <div className="w-full bg-gray-200 rounded-full h-3">
            <div
              className="bg-green-500 h-3 rounded-full transition-all"
              style={{ width: `${getPercentage(data.healthy)}%` }}
            />
          </div>
        </div>

        <div>
          <div className="flex justify-between items-center mb-2">
            <div className="flex items-center gap-2">
              <div className="w-4 h-4 rounded-full bg-yellow-500" />
              <span className="text-base text-gray-700">轻度</span>
            </div>
            <span className="text-base font-semibold text-gray-900">
              {data.mild}人 ({getPercentage(data.mild)}%)
            </span>
          </div>
          <div className="w-full bg-gray-200 rounded-full h-3">
            <div
              className="bg-yellow-500 h-3 rounded-full transition-all"
              style={{ width: `${getPercentage(data.mild)}%` }}
            />
          </div>
        </div>

        <div>
          <div className="flex justify-between items-center mb-2">
            <div className="flex items-center gap-2">
              <div className="w-4 h-4 rounded-full bg-orange-500" />
              <span className="text-base text-gray-700">中度</span>
            </div>
            <span className="text-base font-semibold text-gray-900">
              {data.moderate}人 ({getPercentage(data.moderate)}%)
            </span>
          </div>
          <div className="w-full bg-gray-200 rounded-full h-3">
            <div
              className="bg-orange-500 h-3 rounded-full transition-all"
              style={{ width: `${getPercentage(data.moderate)}%` }}
            />
          </div>
        </div>

        <div>
          <div className="flex justify-between items-center mb-2">
            <div className="flex items-center gap-2">
              <div className="w-4 h-4 rounded-full bg-red-500" />
              <span className="text-base text-gray-700">重度</span>
            </div>
            <span className="text-base font-semibold text-gray-900">
              {data.severe}人 ({getPercentage(data.severe)}%)
            </span>
          </div>
          <div className="w-full bg-gray-200 rounded-full h-3">
            <div
              className="bg-red-500 h-3 rounded-full transition-all"
              style={{ width: `${getPercentage(data.severe)}%` }}
            />
          </div>
        </div>
      </div>
    </div>
  );
};

const RecentAlerts = () => {
  const { deviceAlerts, resolveDeviceAlert } = useAppStore();
  const activeAlerts = deviceAlerts
    .filter((a) => a.status === 'active')
    .slice(0, 5);

  const getAlertColor = (type: string) => {
    switch (type) {
      case 'emergency':
        return 'bg-red-100 text-red-800 border-red-200';
      case 'offline':
        return 'bg-gray-100 text-gray-800 border-gray-200';
      case 'low_battery':
        return 'bg-yellow-100 text-yellow-800 border-yellow-200';
      default:
        return 'bg-orange-100 text-orange-800 border-orange-200';
    }
  };

  const getAlertTypeText = (type: string) => {
    const map: Record<string, string> = {
      emergency: '紧急',
      offline: '离线',
      low_battery: '低电量',
      abnormal: '异常',
    };
    return map[type] || type;
  };

  return (
    <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
      <div className="flex items-center justify-between mb-6">
        <h3 className="text-xl font-bold text-gray-900">设备预警</h3>
        <span className="px-3 py-1 bg-red-100 text-red-700 rounded-full text-sm font-medium">
          {activeAlerts.length} 个活跃预警
        </span>
      </div>

      {activeAlerts.length === 0 ? (
        <div className="text-center py-8 text-gray-500">
          <CheckCircle className="w-12 h-12 mx-auto mb-3 text-green-500" />
          <p className="text-lg">暂无活跃预警</p>
        </div>
      ) : (
        <div className="space-y-3">
          {activeAlerts.map((alert) => (
            <div
              key={alert.id}
              className="flex items-start justify-between p-4 bg-gray-50 rounded-lg border border-gray-100"
            >
              <div className="flex-1">
                <div className="flex items-center gap-2 mb-1">
                  <span
                    className={`px-2 py-0.5 text-xs font-medium rounded border ${getAlertColor(
                      alert.alertType
                    )}`}
                  >
                    {getAlertTypeText(alert.alertType)}
                  </span>
                  <span className="text-sm text-gray-500">{alert.location}</span>
                </div>
                <p className="text-base font-medium text-gray-900">
                  {alert.deviceName}
                </p>
                <p className="text-sm text-gray-600 mt-1">{alert.message}</p>
                <p className="text-xs text-gray-400 mt-2">
                  {new Date(alert.createdAt).toLocaleString('zh-CN')}
                </p>
              </div>
              <button
                onClick={() => resolveDeviceAlert(alert.id, '当前用户')}
                className="ml-4 px-4 py-2 bg-blue-600 text-white text-sm rounded-lg hover:bg-blue-700 transition-colors"
              >
                处理
              </button>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

const TaskProgress = ({
  completed,
  total,
}: {
  completed: number;
  total: number;
}) => {
  const percentage = total > 0 ? Math.round((completed / total) * 100) : 0;

  return (
    <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
      <h3 className="text-xl font-bold text-gray-900 mb-6">今日护理任务</h3>
      <div className="flex items-center gap-6">
        <div className="relative w-32 h-32">
          <svg className="w-full h-full transform -rotate-90">
            <circle
              cx="64"
              cy="64"
              r="56"
              stroke="#e5e7eb"
              strokeWidth="12"
              fill="none"
            />
            <circle
              cx="64"
              cy="64"
              r="56"
              stroke="#3b82f6"
              strokeWidth="12"
              fill="none"
              strokeLinecap="round"
              strokeDasharray={`${percentage * 3.52} 352`}
              className="transition-all duration-500"
            />
          </svg>
          <div className="absolute inset-0 flex items-center justify-center">
            <span className="text-3xl font-bold text-gray-900">{percentage}%</span>
          </div>
        </div>
        <div className="flex-1">
          <div className="grid grid-cols-2 gap-4">
            <div className="text-center p-4 bg-blue-50 rounded-lg">
              <p className="text-3xl font-bold text-blue-600">{total}</p>
              <p className="text-sm text-gray-600 mt-1">总任务</p>
            </div>
            <div className="text-center p-4 bg-green-50 rounded-lg">
              <p className="text-3xl font-bold text-green-600">{completed}</p>
              <p className="text-sm text-gray-600 mt-1">已完成</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default function Dashboard() {
  const { initializeData, getDashboardStats } = useAppStore();
  const stats = getDashboardStats();

  useEffect(() => {
    initializeData();
  }, [initializeData]);

  return (
    <div className="p-6 space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold text-gray-900">数据看板</h1>
          <p className="text-gray-600 mt-2 text-lg">
            欢迎使用养老院管理系统，今日运营概览
          </p>
        </div>
        <div className="text-right">
          <p className="text-2xl font-semibold text-gray-900">
            {new Date().toLocaleDateString('zh-CN', {
              year: 'numeric',
              month: 'long',
              day: 'numeric',
              weekday: 'long',
            })}
          </p>
        </div>
      </div>

      {/* 核心指标卡片 */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <StatCard
          title="在住长者"
          value={stats.totalElders}
          subtitle={`入住率 ${stats.occupancyRate}%`}
          icon={Users}
          color="bg-blue-500"
        />
        <StatCard
          title="床位使用"
          value={`${stats.occupiedBeds}/${stats.totalBeds}`}
          subtitle={`空闲床位 ${stats.totalBeds - stats.occupiedBeds} 个`}
          icon={Bed}
          color="bg-green-500"
        />
        <StatCard
          title="今日任务"
          value={`${stats.completedTasks}/${stats.todayTasks}`}
          subtitle={`完成率 ${stats.taskCompletionRate}%`}
          icon={CheckCircle}
          color="bg-purple-500"
        />
        <StatCard
          title="设备预警"
          value={stats.activeAlerts}
          subtitle={stats.activeAlerts > 0 ? '需要立即处理' : '一切正常'}
          icon={AlertTriangle}
          color={stats.activeAlerts > 0 ? 'bg-red-500' : 'bg-gray-500'}
        />
      </div>

      {/* 中间区域 */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <HealthDistribution data={stats.healthDistribution} />
        <TaskProgress
          completed={stats.completedTasks}
          total={stats.todayTasks}
        />
      </div>

      {/* 底部区域 */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2">
          <RecentAlerts />
        </div>
        <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
          <h3 className="text-xl font-bold text-gray-900 mb-6">快速导航</h3>
          <div className="space-y-3">
            <a
              href="/elders"
              className="flex items-center gap-4 p-4 bg-gray-50 rounded-lg hover:bg-blue-50 transition-colors group"
            >
              <div className="p-3 bg-blue-100 rounded-lg group-hover:bg-blue-200 transition-colors">
                <Users className="w-6 h-6 text-blue-600" />
              </div>
              <div className="flex-1">
                <p className="font-semibold text-gray-900">长者档案</p>
                <p className="text-sm text-gray-600">管理长者信息和健康状况</p>
              </div>
            </a>
            <a
              href="/care-tasks"
              className="flex items-center gap-4 p-4 bg-gray-50 rounded-lg hover:bg-green-50 transition-colors group"
            >
              <div className="p-3 bg-green-100 rounded-lg group-hover:bg-green-200 transition-colors">
                <Activity className="w-6 h-6 text-green-600" />
              </div>
              <div className="flex-1">
                <p className="font-semibold text-gray-900">护理打卡</p>
                <p className="text-sm text-gray-600">执行和记录护理任务</p>
              </div>
            </a>
            <a
              href="/rooms"
              className="flex items-center gap-4 p-4 bg-gray-50 rounded-lg hover:bg-purple-50 transition-colors group"
            >
              <div className="p-3 bg-purple-100 rounded-lg group-hover:bg-purple-200 transition-colors">
                <Bed className="w-6 h-6 text-purple-600" />
              </div>
              <div className="flex-1">
                <p className="font-semibold text-gray-900">房间管理</p>
                <p className="text-sm text-gray-600">查看房间和床位状态</p>
              </div>
            </a>
          </div>
        </div>
      </div>
    </div>
  );
}
