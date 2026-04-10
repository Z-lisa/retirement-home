export interface Elder {
  id: string;
  name: string;
  gender: 'male' | 'female';
  age: number;
  height: number;
  weight: number;
  bloodType: 'A' | 'B' | 'AB' | 'O';
  idCard: string;
  phone: string;
  emergencyContact: string;
  emergencyPhone: string;
  roomId: string;
  bedId: string;
  checkInDate: string;
  healthStatus: HealthStatus;
  chronicDiseases: string[];
  allergies: string[];
  medications: Medication[];
  avatar?: string;
  status: 'active' | 'hospitalized' | 'discharged';
  createdAt: string;
  updatedAt: string;
}

export interface HealthStatus {
  bloodPressure: {
    systolic: number;
    diastolic: number;
  };
  heartRate: number;
  bloodSugar: number;
  temperature: number;
  mobility: 'independent' | 'assisted' | 'bedridden';
  consciousness: 'alert' | 'confused' | 'unconscious';
  lastCheckup: string;
}

export interface Medication {
  name: string;
  dosage: string;
  frequency: string;
  time: string[];
}

export interface Room {
  id: string;
  floor: number;
  roomNumber: string;
  type: 'single' | 'double' | 'triple';
  status: 'available' | 'occupied' | 'maintenance';
  beds: Bed[];
  facilities: string[];
  monthlyFee: number;
  createdAt: string;
  updatedAt: string;
}

export interface Bed {
  id: string;
  number: string;
  status: 'available' | 'occupied' | 'maintenance';
  elderId?: string;
}

export interface NursingTask {
  id: string;
  elderId: string;
  elderName: string;
  type: 'medication' | 'feeding' | 'turning' | 'hygiene' | 'exercise' | 'checkup' | 'other';
  title: string;
  description: string;
  scheduledTime: string;
  status: 'pending' | 'completed' | 'missed';
  completedAt?: string;
  completedBy?: string;
  priority: 'low' | 'medium' | 'high';
  date: string;
  createdAt: string;
  updatedAt: string;
}

export interface DeviceAlert {
  id: string;
  deviceName: string;
  deviceType: 'sensor' | 'monitor' | 'call_bell' | 'other';
  roomId: string;
  roomNumber: string;
  type: 'warning' | 'error' | 'info';
  message: string;
  status: 'active' | 'resolved';
  createdAt: string;
  resolvedAt?: string;
}

export interface DashboardStats {
  totalElders: number;
  activeElders: number;
  hospitalizedElders: number;
  totalRooms: number;
  occupiedRooms: number;
  availableRooms: number;
  maintenanceRooms: number;
  totalBeds: number;
  occupiedBeds: number;
  occupancyRate: number;
  todayTasks: number;
  completedTasks: number;
  pendingTasks: number;
  missedTasks: number;
  activeAlerts: number;
}
