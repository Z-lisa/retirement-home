import { useState } from 'react';
import { useAppStore } from '../store';
import { Elder } from '../types';

const Elders = () => {
  const { elders, addElder, updateElder, deleteElder } = useAppStore();
  const [searchTerm, setSearchTerm] = useState('');
  const [statusFilter, setStatusFilter] = useState<'all' | 'active' | 'discharged'>('all');
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingElder, setEditingElder] = useState<Elder | null>(null);
  const [formData, setFormData] = useState({
    name: '',
    gender: '男' as '男' | '女',
    age: 70,
    height: 165,
    weight: 60,
    phone: '',
    roomId: '',
    bedNumber: 1,
    healthStatus: '',
    emergencyContact: '',
    emergencyPhone: '',
    admissionDate: new Date().toISOString().split('T')[0],
    status: 'active' as 'active' | 'discharged',
    avatar: '👴',
  });

  const filteredElders = elders.filter((elder) => {
    const matchesSearch = elder.name.includes(searchTerm);
    const matchesStatus = statusFilter === 'all' || elder.status === statusFilter;
    return matchesSearch && matchesStatus;
  });

  const resetForm = () => {
    setFormData({
      name: '',
      gender: '男',
      age: 70,
      height: 165,
      weight: 60,
      phone: '',
      roomId: '',
      bedNumber: 1,
      healthStatus: '',
      emergencyContact: '',
      emergencyPhone: '',
      admissionDate: new Date().toISOString().split('T')[0],
      status: 'active',
      avatar: '👴',
    });
    setEditingElder(null);
  };

  const openModal = (elder?: Elder) => {
    if (elder) {
      setEditingElder(elder);
      setFormData({
        name: elder.name,
        gender: elder.gender,
        age: elder.age,
        height: elder.height,
        weight: elder.weight,
        phone: elder.phone,
        roomId: elder.roomId,
        bedNumber: elder.bedNumber,
        healthStatus: elder.healthStatus,
        emergencyContact: elder.emergencyContact,
        emergencyPhone: elder.emergencyPhone,
        admissionDate: elder.admissionDate,
        status: elder.status,
        avatar: elder.avatar,
      });
    } else {
      resetForm();
    }
    setIsModalOpen(true);
  };

  const handleSubmit = () => {
    if (editingElder) {
      updateElder(editingElder.id, formData);
    } else {
      addElder(formData);
    }
    setIsModalOpen(false);
    resetForm();
  };

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold text-gray-800 mb-2">长者档案</h1>
          <p className="text-lg text-gray-500">管理在院长者信息</p>
        </div>
        <button
          onClick={() => openModal()}
          className="bg-primary-600 hover:bg-primary-700 text-white px-6 py-3 rounded-xl text-lg font-semibold transition-colors"
        >
          ➕ 新增长者
        </button>
      </div>

      <div className="bg-white rounded-2xl shadow-sm p-6 border border-gray-100">
        <div className="flex flex-wrap gap-4 items-center">
          <div className="flex-1 min-w-64">
            <input
              type="text"
              placeholder="🔍 搜索长者姓名..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="w-full px-5 py-3 text-lg border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-primary-500 focus:border-transparent"
            />
          </div>
          <select
            value={statusFilter}
            onChange={(e) => setStatusFilter(e.target.value as typeof statusFilter)}
            className="px-5 py-3 text-lg border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-primary-500"
          >
            <option value="all">全部状态</option>
            <option value="active">在院</option>
            <option value="discharged">已出院</option>
          </select>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {filteredElders.map((elder) => (
          <div key={elder.id} className="bg-white rounded-2xl shadow-sm border border-gray-100 overflow-hidden">
            <div className="p-6">
              <div className="flex items-start justify-between mb-4">
                <div className="flex items-center gap-4">
                  <span className="text-5xl">{elder.avatar}</span>
                  <div>
                    <h3 className="text-xl font-bold text-gray-800">{elder.name}</h3>
                    <p className="text-gray-500">{elder.gender} · {elder.age}岁</p>
                  </div>
                </div>
                <span className={`px-3 py-1 rounded-full text-sm font-semibold ${
                  elder.status === 'active'
                    ? 'bg-success-50 text-success-600'
                    : 'bg-gray-100 text-gray-600'
                }`}>
                  {elder.status === 'active' ? '在院' : '已出院'}
                </span>
              </div>
              
              <div className="space-y-3 text-gray-600">
                <p>🏠 房间号：{elder.roomId} · {elder.bedNumber}号床</p>
                <p>📞 联系电话：{elder.phone}</p>
                <p>📅 入住日期：{elder.admissionDate}</p>
                <div className="bg-primary-50 rounded-xl p-4 mt-4">
                  <p className="font-semibold text-primary-700 mb-1">💊 健康状况</p>
                  <p className="text-gray-700">{elder.healthStatus}</p>
                </div>
                <div className="text-sm text-gray-500">
                  <p>紧急联系人：{elder.emergencyContact}</p>
                  <p>联系电话：{elder.emergencyPhone}</p>
                </div>
              </div>

              <div className="flex gap-3 mt-6 pt-4 border-t border-gray-100">
                <button
                  onClick={() => openModal(elder)}
                  className="flex-1 bg-gray-100 hover:bg-gray-200 text-gray-700 py-3 rounded-xl font-semibold transition-colors"
                >
                  ✏️ 编辑
                </button>
                <button
                  onClick={() => deleteElder(elder.id)}
                  className="flex-1 bg-danger-50 hover:bg-danger-100 text-danger-600 py-3 rounded-xl font-semibold transition-colors"
                >
                  🗑️ 删除
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>

      {isModalOpen && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
          <div className="bg-white rounded-2xl shadow-2xl w-full max-w-2xl max-h-[90vh] overflow-y-auto">
            <div className="p-6 border-b border-gray-100">
              <h2 className="text-2xl font-bold text-gray-800">
                {editingElder ? '编辑长者信息' : '新增长者'}
              </h2>
            </div>
            <div className="p-6 space-y-5">
              <div className="grid grid-cols-2 gap-5">
                <div>
                  <label className="block text-lg font-semibold text-gray-700 mb-2">姓名</label>
                  <input
                    type="text"
                    value={formData.name}
                    onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                    className="w-full px-4 py-3 text-lg border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-primary-500"
                  />
                </div>
                <div>
                  <label className="block text-lg font-semibold text-gray-700 mb-2">性别</label>
                  <select
                    value={formData.gender}
                    onChange={(e) => setFormData({ ...formData, gender: e.target.value as '男' | '女', avatar: e.target.value === '男' ? '👴' : '👵' })}
                    className="w-full px-4 py-3 text-lg border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-primary-500"
                  >
                    <option value="男">男</option>
                    <option value="女">女</option>
                  </select>
                </div>
                <div>
                  <label className="block text-lg font-semibold text-gray-700 mb-2">年龄</label>
                  <input
                    type="number"
                    value={formData.age}
                    onChange={(e) => setFormData({ ...formData, age: parseInt(e.target.value) })}
                    className="w-full px-4 py-3 text-lg border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-primary-500"
                  />
                </div>
                <div>
                  <label className="block text-lg font-semibold text-gray-700 mb-2">身高 (cm)</label>
                  <input
                    type="number"
                    value={formData.height}
                    onChange={(e) => setFormData({ ...formData, height: parseInt(e.target.value) })}
                    className="w-full px-4 py-3 text-lg border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-primary-500"
                  />
                </div>
                <div>
                  <label className="block text-lg font-semibold text-gray-700 mb-2">体重 (kg)</label>
                  <input
                    type="number"
                    value={formData.weight}
                    onChange={(e) => setFormData({ ...formData, weight: parseInt(e.target.value) })}
                    className="w-full px-4 py-3 text-lg border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-primary-500"
                  />
                </div>
                <div>
                  <label className="block text-lg font-semibold text-gray-700 mb-2">联系电话</label>
                  <input
                    type="text"
                    value={formData.phone}
                    onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                    className="w-full px-4 py-3 text-lg border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-primary-500"
                  />
                </div>
                <div>
                  <label className="block text-lg font-semibold text-gray-700 mb-2">房间号</label>
                  <input
                    type="text"
                    value={formData.roomId}
                    onChange={(e) => setFormData({ ...formData, roomId: e.target.value })}
                    placeholder="如: 101"
                    className="w-full px-4 py-3 text-lg border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-primary-500"
                  />
                </div>
                <div>
                  <label className="block text-lg font-semibold text-gray-700 mb-2">床位号</label>
                  <input
                    type="number"
                    value={formData.bedNumber}
                    onChange={(e) => setFormData({ ...formData, bedNumber: parseInt(e.target.value) })}
                    className="w-full px-4 py-3 text-lg border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-primary-500"
                  />
                </div>
              </div>
              <div>
                <label className="block text-lg font-semibold text-gray-700 mb-2">健康状况</label>
                <textarea
                  value={formData.healthStatus}
                  onChange={(e) => setFormData({ ...formData, healthStatus: e.target.value })}
                  rows={3}
                  className="w-full px-4 py-3 text-lg border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-primary-500"
                />
              </div>
              <div className="grid grid-cols-2 gap-5">
                <div>
                  <label className="block text-lg font-semibold text-gray-700 mb-2">紧急联系人</label>
                  <input
                    type="text"
                    value={formData.emergencyContact}
                    onChange={(e) => setFormData({ ...formData, emergencyContact: e.target.value })}
                    className="w-full px-4 py-3 text-lg border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-primary-500"
                  />
                </div>
                <div>
                  <label className="block text-lg font-semibold text-gray-700 mb-2">紧急联系电话</label>
                  <input
                    type="text"
                    value={formData.emergencyPhone}
                    onChange={(e) => setFormData({ ...formData, emergencyPhone: e.target.value })}
                    className="w-full px-4 py-3 text-lg border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-primary-500"
                  />
                </div>
                <div>
                  <label className="block text-lg font-semibold text-gray-700 mb-2">入住日期</label>
                  <input
                    type="date"
                    value={formData.admissionDate}
                    onChange={(e) => setFormData({ ...formData, admissionDate: e.target.value })}
                    className="w-full px-4 py-3 text-lg border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-primary-500"
                  />
                </div>
                <div>
                  <label className="block text-lg font-semibold text-gray-700 mb-2">状态</label>
                  <select
                    value={formData.status}
                    onChange={(e) => setFormData({ ...formData, status: e.target.value as 'active' | 'discharged' })}
                    className="w-full px-4 py-3 text-lg border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-primary-500"
                  >
                    <option value="active">在院</option>
                    <option value="discharged">已出院</option>
                  </select>
                </div>
              </div>
            </div>
            <div className="p-6 border-t border-gray-100 flex gap-4">
              <button
                onClick={() => { setIsModalOpen(false); resetForm(); }}
                className="flex-1 bg-gray-100 hover:bg-gray-200 text-gray-700 py-4 rounded-xl text-lg font-semibold transition-colors"
              >
                取消
              </button>
              <button
                onClick={handleSubmit}
                className="flex-1 bg-primary-600 hover:bg-primary-700 text-white py-4 rounded-xl text-lg font-semibold transition-colors"
              >
                {editingElder ? '保存修改' : '新增'}
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default Elders;
