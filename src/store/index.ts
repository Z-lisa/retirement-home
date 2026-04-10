import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import { Elder, Room, CareTask, DeviceAlert } from '../types';
import { generateMockElders, generateMockRooms, generateMockCareTasks, generateMockDeviceAlerts } from './mockData';

interface AppState {
  elders: Elder[];
  rooms: Room[];
  careTasks: CareTask[];
  deviceAlerts: DeviceAlert[];
  isInitialized: boolean;
  initializeData: () => void;
  addElder: (elder: Omit<Elder, 'id'>) => void;
  updateElder: (id: string, elder: Partial<Elder>) => void;
  deleteElder: (id: string) => void;
  updateCareTask: (id: string, status: 'completed', completedBy: string) => void;
  updateRoomStatus: (roomId: string, status: Room['status']) => void;
  resolveAlert: (alertId: string) => void;
}

const releaseBed = (rooms: Room[], elderId: string): Room[] => {
  return rooms.map((room) => ({
    ...room,
    beds: room.beds.map((bed) =>
      bed.elderId === elderId ? { ...bed, occupied: false, elderId: undefined } : bed
    ),
  }));
};

const assignBed = (rooms: Room[], roomId: string, bedNumber: number, elderId: string): Room[] => {
  return rooms.map((room) => {
    if (room.id === roomId) {
      return {
        ...room,
        beds: room.beds.map((bed) =>
          bed.number === bedNumber ? { ...bed, occupied: true, elderId } : bed
        ),
      };
    }
    return room;
  });
};

export const useAppStore = create<AppState>()(
  persist(
    (set) => ({
      elders: [],
      rooms: [],
      careTasks: [],
      deviceAlerts: [],
      isInitialized: false,
      
      initializeData: () => set((state) => {
        if (state.isInitialized) return state;
        return {
          elders: generateMockElders(),
          rooms: generateMockRooms(),
          careTasks: generateMockCareTasks(),
          deviceAlerts: generateMockDeviceAlerts(),
          isInitialized: true,
        };
      }),

      addElder: (elder) => set((state) => {
        const newElderId = Date.now().toString();
        let newRooms = state.rooms;
        if (elder.roomId && elder.status === 'active') {
          newRooms = assignBed(state.rooms, elder.roomId, elder.bedNumber, newElderId);
        }
        return {
          elders: [...state.elders, { ...elder, id: newElderId } as Elder],
          rooms: newRooms,
        };
      }),

      updateElder: (id, elderData) => set((state) => {
        const oldElder = state.elders.find((e) => e.id === id);
        if (!oldElder) {
          return {
            elders: state.elders.map((e) => e.id === id ? { ...e, ...elderData } : e),
          };
        }

        let newRooms = state.rooms;
        const isNowDischarged = elderData.status === 'discharged';
        const isBedChanged = elderData.roomId !== undefined && elderData.roomId !== oldElder.roomId ||
                            elderData.bedNumber !== undefined && elderData.bedNumber !== oldElder.bedNumber;

        if (isNowDischarged || isBedChanged) {
          newRooms = releaseBed(newRooms, id);
        }

        const newRoomId = elderData.roomId ?? oldElder.roomId;
        const newBedNumber = elderData.bedNumber ?? oldElder.bedNumber;
        const newStatus = elderData.status ?? oldElder.status;

        if (!isNowDischarged && newStatus === 'active' && newRoomId && (isBedChanged || (isNowDischarged === false && oldElder.status !== 'active'))) {
          newRooms = assignBed(newRooms, newRoomId, newBedNumber, id);
        }

        return {
          elders: state.elders.map((e) => e.id === id ? { ...e, ...elderData } : e),
          rooms: newRooms,
        };
      }),

      deleteElder: (id) => set((state) => ({
        elders: state.elders.filter((e) => e.id !== id),
        rooms: releaseBed(state.rooms, id),
      })),

      updateCareTask: (id, status, completedBy) => set((state) => ({
        careTasks: state.careTasks.map((task) =>
          task.id === id
            ? { ...task, status, completedBy, completedAt: new Date().toLocaleTimeString('zh-CN', { hour: '2-digit', minute: '2-digit' }) }
            : task
        ),
      })),

      updateRoomStatus: (roomId, status) => set((state) => ({
        rooms: state.rooms.map((room) =>
          room.id === roomId ? { ...room, status } : room
        ),
      })),

      resolveAlert: (alertId) => set((state) => ({
        deviceAlerts: state.deviceAlerts.map((alert) =>
          alert.id === alertId ? { ...alert, status: 'resolved' } : alert
        ),
      })),
    }),
    {
      name: 'retirement-home-storage',
    }
  )
);
