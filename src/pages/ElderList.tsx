import { useState } from 'react';
import { useAppStore } from '@/store';
import { Elder } from '@/types';
import { Link } from 'react-router-dom';

const statusLabels: Record<string, string> = {
  active: '在住',
  hospitalized: '住院',
  discharged: '已出院',
};

const statusColors: Record<string, string> = {
  active: 'elder-badge-success',
  hospitalized: 'elder-badge-warning',
  discharged: 'elder-badge-info',
};

const mobilityLabels: Record<string, string> = {
  independent: '自理',
  assisted: '半护理',
  bedridden: '全护理',
};

export default function ElderList() {
  const { elders, deleteElder } = useAppStore();
  const [searchTerm, setSearchTerm] = useState('');
  const [statusFilter, setStatusFilter] = useState<string>('all');
  const [showDeleteConfirm, setShowDeleteConfirm] = useState<string | null>(null);

  const filteredElders = elders.filter((elder) => {
    const matchesSearch = elder.name.includes(searchTerm) || elder.idCard.includes(searchTerm);
    const matchesStatus = statusFilter === 'all' || elder.status === statusFilter;
    return matchesSearch && matchesStatus;
  });

  const handleDelete = (id: string) => {
    deleteElder(id);
    setShowDeleteConfirm(null);
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
        <h1 className="text-elder-2xl font-bold text-gray-800">长者档案管理</h1>
        <Link to="/elders/new" className="elder-btn elder-btn-primary text-center">
          + 新增长者
        </Link>
      </div>

      <div className="elder-card">
        <div className="flex flex-col md:flex-row gap-4">
          <div className="flex-1">
            <input
              type="text"
              placeholder="搜索姓名或身份证号..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="elder-input"
            />
          </div>
          <div className="flex gap-2">
            {['all', 'active', 'hospitalized', 'discharged'].map((status) => (
              <button
                key={status}
                onClick={() => setStatusFilter(status)}
                className={`px-4 py-3 rounded-lg text-elder-base font-medium transition-all ${
                  statusFilter === status
                    ? 'bg-primary-600 text-white'
                    : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                }`}
              >
                {status === 'all' ? '全部' : statusLabels[status]}
              </button>
            ))}
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {filteredElders.map((elder) => (
          <div key={elder.id} className="elder-card">
            <div className="flex items-start justify-between mb-4">
              <div className="flex items-center gap-4">
                <div className="w-16 h-16 bg-primary-100 rounded-full flex items-center justify-center text-3xl">
                  {elder.gender === 'male' ? '👴' : '👵'}
                </div>
                <div>
                  <h3 className="text-elder-xl font-bold text-gray-800">{elder.name}</h3>
                  <p className="text-elder-base text-gray-500">
                    {elder.age}岁 | {elder.gender === 'male' ? '男' : '女'}
                  </p>
                </div>
              </div>
              <span className={`elder-badge ${statusColors[elder.status]}`}>
                {statusLabels[elder.status]}
              </span>
            </div>

            <div className="space-y-2 mb-4">
              <div className="flex justify-between text-elder-base">
                <span className="text-gray-500">行动能力</span>
                <span className="font-medium text-gray-800">
                  {mobilityLabels[elder.healthStatus.mobility]}
                </span>
              </div>
              <div className="flex justify-between text-elder-base">
                <span className="text-gray-500">血型</span>
                <span className="font-medium text-gray-800">{elder.bloodType}型</span>
              </div>
              <div className="flex justify-between text-elder-base">
                <span className="text-gray-500">身高/体重</span>
                <span className="font-medium text-gray-800">
                  {elder.height}cm / {elder.weight}kg
                </span>
              </div>
              <div className="flex justify-between text-elder-base">
                <span className="text-gray-500">入住日期</span>
                <span className="font-medium text-gray-800">{elder.checkInDate}</span>
              </div>
            </div>

            {elder.chronicDiseases.length > 0 && (
              <div className="mb-4">
                <p className="text-elder-base text-gray-500 mb-2">慢性病</p>
                <div className="flex flex-wrap gap-2">
                  {elder.chronicDiseases.map((disease, index) => (
                    <span key={index} className="elder-badge elder-badge-warning">
                      {disease}
                    </span>
                  ))}
                </div>
              </div>
            )}

            <div className="flex gap-2 pt-4 border-t border-gray-200">
              <Link
                to={`/elders/${elder.id}`}
                className="flex-1 elder-btn bg-gray-100 text-gray-700 hover:bg-gray-200 text-center"
              >
                查看
              </Link>
              <Link
                to={`/elders/${elder.id}/edit`}
                className="flex-1 elder-btn bg-primary-100 text-primary-700 hover:bg-primary-200 text-center"
              >
                编辑
              </Link>
              <button
                onClick={() => setShowDeleteConfirm(elder.id)}
                className="elder-btn bg-red-100 text-red-700 hover:bg-red-200"
              >
                删除
              </button>
            </div>

            {showDeleteConfirm === elder.id && (
              <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
                <div className="bg-white rounded-xl p-6 max-w-md w-full mx-4">
                  <h3 className="text-elder-xl font-bold text-gray-800 mb-4">确认删除</h3>
                  <p className="text-elder-base text-gray-600 mb-6">
                    确定要删除长者「{elder.name}」的档案吗？此操作不可恢复。
                  </p>
                  <div className="flex gap-4">
                    <button
                      onClick={() => setShowDeleteConfirm(null)}
                      className="flex-1 elder-btn bg-gray-100 text-gray-700 hover:bg-gray-200"
                    >
                      取消
                    </button>
                    <button
                      onClick={() => handleDelete(elder.id)}
                      className="flex-1 elder-btn elder-btn-danger"
                    >
                      确认删除
                    </button>
                  </div>
                </div>
              </div>
            )}
          </div>
        ))}
      </div>

      {filteredElders.length === 0 && (
        <div className="elder-card text-center py-12">
          <p className="text-elder-xl text-gray-500">暂无匹配的长者信息</p>
        </div>
      )}
    </div>
  );
}
