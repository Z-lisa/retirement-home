// 长者（老人）类型
export interface Elder {
  id: string;
  name: string;
  gender: 'male' | 'female';
  age: number;
  birthDate: string;
  height: number;
  weight: number;
  phone: string;
  emergencyContact: string;
  emergencyPhone: string;
  address: string;
  healthStatus: 'healthy' | 'mild' | 'moderate' | 'severe';
  medicalHistory: string[];
  allergies: string[];
  roomId: string | null;
  bedId: string | null;
  checkInDate: string;
  status: 'active' | 'hospitalized' | 'deceased' | 'checked_out';
  notes: string;
  createdAt: string;
  updatedAt: string;
}

// 房间类型
export interface Room {
  id: string;
  floor: number;
  roomNumber: string;
  roomType: 'single' | 'double' | 'triple' | 'quad';
  status: 'available' | 'occupied' | 'maintenance' | 'reserved';
  beds: Bed[];
  facilities: string[];
  dailyRate: number;
  notes: string;
  createdAt: string;
  updatedAt: string;
}

// 床位类型
export interface Bed {
  id: string;
  bedNumber: string;
  roomId: string;
  status: 'available' | 'occupied' | 'maintenance';
  elderId: string | null;
  elderName: string | null;
  createdAt: string;
  updatedAt: string;
}

// 护理任务类型
export interface CareTask {
  id: string;
  title: string;
  description: string;
  type: 'medication' | 'feeding' | 'hygiene' | 'mobility' | 'checkup' | 'other';
  elderId: string;
  elderName: string;
  scheduledTime: string;
  completed: boolean;
  completedAt: string | null;
  completedBy: string | null;
  priority: 'low' | 'medium' | 'high' | 'urgent';
  recurring: boolean;
  recurringDays: number[];
  notes: string;
  createdAt: string;
  updatedAt: string;
}

// 设备预警类型
export interface DeviceAlert {
  id: string;
  deviceName: string;
  deviceType: 'bed_sensor' | 'emergency_button' | 'camera' | 'door_sensor' | 'wearable';
  location: string;
  roomId: string;
  alertType: 'offline' | 'low_battery' | 'abnormal' | 'emergency';
  message: string;
  status: 'active' | 'resolved' | 'ignored';
  createdAt: string;
  resolvedAt: string | null;
  resolvedBy: string | null;
}

// 统计数据类型
export interface DashboardStats {
  totalElders: number;
  totalRooms: number;
  totalBeds: number;
  occupiedBeds: number;
  occupancyRate: number;
  todayTasks: number;
  completedTasks: number;
  taskCompletionRate: number;
  activeAlerts: number;
  healthDistribution: {
    healthy: number;
    mild: number;
    moderate: number;
    severe: number;
  };
}

// 搜索过滤参数
export interface ElderFilterParams {
  keyword?: string;
  status?: Elder['status'];
  healthStatus?: Elder['healthStatus'];
  roomId?: string;
}

export interface RoomFilterParams {
  floor?: number;
  status?: Room['status'];
  roomType?: Room['roomType'];
}

export interface CareTaskFilterParams {
  elderId?: string;
  date?: string;
  completed?: boolean;
  type?: CareTask['type'];
}
