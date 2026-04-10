import { useState } from 'react';
import { useAppStore } from '../store';
import { Room } from '../types';

const Rooms = () => {
  const { rooms, updateRoomStatus, elders } = useAppStore();
  const [selectedFloor, setSelectedFloor] = useState<number | 'all'>('all');

  const floors = [1, 2, 3];
  const filteredRooms = selectedFloor === 'all'
    ? rooms
    : rooms.filter((r) => r.floor === selectedFloor);

  const getStatusStyle = (status: Room['status']) => {
    switch (status) {
      case 'available':
        return 'bg-success-50 border-success-200 text-success-700';
      case 'occupied':
        return 'bg-primary-50 border-primary-200 text-primary-700';
      case 'maintenance':
        return 'bg-warning-50 border-warning-200 text-warning-700';
    }
  };

  const getStatusLabel = (status: Room['status']) => {
    switch (status) {
      case 'available':
        return '空闲';
      case 'occupied':
        return '已入住';
      case 'maintenance':
        return '维护中';
    }
  };

  const getBedStyle = (occupied: boolean) => {
    return occupied
      ? 'bg-primary-500 text-white'
      : 'bg-gray-100 text-gray-400 border-2 border-dashed border-gray-300';
  };

  const getElderName = (elderId?: string) => {
    if (!elderId) return null;
    return elders.find((e) => e.id === elderId)?.name;
  };

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold text-gray-800 mb-2">房间与床位管理</h1>
        <p className="text-lg text-gray-500">楼层分布与床位状态可视化</p>
      </div>

      <div className="bg-white rounded-2xl shadow-sm p-6 border border-gray-100">
        <div className="flex flex-wrap gap-4 items-center">
          <span className="text-lg font-semibold text-gray-700">选择楼层：</span>
          <button
            onClick={() => setSelectedFloor('all')}
            className={`px-6 py-3 rounded-xl text-lg font-semibold transition-colors ${
              selectedFloor === 'all'
                ? 'bg-primary-600 text-white'
                : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
            }`}
          >
            全部楼层
          </button>
          {floors.map((floor) => (
            <button
              key={floor}
              onClick={() => setSelectedFloor(floor)}
              className={`px-6 py-3 rounded-xl text-lg font-semibold transition-colors ${
                selectedFloor === floor
                  ? 'bg-primary-600 text-white'
                  : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
              }`}
            >
              {floor}楼
            </button>
          ))}
        </div>
      </div>

      <div className="bg-white rounded-2xl shadow-sm p-6 border border-gray-100">
        <h2 className="text-xl font-bold text-gray-800 mb-6">图例说明</h2>
        <div className="flex flex-wrap gap-8">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 bg-success-50 rounded-lg border-2 border-success-200"></div>
            <span className="text-lg text-gray-700">空闲房间</span>
          </div>
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 bg-primary-50 rounded-lg border-2 border-primary-200"></div>
            <span className="text-lg text-gray-700">已入住房间</span>
          </div>
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 bg-warning-50 rounded-lg border-2 border-warning-200"></div>
            <span className="text-lg text-gray-700">维护中房间</span>
          </div>
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 bg-primary-500 rounded-lg"></div>
            <span className="text-lg text-gray-700">已占床位</span>
          </div>
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 bg-gray-100 rounded-lg border-2 border-dashed border-gray-300"></div>
            <span className="text-lg text-gray-700">空床位</span>
          </div>
        </div>
      </div>

      {floors.map((floor) => {
        if (selectedFloor !== 'all' && selectedFloor !== floor) return null;
        const floorRooms = filteredRooms.filter((r) => r.floor === floor);
        
        return (
          <div key={floor} className="bg-white rounded-2xl shadow-sm border border-gray-100 overflow-hidden">
            <div className="p-6 bg-gray-50 border-b border-gray-100">
              <h2 className="text-2xl font-bold text-gray-800">🏢 {floor}楼</h2>
              <p className="text-gray-500 mt-1">共 {floorRooms.length} 间房</p>
            </div>
            <div className="p-6 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {floorRooms.map((room) => (
                <div
                  key={room.id}
                  className={`rounded-2xl border-2 p-6 ${getStatusStyle(room.status)}`}
                >
                  <div className="flex items-center justify-between mb-4">
                    <div>
                      <h3 className="text-2xl font-bold">房间 {room.roomNumber}</h3>
                      <p className="text-lg opacity-75">
                        {room.type === 'single' ? '单人间' : room.type === 'double' ? '双人间' : '三人间'}
                      </p>
                    </div>
                    <span className="px-4 py-2 rounded-xl bg-white/60 font-semibold">
                      {getStatusLabel(room.status)}
                    </span>
                  </div>

                  <div className="bg-white/60 rounded-xl p-4 mb-4">
                    <p className="font-semibold mb-3">床位状态：</p>
                    <div className="flex gap-3">
                      {room.beds.map((bed) => (
                        <div key={bed.id} className="relative">
                          <div
                            className={`w-14 h-16 rounded-lg flex items-center justify-center text-xl font-bold ${getBedStyle(bed.occupied)}`}
                          >
                            {bed.number}
                          </div>
                          {bed.occupied && getElderName(bed.elderId) && (
                            <div className="absolute -bottom-1 left-1/2 -translate-x-1/2 translate-y-full bg-gray-800 text-white text-xs px-2 py-1 rounded whitespace-nowrap z-10">
                              {getElderName(bed.elderId)}
                            </div>
                          )}
                        </div>
                      ))}
                    </div>
                  </div>

                  <div className="flex gap-3">
                    <select
                      value={room.status}
                      onChange={(e) => updateRoomStatus(room.id, e.target.value as Room['status'])}
                      className="flex-1 px-4 py-2 rounded-lg border-0 bg-white/80 focus:outline-none focus:ring-2 focus:ring-primary-500"
                    >
                      <option value="available">设为空闲</option>
                      <option value="occupied">设为已入住</option>
                      <option value="maintenance">设为维护中</option>
                    </select>
                  </div>
                </div>
              ))}
            </div>
          </div>
        );
      })}

      <div className="bg-white rounded-2xl shadow-sm p-6 border border-gray-100">
        <h2 className="text-xl font-bold text-gray-800 mb-6">📊 床位统计</h2>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
          <div className="text-center p-6 bg-gray-50 rounded-xl">
            <p className="text-4xl font-bold text-gray-800">
              {rooms.reduce((sum, r) => sum + r.beds.length, 0)}
            </p>
            <p className="text-lg text-gray-500 mt-2">总床位数</p>
          </div>
          <div className="text-center p-6 bg-primary-50 rounded-xl">
            <p className="text-4xl font-bold text-primary-600">
              {rooms.reduce((sum, r) => sum + r.beds.filter((b) => b.occupied).length, 0)}
            </p>
            <p className="text-lg text-gray-500 mt-2">已用床位</p>
          </div>
          <div className="text-center p-6 bg-success-50 rounded-xl">
            <p className="text-4xl font-bold text-success-600">
              {rooms.reduce((sum, r) => sum + r.beds.filter((b) => !b.occupied).length, 0)}
            </p>
            <p className="text-lg text-gray-500 mt-2">空闲床位</p>
          </div>
          <div className="text-center p-6 bg-warning-50 rounded-xl">
            <p className="text-4xl font-bold text-warning-600">
              {Math.round(
                (rooms.reduce((sum, r) => sum + r.beds.filter((b) => b.occupied).length, 0) /
                  rooms.reduce((sum, r) => sum + r.beds.length, 0)) *
                  100
              )}%
            </p>
            <p className="text-lg text-gray-500 mt-2">入住率</p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Rooms;
