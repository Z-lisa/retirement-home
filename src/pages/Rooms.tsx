import { useState, useMemo } from 'react';
import {
  Building,
  Bed,
  Users,
  Wrench,
  CheckCircle,
  AlertCircle,
  Filter,
  ChevronDown,
  ChevronUp,
  User,
  MapPin,
  DollarSign,
  Wind,
  Tv,
  Bath,
  Phone,
} from 'lucide-react';
import { useAppStore } from '@/store';
import type { Room, Bed as BedType } from '@/types';

const RoomCard = ({
  room,
  onBedClick,
}: {
  room: Room;
  onBedClick: (bed: BedType) => void;
}) => {
  const getStatusColor = (status: Room['status']) => {
    const map: Record<Room['status'], string> = {
      available: 'border-green-200 bg-green-50/30',
      occupied: 'border-blue-200 bg-blue-50/30',
      maintenance: 'border-orange-200 bg-orange-50/30',
      reserved: 'border-purple-200 bg-purple-50/30',
    };
    return map[status];
  };

  const getStatusText = (status: Room['status']) => {
    const map: Record<Room['status'], string> = {
      available: '空闲',
      occupied: '已入住',
      maintenance: '维护中',
      reserved: '已预订',
    };
    return map[status];
  };

  const getBedStatusColor = (status: BedType['status']) => {
    const map: Record<BedType['status'], string> = {
      available: 'bg-green-100 text-green-700 border-green-200',
      occupied: 'bg-blue-100 text-blue-700 border-blue-200',
      maintenance: 'bg-orange-100 text-orange-700 border-orange-200',
    };
    return map[status];
  };

  return (
    <div className={`bg-white rounded-xl shadow-sm border-2 p-5 ${getStatusColor(room.status)}`}>
      <div className="flex items-start justify-between mb-4">
        <div>
          <div className="flex items-center gap-2">
            <Building className="w-5 h-5 text-gray-600" />
            <h3 className="text-xl font-bold text-gray-900">{room.roomNumber}</h3>
          </div>
          <p className="text-sm text-gray-500 mt-1">
            {room.floor}楼 · {getRoomTypeText(room.roomType)}
          </p>
        </div>
        <span
          className={`px-3 py-1 rounded-full text-sm font-medium ${
            room.status === 'available'
              ? 'bg-green-100 text-green-700'
              : room.status === 'occupied'
              ? 'bg-blue-100 text-blue-700'
              : room.status === 'maintenance'
              ? 'bg-orange-100 text-orange-700'
              : 'bg-purple-100 text-purple-700'
          }`}
        >
          {getStatusText(room.status)}
        </span>
      </div>

      {/* 设施 */}
      <div className="flex flex-wrap gap-2 mb-4">
        {room.facilities.includes('空调') && (
          <span className="inline-flex items-center gap-1 px-2 py-1 bg-gray-100 text-gray-600 rounded text-xs">
            <Wind className="w-3 h-3" />
            空调
          </span>
        )}
        {room.facilities.includes('电视') && (
          <span className="inline-flex items-center gap-1 px-2 py-1 bg-gray-100 text-gray-600 rounded text-xs">
            <Tv className="w-3 h-3" />
            电视
          </span>
        )}
        {room.facilities.includes('独立卫生间') && (
          <span className="inline-flex items-center gap-1 px-2 py-1 bg-gray-100 text-gray-600 rounded text-xs">
            <Bath className="w-3 h-3" />
            独卫
          </span>
        )}
        {room.facilities.includes('紧急呼叫按钮') && (
          <span className="inline-flex items-center gap-1 px-2 py-1 bg-gray-100 text-gray-600 rounded text-xs">
            <Phone className="w-3 h-3" />
            呼叫器
          </span>
        )}
      </div>

      {/* 床位 */}
      <div className="space-y-2">
        <p className="text-sm font-medium text-gray-700">床位状态</p>
        <div className="grid grid-cols-2 gap-2">
          {room.beds.map((bed) => (
            <button
              key={bed.id}
              onClick={() => onBedClick(bed)}
              className={`p-3 rounded-lg border text-left transition-all hover:shadow-md ${getBedStatusColor(
                bed.status
              )}`}
            >
              <div className="flex items-center gap-2">
                <Bed className="w-4 h-4" />
                <span className="font-medium">{bed.bedNumber.split('-')[1]}号床</span>
              </div>
              {bed.elderName && (
                <div className="flex items-center gap-1 mt-1 text-sm">
                  <User className="w-3 h-3" />
                  <span className="truncate">{bed.elderName}</span>
                </div>
              )}
            </button>
          ))}
        </div>
      </div>

      {/* 价格 */}
      <div className="flex items-center gap-2 mt-4 pt-4 border-t border-gray-200">
        <DollarSign className="w-4 h-4 text-gray-400" />
        <span className="text-lg font-bold text-gray-900">¥{room.dailyRate}</span>
        <span className="text-sm text-gray-500">/天</span>
      </div>
    </div>
  );
};

const getRoomTypeText = (type: Room['roomType']) => {
  const map: Record<Room['roomType'], string> = {
    single: '单人间',
    double: '双人间',
    triple: '三人间',
    quad: '四人间',
  };
  return map[type];
};

const BedDetailModal = ({
  bed,
  isOpen,
  onClose,
}: {
  bed: BedType | null;
  isOpen: boolean;
  onClose: () => void;
}) => {
  const { elders, rooms, assignBed, updateBed } = useAppStore();
  const [selectedElderId, setSelectedElderId] = useState('');

  if (!isOpen || !bed) return null;

  const room = rooms.find((r) => r.id === bed.roomId);
  const currentElder = elders.find((e) => e.id === bed.elderId);
  const availableElders = elders.filter(
    (e) => e.status === 'active' && (!e.bedId || e.bedId === bed.elderId)
  );

  const handleAssign = () => {
    if (selectedElderId) {
      assignBed(bed.id, selectedElderId);
    } else {
      assignBed(bed.id, null);
    }
    onClose();
  };

  const handleStatusChange = (status: BedType['status']) => {
    // 如果状态改为已入住，但没有选择长者，不允许修改
    if (status === 'occupied' && !bed.elderId && !selectedElderId) {
      alert('请先选择长者后再将床位状态设为已入住');
      return;
    }
    
    // 如果状态改为已入住且选择了长者，先分配长者
    if (status === 'occupied' && selectedElderId) {
      assignBed(bed.id, selectedElderId);
    } else {
      updateBed(bed.id, { status });
    }
    onClose();
  };

  return (
    <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
      <div className="bg-white rounded-2xl w-full max-w-md">
        <div className="p-6 border-b border-gray-200">
          <h2 className="text-2xl font-bold text-gray-900">床位详情</h2>
          <p className="text-gray-500 mt-1">
            {room?.roomNumber}房间 · {bed.bedNumber.split('-')[1]}号床
          </p>
        </div>

        <div className="p-6 space-y-6">
          {/* 当前状态 */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              当前状态
            </label>
            <div className="flex gap-2">
              {(['available', 'occupied', 'maintenance'] as BedType['status'][]).map(
                (status) => (
                  <button
                    key={status}
                    onClick={() => handleStatusChange(status)}
                    className={`flex-1 py-2 px-3 rounded-lg border text-sm font-medium transition-colors ${
                      bed.status === status
                        ? status === 'available'
                          ? 'bg-green-100 text-green-700 border-green-300'
                          : status === 'occupied'
                          ? 'bg-blue-100 text-blue-700 border-blue-300'
                          : 'bg-orange-100 text-orange-700 border-orange-300'
                        : 'border-gray-200 hover:bg-gray-50'
                    }`}
                  >
                    {status === 'available' ? '空闲' : status === 'occupied' ? '入住' : '维护'}
                  </button>
                )
              )}
            </div>
          </div>

          {/* 入住长者 */}
          {bed.status === 'occupied' && (
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                入住长者
              </label>
              {currentElder ? (
                <div className="p-4 bg-blue-50 rounded-lg border border-blue-200">
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 rounded-full bg-blue-100 flex items-center justify-center">
                      <User className="w-5 h-5 text-blue-600" />
                    </div>
                    <div>
                      <p className="font-medium text-gray-900">{currentElder.name}</p>
                      <p className="text-sm text-gray-500">
                        {currentElder.age}岁 · {currentElder.gender === 'male' ? '男' : '女'}
                      </p>
                    </div>
                  </div>
                </div>
              ) : (
                <div>
                  <select
                    value={selectedElderId}
                    onChange={(e) => setSelectedElderId(e.target.value)}
                    className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                  >
                    <option value="">选择长者</option>
                    {availableElders.map((elder) => (
                      <option key={elder.id} value={elder.id}>
                        {elder.name} ({elder.age}岁)
                      </option>
                    ))}
                  </select>
                </div>
              )}
            </div>
          )}

          {/* 更换长者 */}
          {bed.status === 'occupied' && currentElder && (
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                更换长者
              </label>
              <select
                value={selectedElderId}
                onChange={(e) => setSelectedElderId(e.target.value)}
                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
              >
                <option value="">-- 选择新长者 --</option>
                {availableElders
                  .filter((e) => e.id !== currentElder.id)
                  .map((elder) => (
                    <option key={elder.id} value={elder.id}>
                      {elder.name} ({elder.age}岁)
                    </option>
                  ))}
              </select>
            </div>
          )}
        </div>

        <div className="flex items-center justify-end gap-3 p-6 border-t border-gray-200">
          <button
            onClick={onClose}
            className="px-6 py-2 border border-gray-300 text-gray-700 rounded-lg hover:bg-gray-50 transition-colors"
          >
            关闭
          </button>
          {(selectedElderId || (bed.status === 'occupied' && !currentElder)) && (
            <button
              onClick={handleAssign}
              className="px-6 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors"
            >
              确认分配
            </button>
          )}
        </div>
      </div>
    </div>
  );
};

export default function Rooms() {
  const { rooms, beds } = useAppStore();
  const [selectedFloor, setSelectedFloor] = useState<number | 'all'>('all');
  const [statusFilter, setStatusFilter] = useState<Room['status'] | 'all'>('all');
  const [typeFilter, setTypeFilter] = useState<Room['roomType'] | 'all'>('all');
  const [selectedBed, setSelectedBed] = useState<BedType | null>(null);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [viewMode, setViewMode] = useState<'grid' | 'floor'>('floor');

  // 获取所有楼层
  const floors = useMemo(() => {
    const uniqueFloors = [...new Set(rooms.map((r) => r.floor))];
    return uniqueFloors.sort((a, b) => a - b);
  }, [rooms]);

  // 过滤房间
  const filteredRooms = useMemo(() => {
    return rooms.filter((room) => {
      const matchFloor = selectedFloor === 'all' || room.floor === selectedFloor;
      const matchStatus = statusFilter === 'all' || room.status === statusFilter;
      const matchType = typeFilter === 'all' || room.roomType === typeFilter;
      return matchFloor && matchStatus && matchType;
    });
  }, [rooms, selectedFloor, statusFilter, typeFilter]);

  // 统计数据
  const stats = useMemo(() => {
    const totalRooms = rooms.length;
    const totalBeds = beds.length;
    const occupiedBeds = beds.filter((b) => b.status === 'occupied').length;
    const availableBeds = beds.filter((b) => b.status === 'available').length;
    const maintenanceBeds = beds.filter((b) => b.status === 'maintenance').length;
    const occupancyRate = totalBeds > 0 ? Math.round((occupiedBeds / totalBeds) * 100) : 0;

    return {
      totalRooms,
      totalBeds,
      occupiedBeds,
      availableBeds,
      maintenanceBeds,
      occupancyRate,
    };
  }, [rooms, beds]);

  const handleBedClick = (bed: BedType) => {
    setSelectedBed(bed);
    setIsModalOpen(true);
  };

  const getFloorRooms = (floor: number) => {
    return filteredRooms.filter((r) => r.floor === floor);
  };

  return (
    <div className="p-6 space-y-6">
      {/* 页面标题 */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold text-gray-900">房间与床位管理</h1>
          <p className="text-gray-600 mt-2 text-lg">查看和管理房间床位状态，分配长者入住</p>
        </div>
      </div>

      {/* 统计卡片 */}
      <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4">
        <div className="bg-white p-4 rounded-xl shadow-sm border border-gray-200">
          <p className="text-gray-600 text-sm">总房间</p>
          <p className="text-3xl font-bold text-gray-900 mt-1">{stats.totalRooms}</p>
        </div>
        <div className="bg-white p-4 rounded-xl shadow-sm border border-gray-200">
          <p className="text-gray-600 text-sm">总床位</p>
          <p className="text-3xl font-bold text-gray-900 mt-1">{stats.totalBeds}</p>
        </div>
        <div className="bg-white p-4 rounded-xl shadow-sm border border-gray-200">
          <p className="text-gray-600 text-sm">已入住</p>
          <p className="text-3xl font-bold text-blue-600 mt-1">{stats.occupiedBeds}</p>
        </div>
        <div className="bg-white p-4 rounded-xl shadow-sm border border-gray-200">
          <p className="text-gray-600 text-sm">空闲床位</p>
          <p className="text-3xl font-bold text-green-600 mt-1">{stats.availableBeds}</p>
        </div>
        <div className="bg-white p-4 rounded-xl shadow-sm border border-gray-200">
          <p className="text-gray-600 text-sm">维护中</p>
          <p className="text-3xl font-bold text-orange-600 mt-1">{stats.maintenanceBeds}</p>
        </div>
        <div className="bg-white p-4 rounded-xl shadow-sm border border-gray-200">
          <p className="text-gray-600 text-sm">入住率</p>
          <p className="text-3xl font-bold text-purple-600 mt-1">{stats.occupancyRate}%</p>
        </div>
      </div>

      {/* 过滤栏 */}
      <div className="bg-white p-4 rounded-xl shadow-sm border border-gray-200">
        <div className="flex flex-wrap gap-4">
          <select
            value={selectedFloor}
            onChange={(e) =>
              setSelectedFloor(e.target.value === 'all' ? 'all' : parseInt(e.target.value))
            }
            className="px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
          >
            <option value="all">所有楼层</option>
            {floors.map((floor) => (
              <option key={floor} value={floor}>
                {floor}楼
              </option>
            ))}
          </select>

          <select
            value={statusFilter}
            onChange={(e) => setStatusFilter(e.target.value as Room['status'] | 'all')}
            className="px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
          >
            <option value="all">所有状态</option>
            <option value="available">空闲</option>
            <option value="occupied">已入住</option>
            <option value="maintenance">维护中</option>
            <option value="reserved">已预订</option>
          </select>

          <select
            value={typeFilter}
            onChange={(e) => setTypeFilter(e.target.value as Room['roomType'] | 'all')}
            className="px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
          >
            <option value="all">所有房型</option>
            <option value="single">单人间</option>
            <option value="double">双人间</option>
            <option value="triple">三人间</option>
            <option value="quad">四人间</option>
          </select>

          <div className="flex items-center gap-2 ml-auto">
            <button
              onClick={() => setViewMode('floor')}
              className={`px-4 py-2 rounded-lg ${
                viewMode === 'floor'
                  ? 'bg-blue-600 text-white'
                  : 'border border-gray-300 hover:bg-gray-50'
              }`}
            >
              楼层视图
            </button>
            <button
              onClick={() => setViewMode('grid')}
              className={`px-4 py-2 rounded-lg ${
                viewMode === 'grid'
                  ? 'bg-blue-600 text-white'
                  : 'border border-gray-300 hover:bg-gray-50'
              }`}
            >
              网格视图
            </button>
          </div>
        </div>
      </div>

      {/* 房间列表 */}
      {filteredRooms.length === 0 ? (
        <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-12 text-center">
          <Building className="w-16 h-16 mx-auto mb-4 text-gray-300" />
          <p className="text-xl text-gray-500">暂无符合条件的房间</p>
        </div>
      ) : viewMode === 'floor' ? (
        <div className="space-y-8">
          {floors.map((floor) => {
            const floorRooms = getFloorRooms(floor);
            if (floorRooms.length === 0) return null;

            return (
              <div key={floor}>
                <h2 className="text-xl font-bold text-gray-900 mb-4 flex items-center gap-2">
                  <MapPin className="w-5 h-5 text-blue-600" />
                  {floor}楼
                  <span className="text-sm font-normal text-gray-500">
                    ({floorRooms.length}间房间)
                  </span>
                </h2>
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
                  {floorRooms.map((room) => (
                    <RoomCard key={room.id} room={room} onBedClick={handleBedClick} />
                  ))}
                </div>
              </div>
            );
          })}
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
          {filteredRooms.map((room) => (
            <RoomCard key={room.id} room={room} onBedClick={handleBedClick} />
          ))}
        </div>
      )}

      {/* 床位详情弹窗 */}
      <BedDetailModal
        bed={selectedBed}
        isOpen={isModalOpen}
        onClose={() => {
          setIsModalOpen(false);
          setSelectedBed(null);
        }}
      />
    </div>
  );
}
