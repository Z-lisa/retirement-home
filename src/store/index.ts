import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import type { Elder, Room, Bed, CareTask, DeviceAlert, DashboardStats } from '@/types';
import { generateInitialData } from '@/data/mockData';

interface AppState {
  // 数据
  elders: Elder[];
  rooms: Room[];
  beds: Bed[];
  careTasks: CareTask[];
  deviceAlerts: DeviceAlert[];
  isInitialized: boolean;

  // 初始化
  initializeData: () => void;

  // 长者管理
  addElder: (elder: Omit<Elder, 'id' | 'createdAt' | 'updatedAt'>) => void;
  updateElder: (id: string, updates: Partial<Elder>) => void;
  deleteElder: (id: string) => void;
  getElderById: (id: string) => Elder | undefined;

  // 房间管理
  updateRoom: (id: string, updates: Partial<Room>) => void;
  getRoomById: (id: string) => Room | undefined;

  // 床位管理
  updateBed: (id: string, updates: Partial<Bed>) => void;
  assignBed: (bedId: string, elderId: string | null) => void;

  // 护理任务管理
  addCareTask: (task: Omit<CareTask, 'id' | 'createdAt' | 'updatedAt'>) => void;
  updateCareTask: (id: string, updates: Partial<CareTask>) => void;
  deleteCareTask: (id: string) => void;
  completeCareTask: (id: string, completedBy: string) => void;

  // 设备预警管理
  resolveDeviceAlert: (id: string, resolvedBy: string) => void;
  ignoreDeviceAlert: (id: string) => void;

  // 统计数据
  getDashboardStats: () => DashboardStats;
}

export const useAppStore = create<AppState>()(
  persist(
    (set, get) => ({
      elders: [],
      rooms: [],
      beds: [],
      careTasks: [],
      deviceAlerts: [],
      isInitialized: false,

      initializeData: () => {
        const state = get();
        if (state.isInitialized) return;

        const initialData = generateInitialData();
        set({
          elders: initialData.elders,
          rooms: initialData.rooms,
          beds: initialData.beds,
          careTasks: initialData.careTasks,
          deviceAlerts: initialData.deviceAlerts,
          isInitialized: true,
        });
      },

      addElder: (elderData) => {
        const newElder: Elder = {
          ...elderData,
          id: Math.random().toString(36).substring(2, 15),
          createdAt: new Date().toISOString(),
          updatedAt: new Date().toISOString(),
        };
        set((state) => ({
          elders: [...state.elders, newElder],
        }));
      },

      updateElder: (id, updates) => {
        set((state) => {
          const elder = state.elders.find((e) => e.id === id);
          if (!elder) return { elders: state.elders };

          // 如果状态变为出院，释放床位
          if (updates.status === 'discharged' && elder.bedId) {
            const updatedBeds = state.beds.map((bed) =>
              bed.id === elder.bedId
                ? {
                    ...bed,
                    status: 'available' as const,
                    elderId: null,
                    elderName: null,
                    updatedAt: new Date().toISOString(),
                  }
                : bed
            );
            
            // 更新所有房间中的床位数据
            const updatedRooms = state.rooms.map((room) => {
              const roomBeds = updatedBeds.filter((b) => b.roomId === room.id);
              const occupiedCount = roomBeds.filter((b) => b.status === 'occupied').length;
              const maintenanceCount = roomBeds.filter((b) => b.status === 'maintenance').length;

              let roomStatus: Room['status'] = 'available';
              if (maintenanceCount > 0) {
                roomStatus = 'maintenance';
              } else if (occupiedCount === roomBeds.length && occupiedCount > 0) {
                roomStatus = 'occupied';
              } else if (occupiedCount > 0) {
                roomStatus = 'occupied';
              }

              return {
                ...room,
                status: roomStatus,
                beds: roomBeds,
                updatedAt: new Date().toISOString(),
              };
            });

            return {
              elders: state.elders.map((e) =>
                e.id === id
                  ? { ...e, ...updates, bedId: null, roomId: null, updatedAt: new Date().toISOString() }
                  : e
              ),
              beds: updatedBeds,
              rooms: updatedRooms,
            };
          }

          return {
            elders: state.elders.map((elder) =>
              elder.id === id
                ? { ...elder, ...updates, updatedAt: new Date().toISOString() }
                : elder
            ),
          };
        });
      },

      deleteElder: (id) => {
        set((state) => {
          const elder = state.elders.find((e) => e.id === id);
          if (elder?.bedId) {
            // 释放床位
            const updatedBeds = state.beds.map((bed) =>
              bed.id === elder.bedId
                ? {
                    ...bed,
                    status: 'available' as const,
                    elderId: null,
                    elderName: null,
                    updatedAt: new Date().toISOString(),
                  }
                : bed
            );
            return {
              elders: state.elders.filter((e) => e.id !== id),
              beds: updatedBeds,
            };
          }
          return {
            elders: state.elders.filter((e) => e.id !== id),
          };
        });
      },

      getElderById: (id) => {
        return get().elders.find((elder) => elder.id === id);
      },

      updateRoom: (id, updates) => {
        set((state) => ({
          rooms: state.rooms.map((room) =>
            room.id === id
              ? { ...room, ...updates, updatedAt: new Date().toISOString() }
              : room
          ),
        }));
      },

      getRoomById: (id) => {
        return get().rooms.find((room) => room.id === id);
      },

      updateBed: (id, updates) => {
        set((state) => {
          const bed = state.beds.find((b) => b.id === id);
          if (!bed) return { beds: state.beds };

          // 如果状态变为空闲，清除长者信息
          let finalUpdates = { ...updates };
          if (updates.status === 'available') {
            finalUpdates = {
              ...updates,
              elderId: null,
              elderName: null,
            };
          }

          const updatedBeds = state.beds.map((b) =>
            b.id === id
              ? { ...b, ...finalUpdates, updatedAt: new Date().toISOString() }
              : b
          );

          // 如果床位从占用变为空闲，更新长者信息
          let updatedElders = state.elders;
          if (updates.status === 'available' && bed.elderId) {
            updatedElders = state.elders.map((e) =>
              e.id === bed.elderId
                ? { ...e, bedId: null, roomId: null, updatedAt: new Date().toISOString() }
                : e
            );
          }

          // 更新所有房间状态
          const updatedRooms = state.rooms.map((room) => {
            const roomBeds = updatedBeds.filter((b) => b.roomId === room.id);
            const occupiedCount = roomBeds.filter((b) => b.status === 'occupied').length;
            const maintenanceCount = roomBeds.filter((b) => b.status === 'maintenance').length;

            let roomStatus: Room['status'] = 'available';
            if (maintenanceCount > 0) {
              roomStatus = 'maintenance';
            } else if (occupiedCount === roomBeds.length && occupiedCount > 0) {
              roomStatus = 'occupied';
            } else if (occupiedCount > 0) {
              roomStatus = 'occupied';
            }

            return {
              ...room,
              status: roomStatus,
              beds: roomBeds,
              updatedAt: new Date().toISOString(),
            };
          });

          return { beds: updatedBeds, rooms: updatedRooms, elders: updatedElders };
        });
      },

      assignBed: (bedId, elderId) => {
        const state = get();
        const bed = state.beds.find((b) => b.id === bedId);
        const elder = elderId ? state.elders.find((e) => e.id === elderId) : null;

        if (!bed) return;

        // 如果新长者已有床位，先释放原床位
        if (elderId && elder?.bedId && elder.bedId !== bedId) {
          const oldBed = state.beds.find((b) => b.id === elder.bedId);
          if (oldBed) {
            get().updateBed(elder.bedId, {
              status: 'available',
              elderId: null,
              elderName: null,
            });
          }
        }

        // 如果床位已有其他长者，先释放该长者的床位信息
        if (bed.elderId && bed.elderId !== elderId) {
          set((state) => ({
            elders: state.elders.map((e) =>
              e.id === bed.elderId
                ? { ...e, bedId: null, roomId: null, updatedAt: new Date().toISOString() }
                : e
            ),
          }));
        }

        // 更新床位
        get().updateBed(bedId, {
          status: elderId ? 'occupied' : 'available',
          elderId: elderId,
          elderName: elder?.name || null,
        });

        // 更新长者
        if (elderId) {
          set((state) => ({
            elders: state.elders.map((e) =>
              e.id === elderId
                ? { ...e, roomId: bed.roomId, bedId: bedId, updatedAt: new Date().toISOString() }
                : e
            ),
          }));
        }
      },

      addCareTask: (taskData) => {
        const newTask: CareTask = {
          ...taskData,
          id: Math.random().toString(36).substring(2, 15),
          createdAt: new Date().toISOString(),
          updatedAt: new Date().toISOString(),
        };
        set((state) => ({
          careTasks: [...state.careTasks, newTask],
        }));
      },

      updateCareTask: (id, updates) => {
        set((state) => ({
          careTasks: state.careTasks.map((task) =>
            task.id === id
              ? { ...task, ...updates, updatedAt: new Date().toISOString() }
              : task
          ),
        }));
      },

      deleteCareTask: (id) => {
        set((state) => ({
          careTasks: state.careTasks.filter((task) => task.id !== id),
        }));
      },

      completeCareTask: (id, completedBy) => {
        set((state) => ({
          careTasks: state.careTasks.map((task) =>
            task.id === id
              ? {
                  ...task,
                  completed: true,
                  completedAt: new Date().toISOString(),
                  completedBy,
                  updatedAt: new Date().toISOString(),
                }
              : task
          ),
        }));
      },

      resolveDeviceAlert: (id, resolvedBy) => {
        set((state) => ({
          deviceAlerts: state.deviceAlerts.map((alert) =>
            alert.id === id
              ? {
                  ...alert,
                  status: 'resolved',
                  resolvedAt: new Date().toISOString(),
                  resolvedBy,
                }
              : alert
          ),
        }));
      },

      ignoreDeviceAlert: (id) => {
        set((state) => ({
          deviceAlerts: state.deviceAlerts.map((alert) =>
            alert.id === id ? { ...alert, status: 'ignored' } : alert
          ),
        }));
      },

      getDashboardStats: () => {
        const state = get();
        const today = new Date().toISOString().split('T')[0];

        const totalElders = state.elders.filter((e) => e.status === 'active').length;
        const totalRooms = state.rooms.length;
        const totalBeds = state.beds.length;
        const occupiedBeds = state.beds.filter((b) => b.status === 'occupied').length;
        const occupancyRate = totalBeds > 0 ? Math.round((occupiedBeds / totalBeds) * 100) : 0;

        const todayTasks = state.careTasks.filter((t) => {
          const taskDate = new Date(t.createdAt).toISOString().split('T')[0];
          return taskDate === today || t.recurring;
        }).length;

        const completedTasks = state.careTasks.filter((t) => t.completed).length;
        const taskCompletionRate =
          state.careTasks.length > 0
            ? Math.round((completedTasks / state.careTasks.length) * 100)
            : 0;

        const activeAlerts = state.deviceAlerts.filter(
          (a) => a.status === 'active'
        ).length;

        const healthDistribution = {
          healthy: state.elders.filter((e) => e.healthStatus === 'healthy').length,
          mild: state.elders.filter((e) => e.healthStatus === 'mild').length,
          moderate: state.elders.filter((e) => e.healthStatus === 'moderate').length,
          severe: state.elders.filter((e) => e.healthStatus === 'severe').length,
        };

        return {
          totalElders,
          totalRooms,
          totalBeds,
          occupiedBeds,
          occupancyRate,
          todayTasks,
          completedTasks,
          taskCompletionRate,
          activeAlerts,
          healthDistribution,
        };
      },
    }),
    {
      name: 'retirement-home-storage',
      partialize: (state) => ({
        elders: state.elders,
        rooms: state.rooms,
        beds: state.beds,
        careTasks: state.careTasks,
        deviceAlerts: state.deviceAlerts,
        isInitialized: state.isInitialized,
      }),
    }
  )
);
