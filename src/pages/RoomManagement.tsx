import { useState } from 'react';
import { useAppStore } from '@/store';

const statusLabels: Record<string, string> = {
  available: '空闲',
  occupied: '占用',
  maintenance: '维护中',
};

const statusColors: Record<string, string> = {
  available: 'bg-green-500',
  occupied: 'bg-red-500',
  maintenance: 'bg-yellow-500',
};

const roomTypeLabels: Record<string, string> = {
  single: '单人间',
  double: '双人间',
  triple: '三人间',
};

export default function RoomManagement() {
  const { rooms, elders, updateRoom } = useAppStore();
  const [selectedFloor, setSelectedFloor] = useState<number | 'all'>('all');
  const [selectedRoom, setSelectedRoom] = useState<string | null>(null);

  const floors = [1, 2, 3];

  const filteredRooms = rooms.filter(
    (room) => selectedFloor === 'all' || room.floor === selectedFloor
  );

  const getElderByBedId = (bedId: string) => {
    return elders.find((e) => e.bedId === bedId);
  };

  const floorStats = floors.map((floor) => {
    const floorRooms = rooms.filter((r) => r.floor === floor);
    const occupied = floorRooms.filter((r) => r.status === 'occupied').length;
    const available = floorRooms.filter((r) => r.status === 'available').length;
    const maintenance = floorRooms.filter((r) => r.status === 'maintenance').length;
    const totalBeds = floorRooms.reduce((acc, r) => acc + r.beds.length, 0);
    const occupiedBeds = floorRooms.reduce(
      (acc, r) => acc + r.beds.filter((b) => b.status === 'occupied').length,
      0
    );
    return { floor, occupied, available, maintenance, totalBeds, occupiedBeds };
  });

  const selectedRoomData = selectedRoom ? rooms.find((r) => r.id === selectedRoom) : null;

  const handleRoomStatusChange = (roomId: string, newStatus: 'available' | 'occupied' | 'maintenance') => {
    updateRoom(roomId, { status: newStatus });
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
        <h1 className="text-elder-2xl font-bold text-gray-800">房间与床位管理</h1>
        <div className="flex gap-2">
          <button
            onClick={() => setSelectedFloor('all')}
            className={`px-4 py-2 rounded-lg text-elder-base font-medium transition-all ${
              selectedFloor === 'all'
                ? 'bg-primary-600 text-white'
                : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
            }`}
          >
            全部楼层
          </button>
          {floors.map((floor) => (
            <button
              key={floor}
              onClick={() => setSelectedFloor(floor)}
              className={`px-4 py-2 rounded-lg text-elder-base font-medium transition-all ${
                selectedFloor === floor
                  ? 'bg-primary-600 text-white'
                  : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
              }`}
            >
              {floor}楼
            </button>
          ))}
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        {floorStats.map((stat) => (
          <div key={stat.floor} className="elder-card">
            <h3 className="text-elder-xl font-bold text-gray-800 mb-4">{stat.floor}楼统计</h3>
            <div className="grid grid-cols-3 gap-4">
              <div className="text-center">
                <div className="w-12 h-12 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-2">
                  <span className="text-green-700 text-xl font-bold">{stat.available}</span>
                </div>
                <p className="text-elder-base text-gray-500">空闲</p>
              </div>
              <div className="text-center">
                <div className="w-12 h-12 bg-red-100 rounded-full flex items-center justify-center mx-auto mb-2">
                  <span className="text-red-700 text-xl font-bold">{stat.occupied}</span>
                </div>
                <p className="text-elder-base text-gray-500">占用</p>
              </div>
              <div className="text-center">
                <div className="w-12 h-12 bg-yellow-100 rounded-full flex items-center justify-center mx-auto mb-2">
                  <span className="text-yellow-700 text-xl font-bold">{stat.maintenance}</span>
                </div>
                <p className="text-elder-base text-gray-500">维护</p>
              </div>
            </div>
            <div className="mt-4 pt-4 border-t border-gray-200">
              <div className="flex justify-between text-elder-base">
                <span className="text-gray-500">床位使用率</span>
                <span className="font-bold text-gray-800">
                  {stat.totalBeds > 0 ? Math.round((stat.occupiedBeds / stat.totalBeds) * 100) : 0}%
                </span>
              </div>
            </div>
          </div>
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2">
          <div className="elder-card">
            <h2 className="text-elder-xl font-bold text-gray-800 mb-4">楼层分布图</h2>
            <div className="space-y-6">
              {(selectedFloor === 'all' ? floors : [selectedFloor]).map((floor) => (
                <div key={floor}>
                  <h3 className="text-elder-lg font-bold text-gray-700 mb-3">{floor}楼</h3>
                  <div className="grid grid-cols-5 md:grid-cols-10 gap-2">
                    {rooms
                      .filter((r) => r.floor === floor)
                      .map((room) => (
                        <button
                          key={room.id}
                          onClick={() => setSelectedRoom(room.id)}
                          className={`aspect-square rounded-lg flex flex-col items-center justify-center p-1 transition-all ${
                            selectedRoom === room.id
                              ? 'ring-4 ring-primary-500'
                              : ''
                          } ${
                            room.status === 'available'
                              ? 'bg-green-100 hover:bg-green-200'
                              : room.status === 'occupied'
                              ? 'bg-red-100 hover:bg-red-200'
                              : 'bg-yellow-100 hover:bg-yellow-200'
                          }`}
                        >
                          <span className="text-base font-bold text-gray-800">{room.roomNumber}</span>
                          <div className="flex gap-0.5 mt-1">
                            {room.beds.map((bed) => (
                              <div
                                key={bed.id}
                                className={`w-2 h-2 rounded-full ${
                                  bed.status === 'occupied' ? 'bg-red-500' : 'bg-green-500'
                                }`}
                              />
                            ))}
                          </div>
                        </button>
                      ))}
                  </div>
                </div>
              ))}
            </div>

            <div className="mt-6 pt-4 border-t border-gray-200">
              <div className="flex items-center gap-6">
                <div className="flex items-center gap-2">
                  <div className="w-4 h-4 rounded bg-green-500" />
                  <span className="text-elder-base text-gray-600">空闲</span>
                </div>
                <div className="flex items-center gap-2">
                  <div className="w-4 h-4 rounded bg-red-500" />
                  <span className="text-elder-base text-gray-600">占用</span>
                </div>
                <div className="flex items-center gap-2">
                  <div className="w-4 h-4 rounded bg-yellow-500" />
                  <span className="text-elder-base text-gray-600">维护中</span>
                </div>
              </div>
            </div>
          </div>
        </div>

        <div>
          {selectedRoomData ? (
            <div className="elder-card">
              <h2 className="text-elder-xl font-bold text-gray-800 mb-4">
                {selectedRoomData.roomNumber}号房
              </h2>
              
              <div className="space-y-4">
                <div className="flex justify-between text-elder-base">
                  <span className="text-gray-500">房型</span>
                  <span className="font-medium text-gray-800">
                    {roomTypeLabels[selectedRoomData.type]}
                  </span>
                </div>
                <div className="flex justify-between text-elder-base">
                  <span className="text-gray-500">楼层</span>
                  <span className="font-medium text-gray-800">{selectedRoomData.floor}楼</span>
                </div>
                <div className="flex justify-between text-elder-base">
                  <span className="text-gray-500">月费</span>
                  <span className="font-medium text-gray-800">¥{selectedRoomData.monthlyFee}</span>
                </div>
                <div className="flex justify-between text-elder-base">
                  <span className="text-gray-500">状态</span>
                  <span className={`elder-badge ${
                    selectedRoomData.status === 'available'
                      ? 'elder-badge-success'
                      : selectedRoomData.status === 'occupied'
                      ? 'elder-badge-danger'
                      : 'elder-badge-warning'
                  }`}>
                    {statusLabels[selectedRoomData.status]}
                  </span>
                </div>

                <div>
                  <p className="text-elder-base text-gray-500 mb-2">设施</p>
                  <div className="flex flex-wrap gap-2">
                    {selectedRoomData.facilities.map((facility, index) => (
                      <span key={index} className="elder-badge elder-badge-info">
                        {facility}
                      </span>
                    ))}
                  </div>
                </div>

                <div className="pt-4 border-t border-gray-200">
                  <p className="text-elder-base text-gray-500 mb-3">床位情况</p>
                  <div className="space-y-3">
                    {selectedRoomData.beds.map((bed) => {
                      const elder = getElderByBedId(bed.id);
                      return (
                        <div
                          key={bed.id}
                          className={`p-3 rounded-lg ${
                            bed.status === 'occupied'
                              ? 'bg-red-50 border border-red-200'
                              : 'bg-green-50 border border-green-200'
                          }`}
                        >
                          <div className="flex justify-between items-center">
                            <div>
                              <p className="text-elder-base font-medium text-gray-800">
                                床位 {bed.number}
                              </p>
                              {elder && (
                                <p className="text-elder-base text-gray-600">
                                  住户: {elder.name}
                                </p>
                              )}
                            </div>
                            <span
                              className={`w-3 h-3 rounded-full ${
                                bed.status === 'occupied' ? 'bg-red-500' : 'bg-green-500'
                              }`}
                            />
                          </div>
                        </div>
                      );
                    })}
                  </div>
                </div>

                <div className="pt-4 border-t border-gray-200">
                  <p className="text-elder-base text-gray-500 mb-3">修改房间状态</p>
                  <div className="flex gap-2">
                    {['available', 'occupied', 'maintenance'].map((status) => (
                      <button
                        key={status}
                        onClick={() => handleRoomStatusChange(selectedRoomData.id, status as 'available' | 'occupied' | 'maintenance')}
                        className={`flex-1 py-2 rounded-lg text-base font-medium transition-all ${
                          selectedRoomData.status === status
                            ? `${statusColors[status]} text-white`
                            : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                        }`}
                      >
                        {statusLabels[status]}
                      </button>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          ) : (
            <div className="elder-card text-center py-12">
              <p className="text-elder-lg text-gray-500">请选择一个房间查看详情</p>
            </div>
          )}
        </div>
      </div>

      <div className="elder-card">
        <h2 className="text-elder-xl font-bold text-gray-800 mb-4">房间列表</h2>
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead>
              <tr className="border-b-2 border-gray-200">
                <th className="text-left py-3 px-4 text-elder-base font-bold text-gray-700">房间号</th>
                <th className="text-left py-3 px-4 text-elder-base font-bold text-gray-700">楼层</th>
                <th className="text-left py-3 px-4 text-elder-base font-bold text-gray-700">房型</th>
                <th className="text-left py-3 px-4 text-elder-base font-bold text-gray-700">床位</th>
                <th className="text-left py-3 px-4 text-elder-base font-bold text-gray-700">状态</th>
                <th className="text-left py-3 px-4 text-elder-base font-bold text-gray-700">月费</th>
                <th className="text-left py-3 px-4 text-elder-base font-bold text-gray-700">操作</th>
              </tr>
            </thead>
            <tbody>
              {filteredRooms.map((room) => (
                <tr key={room.id} className="border-b border-gray-100 hover:bg-gray-50">
                  <td className="py-4 px-4 text-elder-base font-medium text-gray-800">
                    {room.roomNumber}
                  </td>
                  <td className="py-4 px-4 text-elder-base text-gray-600">{room.floor}楼</td>
                  <td className="py-4 px-4 text-elder-base text-gray-600">
                    {roomTypeLabels[room.type]}
                  </td>
                  <td className="py-4 px-4">
                    <div className="flex gap-1">
                      {room.beds.map((bed) => (
                        <div
                          key={bed.id}
                          className={`w-6 h-6 rounded flex items-center justify-center text-xs font-bold ${
                            bed.status === 'occupied'
                              ? 'bg-red-100 text-red-700'
                              : 'bg-green-100 text-green-700'
                          }`}
                        >
                          {bed.number.split('-')[1]}
                        </div>
                      ))}
                    </div>
                  </td>
                  <td className="py-4 px-4">
                    <span
                      className={`elder-badge ${
                        room.status === 'available'
                          ? 'elder-badge-success'
                          : room.status === 'occupied'
                          ? 'elder-badge-danger'
                          : 'elder-badge-warning'
                      }`}
                    >
                      {statusLabels[room.status]}
                    </span>
                  </td>
                  <td className="py-4 px-4 text-elder-base text-gray-600">
                    ¥{room.monthlyFee}
                  </td>
                  <td className="py-4 px-4">
                    <button
                      onClick={() => setSelectedRoom(room.id)}
                      className="px-4 py-2 bg-primary-100 text-primary-700 rounded-lg text-elder-base font-medium hover:bg-primary-200 transition-all"
                    >
                      查看详情
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
