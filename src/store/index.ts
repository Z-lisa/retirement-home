import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import { Elder, Room, NursingTask, DeviceAlert, DashboardStats } from '@/types';
import { initializeMockData } from '@/data/mockData';

interface AppState {
  elders: Elder[];
  rooms: Room[];
  tasks: NursingTask[];
  alerts: DeviceAlert[];
  initialized: boolean;
  
  initStore: () => void;
  
  addElder: (elder: Elder) => void;
  updateElder: (id: string, elder: Partial<Elder>) => void;
  deleteElder: (id: string) => void;
  
  addRoom: (room: Room) => void;
  updateRoom: (id: string, room: Partial<Room>) => void;
  deleteRoom: (id: string) => void;
  
  addTask: (task: NursingTask) => void;
  updateTask: (id: string, task: Partial<NursingTask>) => void;
  deleteTask: (id: string) => void;
  completeTask: (id: string, completedBy: string) => void;
  
  resolveAlert: (id: string) => void;
  
  getStats: () => DashboardStats;
  getElderById: (id: string) => Elder | undefined;
  getRoomById: (id: string) => Room | undefined;
  getTasksByElderId: (elderId: string) => NursingTask[];
  getTodayTasks: () => NursingTask[];
}

export const useAppStore = create<AppState>()(
  persist(
    (set, get) => ({
      elders: [],
      rooms: [],
      tasks: [],
      alerts: [],
      initialized: false,
      
      initStore: () => {
        const data = initializeMockData();
        set({
          elders: data.elders,
          rooms: data.rooms,
          tasks: data.tasks,
          alerts: data.alerts,
          initialized: true,
        });
      },
      
      addElder: (elder) => set((state) => ({
        elders: [...state.elders, elder],
      })),
      
      updateElder: (id, elderUpdate) => set((state) => {
        const oldElder = state.elders.find((e) => e.id === id);
        
        const updatedRooms = state.rooms.map((room) => {
          if (oldElder && elderUpdate.roomId !== undefined && elderUpdate.bedId !== undefined) {
            if (room.id === oldElder.roomId && oldElder.bedId) {
              const updatedBeds = room.beds.map((bed) =>
                bed.id === oldElder.bedId
                  ? { ...bed, status: 'available' as const, elderId: undefined }
                  : bed
              );
              const hasOccupiedBeds = updatedBeds.some((b) => b.status === 'occupied');
              return {
                ...room,
                beds: updatedBeds,
                status: hasOccupiedBeds ? 'occupied' as const : 'available' as const,
                updatedAt: new Date().toISOString(),
              };
            }
            if (room.id === elderUpdate.roomId && elderUpdate.bedId) {
              const updatedBeds = room.beds.map((bed) =>
                bed.id === elderUpdate.bedId
                  ? { ...bed, status: 'occupied' as const, elderId: id }
                  : bed
              );
              return {
                ...room,
                beds: updatedBeds,
                status: 'occupied' as const,
                updatedAt: new Date().toISOString(),
              };
            }
          }
          return room;
        });
        
        return {
          elders: state.elders.map((e) =>
            e.id === id ? { ...e, ...elderUpdate, updatedAt: new Date().toISOString() } : e
          ),
          rooms: updatedRooms,
        };
      }),
      
      deleteElder: (id) => set((state) => {
        const elder = state.elders.find((e) => e.id === id);
        if (elder) {
          const updatedRooms = state.rooms.map((room) => {
            if (room.id === elder.roomId) {
              const updatedBeds = room.beds.map((bed) =>
                bed.id === elder.bedId
                  ? { ...bed, status: 'available' as const, elderId: undefined }
                  : bed
              );
              const hasOccupiedBeds = updatedBeds.some((b) => b.status === 'occupied');
              return {
                ...room,
                beds: updatedBeds,
                status: hasOccupiedBeds ? 'occupied' as const : 'available' as const,
                updatedAt: new Date().toISOString(),
              };
            }
            return room;
          });
          
          return {
            elders: state.elders.filter((e) => e.id !== id),
            rooms: updatedRooms,
          };
        }
        return { elders: state.elders.filter((e) => e.id !== id) };
      }),
      
      addRoom: (room) => set((state) => ({
        rooms: [...state.rooms, room],
      })),
      
      updateRoom: (id, roomUpdate) => set((state) => ({
        rooms: state.rooms.map((r) =>
          r.id === id ? { ...r, ...roomUpdate, updatedAt: new Date().toISOString() } : r
        ),
      })),
      
      deleteRoom: (id) => set((state) => ({
        rooms: state.rooms.filter((r) => r.id !== id),
      })),
      
      addTask: (task) => set((state) => ({
        tasks: [...state.tasks, task],
      })),
      
      updateTask: (id, taskUpdate) => set((state) => ({
        tasks: state.tasks.map((t) =>
          t.id === id ? { ...t, ...taskUpdate, updatedAt: new Date().toISOString() } : t
        ),
      })),
      
      deleteTask: (id) => set((state) => ({
        tasks: state.tasks.filter((t) => t.id !== id),
      })),
      
      completeTask: (id, completedBy) => set((state) => ({
        tasks: state.tasks.map((t) =>
          t.id === id
            ? {
                ...t,
                status: 'completed' as const,
                completedAt: new Date().toISOString(),
                completedBy,
                updatedAt: new Date().toISOString(),
              }
            : t
        ),
      })),
      
      resolveAlert: (id) => set((state) => ({
        alerts: state.alerts.map((a) =>
          a.id === id
            ? { ...a, status: 'resolved' as const, resolvedAt: new Date().toISOString() }
            : a
        ),
      })),
      
      getStats: () => {
        const state = get();
        const today = new Date().toISOString().split('T')[0];
        
        const totalElders = state.elders.length;
        const activeElders = state.elders.filter((e) => e.status === 'active').length;
        const hospitalizedElders = state.elders.filter((e) => e.status === 'hospitalized').length;
        
        const totalRooms = state.rooms.length;
        const occupiedRooms = state.rooms.filter((r) => r.status === 'occupied').length;
        const availableRooms = state.rooms.filter((r) => r.status === 'available').length;
        const maintenanceRooms = state.rooms.filter((r) => r.status === 'maintenance').length;
        
        const totalBeds = state.rooms.reduce((acc, r) => acc + r.beds.length, 0);
        const occupiedBeds = state.rooms.reduce(
          (acc, r) => acc + r.beds.filter((b) => b.status === 'occupied').length,
          0
        );
        
        const todayTasks = state.tasks.filter((t) => t.date === today);
        const completedTasks = todayTasks.filter((t) => t.status === 'completed').length;
        const pendingTasks = todayTasks.filter((t) => t.status === 'pending').length;
        const missedTasks = todayTasks.filter((t) => t.status === 'missed').length;
        
        const activeAlerts = state.alerts.filter((a) => a.status === 'active').length;
        
        return {
          totalElders,
          activeElders,
          hospitalizedElders,
          totalRooms,
          occupiedRooms,
          availableRooms,
          maintenanceRooms,
          totalBeds,
          occupiedBeds,
          occupancyRate: totalBeds > 0 ? Math.round((occupiedBeds / totalBeds) * 100) : 0,
          todayTasks: todayTasks.length,
          completedTasks,
          pendingTasks,
          missedTasks,
          activeAlerts,
        };
      },
      
      getElderById: (id) => get().elders.find((e) => e.id === id),
      
      getRoomById: (id) => get().rooms.find((r) => r.id === id),
      
      getTasksByElderId: (elderId) => get().tasks.filter((t) => t.elderId === elderId),
      
      getTodayTasks: () => {
        const today = new Date().toISOString().split('T')[0];
        return get().tasks.filter((t) => t.date === today);
      },
    }),
    {
      name: 'retirement-home-store',
    }
  )
);
