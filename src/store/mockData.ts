import { Elder, Room, CareTask, DeviceAlert } from '../types';

export const generateMockElders = (): Elder[] => [
  {
    id: '1',
    name: '张爷爷',
    gender: '男',
    age: 78,
    height: 170,
    weight: 65,
    phone: '13800138001',
    roomId: '101',
    bedNumber: 1,
    healthStatus: '高血压，需每日监测血压',
    emergencyContact: '张三（儿子）',
    emergencyPhone: '13900139001',
    admissionDate: '2023-06-15',
    status: 'active',
    avatar: '👴'
  },
  {
    id: '2',
    name: '李奶奶',
    gender: '女',
    age: 82,
    height: 155,
    weight: 52,
    phone: '13800138002',
    roomId: '101',
    bedNumber: 2,
    healthStatus: '糖尿病，需按时注射胰岛素',
    emergencyContact: '李四（女儿）',
    emergencyPhone: '13900139002',
    admissionDate: '2023-03-20',
    status: 'active',
    avatar: '👵'
  },
  {
    id: '3',
    name: '王爷爷',
    gender: '男',
    age: 85,
    height: 175,
    weight: 70,
    phone: '13800138003',
    roomId: '102',
    bedNumber: 1,
    healthStatus: '关节炎，行动不便',
    emergencyContact: '王五（儿子）',
    emergencyPhone: '13900139003',
    admissionDate: '2023-08-10',
    status: 'active',
    avatar: '👴'
  },
  {
    id: '4',
    name: '赵奶奶',
    gender: '女',
    age: 76,
    height: 158,
    weight: 55,
    phone: '13800138004',
    roomId: '201',
    bedNumber: 1,
    healthStatus: '轻度认知障碍',
    emergencyContact: '赵六（女儿）',
    emergencyPhone: '13900139004',
    admissionDate: '2024-01-05',
    status: 'active',
    avatar: '👵'
  },
  {
    id: '5',
    name: '刘爷爷',
    gender: '男',
    age: 80,
    height: 172,
    weight: 68,
    phone: '13800138005',
    roomId: '202',
    bedNumber: 1,
    healthStatus: '心脏病，术后康复中',
    emergencyContact: '刘七（孙子）',
    emergencyPhone: '13900139005',
    admissionDate: '2023-11-15',
    status: 'active',
    avatar: '👴'
  },
  {
    id: '6',
    name: '陈奶奶',
    gender: '女',
    age: 88,
    height: 150,
    weight: 48,
    phone: '13800138006',
    roomId: '202',
    bedNumber: 2,
    healthStatus: '长期卧床，需专人护理',
    emergencyContact: '陈八（侄女）',
    emergencyPhone: '13900139006',
    admissionDate: '2022-12-01',
    status: 'active',
    avatar: '👵'
  },
  {
    id: '7',
    name: '杨爷爷',
    gender: '男',
    age: 75,
    height: 168,
    weight: 72,
    phone: '13800138007',
    roomId: '301',
    bedNumber: 1,
    healthStatus: '健康状况良好',
    emergencyContact: '杨九（儿子）',
    emergencyPhone: '13900139007',
    admissionDate: '2024-02-20',
    status: 'active',
    avatar: '👴'
  },
  {
    id: '8',
    name: '周奶奶',
    gender: '女',
    age: 79,
    height: 153,
    weight: 54,
    phone: '13800138008',
    roomId: '302',
    bedNumber: 1,
    healthStatus: '骨质疏松，注意防跌倒',
    emergencyContact: '周十（女儿）',
    emergencyPhone: '13900139008',
    admissionDate: '2023-09-08',
    status: 'discharged',
    avatar: '👵'
  },
];

export const generateMockRooms = (): Room[] => [
  {
    id: '101',
    floor: 1,
    roomNumber: '101',
    type: 'double',
    status: 'occupied',
    beds: [
      { id: '101-1', number: 1, occupied: true, elderId: '1' },
      { id: '101-2', number: 2, occupied: true, elderId: '2' },
    ]
  },
  {
    id: '102',
    floor: 1,
    roomNumber: '102',
    type: 'single',
    status: 'occupied',
    beds: [
      { id: '102-1', number: 1, occupied: true, elderId: '3' },
    ]
  },
  {
    id: '103',
    floor: 1,
    roomNumber: '103',
    type: 'double',
    status: 'available',
    beds: [
      { id: '103-1', number: 1, occupied: false },
      { id: '103-2', number: 2, occupied: false },
    ]
  },
  {
    id: '201',
    floor: 2,
    roomNumber: '201',
    type: 'single',
    status: 'occupied',
    beds: [
      { id: '201-1', number: 1, occupied: true, elderId: '4' },
    ]
  },
  {
    id: '202',
    floor: 2,
    roomNumber: '202',
    type: 'double',
    status: 'occupied',
    beds: [
      { id: '202-1', number: 1, occupied: true, elderId: '5' },
      { id: '202-2', number: 2, occupied: true, elderId: '6' },
    ]
  },
  {
    id: '203',
    floor: 2,
    roomNumber: '203',
    type: 'triple',
    status: 'available',
    beds: [
      { id: '203-1', number: 1, occupied: false },
      { id: '203-2', number: 2, occupied: false },
      { id: '203-3', number: 3, occupied: false },
    ]
  },
  {
    id: '301',
    floor: 3,
    roomNumber: '301',
    type: 'single',
    status: 'occupied',
    beds: [
      { id: '301-1', number: 1, occupied: true, elderId: '7' },
    ]
  },
  {
    id: '302',
    floor: 3,
    roomNumber: '302',
    type: 'double',
    status: 'maintenance',
    beds: [
      { id: '302-1', number: 1, occupied: false },
      { id: '302-2', number: 2, occupied: false },
    ]
  },
  {
    id: '303',
    floor: 3,
    roomNumber: '303',
    type: 'double',
    status: 'available',
    beds: [
      { id: '303-1', number: 1, occupied: false },
      { id: '303-2', number: 2, occupied: false },
    ]
  },
];

export const generateMockCareTasks = (): CareTask[] => {
  const today = new Date().toISOString().split('T')[0];
  return [
    { id: '1', elderId: '1', elderName: '张爷爷', type: '测量血压', time: '08:00', status: 'completed', date: today, completedBy: '王护士', completedAt: '08:05' },
    { id: '2', elderId: '1', elderName: '张爷爷', type: '服用降压药', time: '08:30', status: 'completed', date: today, completedBy: '王护士', completedAt: '08:32' },
    { id: '3', elderId: '2', elderName: '李奶奶', type: '注射胰岛素', time: '09:00', status: 'pending', date: today },
    { id: '4', elderId: '3', elderName: '王爷爷', type: '辅助翻身', time: '10:00', status: 'pending', date: today },
    { id: '5', elderId: '3', elderName: '王爷爷', type: '康复训练', time: '10:30', status: 'pending', date: today },
    { id: '6', elderId: '4', elderName: '赵奶奶', type: '认知训练', time: '14:00', status: 'pending', date: today },
    { id: '7', elderId: '5', elderName: '刘爷爷', type: '心电图检查', time: '14:30', status: 'pending', date: today },
    { id: '8', elderId: '6', elderName: '陈奶奶', type: '床上擦浴', time: '15:00', status: 'pending', date: today },
    { id: '9', elderId: '6', elderName: '陈奶奶', type: '压疮护理', time: '16:00', status: 'pending', date: today },
    { id: '10', elderId: '7', elderName: '杨爷爷', type: '散步活动', time: '16:30', status: 'pending', date: today },
  ];
};

export const generateMockDeviceAlerts = (): DeviceAlert[] => [
  { id: '1', type: '烟雾报警', location: '2楼走廊', level: 'high', status: 'resolved', createdAt: '2024-04-08 14:30' },
  { id: '2', type: '呼叫按钮', location: '202房间', level: 'medium', status: 'active', createdAt: '2024-04-10 09:15' },
  { id: '3', type: '跌倒预警', location: '1楼活动区', level: 'high', status: 'resolved', createdAt: '2024-04-09 10:20' },
  { id: '4', type: '设备离线', location: '302房间摄像头', level: 'low', status: 'active', createdAt: '2024-04-10 08:00' },
  { id: '5', type: '温度异常', location: '药品储藏室', level: 'medium', status: 'active', createdAt: '2024-04-10 07:30' },
];
