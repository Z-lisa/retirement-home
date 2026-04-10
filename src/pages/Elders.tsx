import { useState, useMemo, useEffect } from 'react';
import {
  Search,
  Plus,
  Edit,
  Trash2,
  User,
  Phone,
  MapPin,
  Heart,
  Calendar,
  Bed,
  Filter,
  X,
  ChevronLeft,
  ChevronRight,
} from 'lucide-react';
import { useAppStore } from '@/store';
import type { Elder } from '@/types';

const ElderModal = ({
  isOpen,
  onClose,
  elder,
}: {
  isOpen: boolean;
  onClose: () => void;
  elder: Elder | null;
}) => {
  const { addElder, updateElder, rooms, beds } = useAppStore();
  const [formData, setFormData] = useState<Partial<Elder>>({
    name: '',
    gender: 'female',
    age: 70,
    birthDate: '',
    height: 160,
    weight: 60,
    phone: '',
    emergencyContact: '',
    emergencyPhone: '',
    address: '',
    healthStatus: 'healthy',
    medicalHistory: [],
    allergies: [],
    status: 'active',
    notes: '',
  });

  const [medicalInput, setMedicalInput] = useState('');
  const [allergyInput, setAllergyInput] = useState('');

  // 当编辑时填充表单 - 使用useEffect而不是useState
  useEffect(() => {
    if (elder) {
      setFormData({
        name: elder.name || '',
        gender: elder.gender || 'female',
        age: elder.age || 70,
        birthDate: elder.birthDate || '',
        height: elder.height || 160,
        weight: elder.weight || 60,
        phone: elder.phone || '',
        emergencyContact: elder.emergencyContact || '',
        emergencyPhone: elder.emergencyPhone || '',
        address: elder.address || '',
        healthStatus: elder.healthStatus || 'healthy',
        medicalHistory: elder.medicalHistory || [],
        allergies: elder.allergies || [],
        status: elder.status || 'active',
        notes: elder.notes || '',
      });
    } else {
      // 新增时重置表单
      setFormData({
        name: '',
        gender: 'female',
        age: 70,
        birthDate: '',
        height: 160,
        weight: 60,
        phone: '',
        emergencyContact: '',
        emergencyPhone: '',
        address: '',
        healthStatus: 'healthy',
        medicalHistory: [],
        allergies: [],
        status: 'active',
        notes: '',
      });
    }
    setMedicalInput('');
    setAllergyInput('');
  }, [elder, isOpen]);

  if (!isOpen) return null;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (elder) {
      updateElder(elder.id, formData);
    } else {
      addElder(formData as Omit<Elder, 'id' | 'createdAt' | 'updatedAt'>);
    }
    onClose();
  };

  const addMedicalHistory = () => {
    if (medicalInput.trim()) {
      setFormData({
        ...formData,
        medicalHistory: [...(formData.medicalHistory || []), medicalInput.trim()],
      });
      setMedicalInput('');
    }
  };

  const removeMedicalHistory = (index: number) => {
    setFormData({
      ...formData,
      medicalHistory: formData.medicalHistory?.filter((_, i) => i !== index) || [],
    });
  };

  const addAllergy = () => {
    if (allergyInput.trim()) {
      setFormData({
        ...formData,
        allergies: [...(formData.allergies || []), allergyInput.trim()],
      });
      setAllergyInput('');
    }
  };

  const removeAllergy = (index: number) => {
    setFormData({
      ...formData,
      allergies: formData.allergies?.filter((_, i) => i !== index) || [],
    });
  };

  return (
    <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
      <div className="bg-white rounded-2xl w-full max-w-4xl max-h-[90vh] overflow-hidden flex flex-col">
        <div className="flex items-center justify-between p-6 border-b border-gray-200">
          <h2 className="text-2xl font-bold text-gray-900">
            {elder ? '编辑长者信息' : '新增长者'}
          </h2>
          <button
            onClick={onClose}
            className="p-2 hover:bg-gray-100 rounded-lg transition-colors"
          >
            <X className="w-6 h-6 text-gray-500" />
          </button>
        </div>

        <div className="flex-1 overflow-y-auto p-6">
          <form id="elder-form" onSubmit={handleSubmit} className="space-y-6">
            {/* 基本信息 */}
            <div>
              <h3 className="text-lg font-semibold text-gray-900 mb-4">基本信息</h3>
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">
                    姓名 <span className="text-red-500">*</span>
                  </label>
                  <input
                    type="text"
                    required
                    value={formData.name}
                    onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                    className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                    placeholder="请输入姓名"
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">
                    性别 <span className="text-red-500">*</span>
                  </label>
                  <select
                    value={formData.gender}
                    onChange={(e) =>
                      setFormData({ ...formData, gender: e.target.value as Elder['gender'] })
                    }
                    className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                  >
                    <option value="female">女</option>
                    <option value="male">男</option>
                  </select>
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">
                    年龄 <span className="text-red-500">*</span>
                  </label>
                  <input
                    type="number"
                    required
                    min={60}
                    max={120}
                    value={formData.age}
                    onChange={(e) =>
                      setFormData({ ...formData, age: parseInt(e.target.value) })
                    }
                    className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">
                    出生日期
                  </label>
                  <input
                    type="date"
                    value={formData.birthDate}
                    onChange={(e) =>
                      setFormData({ ...formData, birthDate: e.target.value })
                    }
                    className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">
                    身高 (cm)
                  </label>
                  <input
                    type="number"
                    min={100}
                    max={200}
                    value={formData.height}
                    onChange={(e) =>
                      setFormData({ ...formData, height: parseInt(e.target.value) })
                    }
                    className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">
                    体重 (kg)
                  </label>
                  <input
                    type="number"
                    min={30}
                    max={150}
                    value={formData.weight}
                    onChange={(e) =>
                      setFormData({ ...formData, weight: parseInt(e.target.value) })
                    }
                    className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                  />
                </div>
              </div>
            </div>

            {/* 联系信息 */}
            <div>
              <h3 className="text-lg font-semibold text-gray-900 mb-4">联系信息</h3>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">
                    联系电话
                  </label>
                  <input
                    type="tel"
                    value={formData.phone}
                    onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                    className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                    placeholder="请输入联系电话"
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">
                    紧急联系人
                  </label>
                  <input
                    type="text"
                    value={formData.emergencyContact}
                    onChange={(e) =>
                      setFormData({ ...formData, emergencyContact: e.target.value })
                    }
                    className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                    placeholder="请输入紧急联系人姓名"
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">
                    紧急联系电话
                  </label>
                  <input
                    type="tel"
                    value={formData.emergencyPhone}
                    onChange={(e) =>
                      setFormData({ ...formData, emergencyPhone: e.target.value })
                    }
                    className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                    placeholder="请输入紧急联系电话"
                  />
                </div>

                <div className="md:col-span-2">
                  <label className="block text-sm font-medium text-gray-700 mb-1">
                    家庭住址
                  </label>
                  <input
                    type="text"
                    value={formData.address}
                    onChange={(e) =>
                      setFormData({ ...formData, address: e.target.value })
                    }
                    className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                    placeholder="请输入家庭住址"
                  />
                </div>
              </div>
            </div>

            {/* 健康信息 */}
            <div>
              <h3 className="text-lg font-semibold text-gray-900 mb-4">健康信息</h3>
              <div className="space-y-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">
                    健康状况
                  </label>
                  <select
                    value={formData.healthStatus}
                    onChange={(e) =>
                      setFormData({
                        ...formData,
                        healthStatus: e.target.value as Elder['healthStatus'],
                      })
                    }
                    className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                  >
                    <option value="healthy">健康</option>
                    <option value="mild">轻度护理</option>
                    <option value="moderate">中度护理</option>
                    <option value="severe">重度护理</option>
                  </select>
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">
                    病史
                  </label>
                  <div className="flex gap-2 mb-2">
                    <input
                      type="text"
                      value={medicalInput}
                      onChange={(e) => setMedicalInput(e.target.value)}
                      onKeyPress={(e) => e.key === 'Enter' && (e.preventDefault(), addMedicalHistory())}
                      className="flex-1 px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                      placeholder="输入病史后按回车添加"
                    />
                    <button
                      type="button"
                      onClick={addMedicalHistory}
                      className="px-4 py-2 bg-gray-100 text-gray-700 rounded-lg hover:bg-gray-200 transition-colors"
                    >
                      添加
                    </button>
                  </div>
                  <div className="flex flex-wrap gap-2">
                    {formData.medicalHistory?.map((item, index) => (
                      <span
                        key={index}
                        className="inline-flex items-center gap-1 px-3 py-1 bg-blue-100 text-blue-700 rounded-full text-sm"
                      >
                        {item}
                        <button
                          type="button"
                          onClick={() => removeMedicalHistory(index)}
                          className="hover:text-blue-900"
                        >
                          <X className="w-4 h-4" />
                        </button>
                      </span>
                    ))}
                  </div>
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">
                    过敏源
                  </label>
                  <div className="flex gap-2 mb-2">
                    <input
                      type="text"
                      value={allergyInput}
                      onChange={(e) => setAllergyInput(e.target.value)}
                      onKeyPress={(e) => e.key === 'Enter' && (e.preventDefault(), addAllergy())}
                      className="flex-1 px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                      placeholder="输入过敏源后按回车添加"
                    />
                    <button
                      type="button"
                      onClick={addAllergy}
                      className="px-4 py-2 bg-gray-100 text-gray-700 rounded-lg hover:bg-gray-200 transition-colors"
                    >
                      添加
                    </button>
                  </div>
                  <div className="flex flex-wrap gap-2">
                    {formData.allergies?.map((item, index) => (
                      <span
                        key={index}
                        className="inline-flex items-center gap-1 px-3 py-1 bg-red-100 text-red-700 rounded-full text-sm"
                      >
                        {item}
                        <button
                          type="button"
                          onClick={() => removeAllergy(index)}
                          className="hover:text-red-900"
                        >
                          <X className="w-4 h-4" />
                        </button>
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            </div>

            {/* 状态信息 */}
            <div>
              <h3 className="text-lg font-semibold text-gray-900 mb-4">状态信息</h3>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">
                    当前状态
                  </label>
                  <select
                    value={formData.status}
                    onChange={(e) =>
                      setFormData({ ...formData, status: e.target.value as Elder['status'] })
                    }
                    className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                  >
                    <option value="active">在院</option>
                    <option value="hospitalized">住院中</option>
                    <option value="checked_out">已出院</option>
                    <option value="deceased">已故</option>
                  </select>
                </div>
              </div>

              <div className="mt-4">
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  备注
                </label>
                <textarea
                  value={formData.notes}
                  onChange={(e) => setFormData({ ...formData, notes: e.target.value })}
                  rows={3}
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                  placeholder="请输入备注信息"
                />
              </div>
            </div>
          </form>
        </div>

        <div className="flex items-center justify-end gap-3 p-6 border-t border-gray-200">
          <button
            onClick={onClose}
            className="px-6 py-2 border border-gray-300 text-gray-700 rounded-lg hover:bg-gray-50 transition-colors"
          >
            取消
          </button>
          <button
            type="submit"
            form="elder-form"
            className="px-6 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors"
          >
            {elder ? '保存修改' : '添加长者'}
          </button>
        </div>
      </div>
    </div>
  );
};

export default function Elders() {
  const { elders, rooms, deleteElder } = useAppStore();
  const [searchKeyword, setSearchKeyword] = useState('');
  const [statusFilter, setStatusFilter] = useState<Elder['status'] | ''>('');
  const [healthFilter, setHealthFilter] = useState<Elder['healthStatus'] | ''>('');
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingElder, setEditingElder] = useState<Elder | null>(null);
  const [currentPage, setCurrentPage] = useState(1);
  const itemsPerPage = 10;

  // 过滤长者列表 - 修复搜索逻辑
  const filteredElders = useMemo(() => {
    return elders.filter((elder) => {
      // 姓名搜索 - 支持模糊匹配
      const matchKeyword = !searchKeyword || 
        elder.name.includes(searchKeyword.trim()) ||
        elder.phone.includes(searchKeyword.trim());
      
      // 状态过滤
      const matchStatus = !statusFilter || elder.status === statusFilter;
      
      // 健康状况过滤
      const matchHealth = !healthFilter || elder.healthStatus === healthFilter;
      
      return matchKeyword && matchStatus && matchHealth;
    });
  }, [elders, searchKeyword, statusFilter, healthFilter]);

  // 分页 - 基于过滤后的结果
  const totalPages = Math.ceil(filteredElders.length / itemsPerPage);
  const paginatedElders = filteredElders.slice(
    (currentPage - 1) * itemsPerPage,
    currentPage * itemsPerPage
  );

  // 当搜索条件变化时重置到第一页
  useEffect(() => {
    setCurrentPage(1);
  }, [searchKeyword, statusFilter, healthFilter]);

  const handleEdit = (elder: Elder) => {
    setEditingElder(elder);
    setIsModalOpen(true);
  };

  const handleAdd = () => {
    setEditingElder(null);
    setIsModalOpen(true);
  };

  const handleCloseModal = () => {
    setIsModalOpen(false);
    setEditingElder(null);
  };

  const handleDelete = (id: string) => {
    if (confirm('确定要删除这位长者的信息吗？')) {
      deleteElder(id);
    }
  };

  const getHealthStatusText = (status: Elder['healthStatus']) => {
    const map: Record<Elder['healthStatus'], string> = {
      healthy: '健康',
      mild: '轻度',
      moderate: '中度',
      severe: '重度',
    };
    return map[status];
  };

  const getHealthStatusColor = (status: Elder['healthStatus']) => {
    const map: Record<Elder['healthStatus'], string> = {
      healthy: 'bg-green-100 text-green-800',
      mild: 'bg-yellow-100 text-yellow-800',
      moderate: 'bg-orange-100 text-orange-800',
      severe: 'bg-red-100 text-red-800',
    };
    return map[status];
  };

  const getStatusText = (status: Elder['status']) => {
    const map: Record<Elder['status'], string> = {
      active: '在院',
      hospitalized: '住院中',
      deceased: '已故',
      checked_out: '已出院',
    };
    return map[status];
  };

  const getStatusColor = (status: Elder['status']) => {
    const map: Record<Elder['status'], string> = {
      active: 'bg-green-100 text-green-800',
      hospitalized: 'bg-blue-100 text-blue-800',
      deceased: 'bg-gray-100 text-gray-800',
      checked_out: 'bg-yellow-100 text-yellow-800',
    };
    return map[status];
  };

  const getRoomInfo = (roomId: string | null, bedId: string | null) => {
    if (!roomId || !bedId) return '未分配';
    const room = rooms.find((r) => r.id === roomId);
    const bed = room?.beds.find((b) => b.id === bedId);
    return room && bed ? `${room.roomNumber}床${bed.bedNumber.split('-')[1]}` : '未分配';
  };

  return (
    <div className="p-6 space-y-6">
      {/* 页面标题 */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold text-gray-900">长者档案管理</h1>
          <p className="text-gray-600 mt-2 text-lg">管理长者基本信息、健康状况和住宿安排</p>
        </div>
        <button
          onClick={handleAdd}
          className="flex items-center gap-2 px-6 py-3 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors text-lg font-medium"
        >
          <Plus className="w-5 h-5" />
          新增长者
        </button>
      </div>

      {/* 搜索和过滤 */}
      <div className="bg-white p-4 rounded-xl shadow-sm border border-gray-200">
        <div className="flex flex-wrap gap-4">
          <div className="flex-1 min-w-[300px]">
            <div className="relative">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
              <input
                type="text"
                value={searchKeyword}
                onChange={(e) => setSearchKeyword(e.target.value)}
                placeholder="搜索姓名或电话..."
                className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
              />
            </div>
          </div>

          <select
            value={statusFilter}
            onChange={(e) => setStatusFilter(e.target.value as Elder['status'] | '')}
            className="px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
          >
            <option value="">所有状态</option>
            <option value="active">在院</option>
            <option value="hospitalized">住院中</option>
            <option value="checked_out">已出院</option>
            <option value="deceased">已故</option>
          </select>

          <select
            value={healthFilter}
            onChange={(e) => setHealthFilter(e.target.value as Elder['healthStatus'] | '')}
            className="px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
          >
            <option value="">所有健康状况</option>
            <option value="healthy">健康</option>
            <option value="mild">轻度护理</option>
            <option value="moderate">中度护理</option>
            <option value="severe">重度护理</option>
          </select>
        </div>
      </div>

      {/* 长者列表 */}
      <div className="bg-white rounded-xl shadow-sm border border-gray-200 overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead className="bg-gray-50">
              <tr>
                <th className="px-6 py-4 text-left text-sm font-semibold text-gray-900">长者信息</th>
                <th className="px-6 py-4 text-left text-sm font-semibold text-gray-900">年龄/性别</th>
                <th className="px-6 py-4 text-left text-sm font-semibold text-gray-900">健康状况</th>
                <th className="px-6 py-4 text-left text-sm font-semibold text-gray-900">房间床位</th>
                <th className="px-6 py-4 text-left text-sm font-semibold text-gray-900">联系电话</th>
                <th className="px-6 py-4 text-left text-sm font-semibold text-gray-900">状态</th>
                <th className="px-6 py-4 text-left text-sm font-semibold text-gray-900">操作</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-200">
              {paginatedElders.length === 0 ? (
                <tr>
                  <td colSpan={7} className="px-6 py-12 text-center text-gray-500">
                    <User className="w-12 h-12 mx-auto mb-3 text-gray-300" />
                    <p className="text-lg">暂无长者数据</p>
                  </td>
                </tr>
              ) : (
                paginatedElders.map((elder) => (
                  <tr key={elder.id} className="hover:bg-gray-50">
                    <td className="px-6 py-4">
                      <div className="flex items-center gap-3">
                        <div className="w-10 h-10 rounded-full bg-blue-100 flex items-center justify-center">
                          <User className="w-5 h-5 text-blue-600" />
                        </div>
                        <div>
                          <p className="font-medium text-gray-900">{elder.name}</p>
                          <p className="text-sm text-gray-500">
                            入住: {new Date(elder.checkInDate).toLocaleDateString('zh-CN')}
                          </p>
                        </div>
                      </div>
                    </td>
                    <td className="px-6 py-4">
                      <p className="text-gray-900">{elder.age}岁</p>
                      <p className="text-sm text-gray-500">
                        {elder.gender === 'male' ? '男' : '女'}
                      </p>
                    </td>
                    <td className="px-6 py-4">
                      <span
                        className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium ${getHealthStatusColor(
                          elder.healthStatus
                        )}`}
                      >
                        {getHealthStatusText(elder.healthStatus)}
                      </span>
                      {elder.medicalHistory.length > 0 && (
                        <p className="text-sm text-gray-500 mt-1">
                          {elder.medicalHistory.slice(0, 2).join(', ')}
                          {elder.medicalHistory.length > 2 && '...'}
                        </p>
                      )}
                    </td>
                    <td className="px-6 py-4">
                      <div className="flex items-center gap-2">
                        <Bed className="w-4 h-4 text-gray-400" />
                        <span className="text-gray-900">
                          {getRoomInfo(elder.roomId, elder.bedId)}
                        </span>
                      </div>
                    </td>
                    <td className="px-6 py-4">
                      <div className="flex items-center gap-2">
                        <Phone className="w-4 h-4 text-gray-400" />
                        <span className="text-gray-900">{elder.phone}</span>
                      </div>
                    </td>
                    <td className="px-6 py-4">
                      <span
                        className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium ${getStatusColor(
                          elder.status
                        )}`}
                      >
                        {getStatusText(elder.status)}
                      </span>
                    </td>
                    <td className="px-6 py-4">
                      <div className="flex items-center gap-2">
                        <button
                          onClick={() => handleEdit(elder)}
                          className="p-2 text-blue-600 hover:bg-blue-50 rounded-lg transition-colors"
                          title="编辑"
                        >
                          <Edit className="w-4 h-4" />
                        </button>
                        <button
                          onClick={() => handleDelete(elder.id)}
                          className="p-2 text-red-600 hover:bg-red-50 rounded-lg transition-colors"
                          title="删除"
                        >
                          <Trash2 className="w-4 h-4" />
                        </button>
                      </div>
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>

        {/* 分页 */}
        {totalPages > 1 && (
          <div className="flex items-center justify-between px-6 py-4 border-t border-gray-200">
            <p className="text-sm text-gray-600">
              共 {filteredElders.length} 条记录，第 {currentPage}/{totalPages} 页
            </p>
            <div className="flex items-center gap-2">
              <button
                onClick={() => setCurrentPage((p) => Math.max(1, p - 1))}
                disabled={currentPage === 1}
                className="p-2 border border-gray-300 rounded-lg hover:bg-gray-50 disabled:opacity-50 disabled:cursor-not-allowed"
              >
                <ChevronLeft className="w-4 h-4" />
              </button>
              {Array.from({ length: totalPages }, (_, i) => i + 1).map((page) => (
                <button
                  key={page}
                  onClick={() => setCurrentPage(page)}
                  className={`px-4 py-2 rounded-lg ${
                    currentPage === page
                      ? 'bg-blue-600 text-white'
                      : 'border border-gray-300 hover:bg-gray-50'
                  }`}
                >
                  {page}
                </button>
              ))}
              <button
                onClick={() => setCurrentPage((p) => Math.min(totalPages, p + 1))}
                disabled={currentPage === totalPages}
                className="p-2 border border-gray-300 rounded-lg hover:bg-gray-50 disabled:opacity-50 disabled:cursor-not-allowed"
              >
                <ChevronRight className="w-4 h-4" />
              </button>
            </div>
          </div>
        )}
      </div>

      {/* 编辑/新增弹窗 */}
      <ElderModal isOpen={isModalOpen} onClose={handleCloseModal} elder={editingElder} />
    </div>
  );
}
