export interface Elder {
  id: string;
  name: string;
  gender: '男' | '女';
  age: number;
  height: number;
  weight: number;
  phone: string;
  roomId: string;
  bedNumber: number;
  healthStatus: string;
  emergencyContact: string;
  emergencyPhone: string;
  admissionDate: string;
  status: 'active' | 'discharged';
  avatar: string;
}

export interface Room {
  id: string;
  floor: number;
  roomNumber: string;
  type: 'single' | 'double' | 'triple';
  beds: Bed[];
  status: 'available' | 'occupied' | 'maintenance';
}

export interface Bed {
  id: string;
  number: number;
  occupied: boolean;
  elderId?: string;
}

export interface CareTask {
  id: string;
  elderId: string;
  elderName: string;
  type: string;
  time: string;
  status: 'pending' | 'completed';
  completedBy?: string;
  completedAt?: string;
  date: string;
}

export interface DeviceAlert {
  id: string;
  type: string;
  location: string;
  level: 'low' | 'medium' | 'high';
  status: 'active' | 'resolved';
  createdAt: string;
}
