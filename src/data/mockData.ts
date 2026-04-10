import { Elder, Room, NursingTask, DeviceAlert, Bed } from '@/types';

const generateId = () => Math.random().toString(36).substring(2, 11);

const elderNames = [
  '张明华', '李秀英', '王建国', '刘淑芬', '陈志强',
  '杨桂芳', '赵德明', '孙玉兰', '周文斌', '吴凤珍',
  '郑国强', '王秀兰', '冯志远', '何桂珍', '马建国',
  '林淑华', '胡德明', '高玉兰', '罗文斌', '谢凤珍'
];

const chronicDiseases = [
  '高血压', '糖尿病', '冠心病', '脑梗塞后遗症', '帕金森病',
  '老年痴呆', '慢性支气管炎', '骨质疏松', '关节炎', '白内障'
];

const allergies = ['青霉素', '磺胺类', '海鲜', '花粉', '无'];

const medications = [
  { name: '硝苯地平', dosage: '10mg', frequency: '每日3次', time: ['08:00', '12:00', '18:00'] },
  { name: '二甲双胍', dosage: '500mg', frequency: '每日2次', time: ['08:00', '18:00'] },
  { name: '阿司匹林', dosage: '100mg', frequency: '每日1次', time: ['08:00'] },
  { name: '氨氯地平', dosage: '5mg', frequency: '每日1次', time: ['08:00'] },
  { name: '美托洛尔', dosage: '25mg', frequency: '每日2次', time: ['08:00', '20:00'] },
];

const facilities = ['空调', '电视', '独立卫浴', '呼叫器', '氧气接口', '陪护床'];

const taskTypes = ['medication', 'feeding', 'turning', 'hygiene', 'exercise', 'checkup'] as const;

const taskTitles: Record<string, string[]> = {
  medication: ['喂药', '注射胰岛素', '更换药物'],
  feeding: ['早餐喂食', '午餐喂食', '晚餐喂食', '流质饮食'],
  turning: ['翻身护理', '更换体位', '按摩护理'],
  hygiene: ['洗漱护理', '洗澡护理', '更换衣物', '口腔护理'],
  exercise: ['康复训练', '散步活动', '肢体活动'],
  checkup: ['测量血压', '测量血糖', '体温检测', '心率监测'],
};

export function generateMockRooms(): Room[] {
  const rooms: Room[] = [];
  const floors = [1, 2, 3];
  
  floors.forEach(floor => {
    for (let i = 1; i <= 10; i++) {
      const roomNumber = `${floor}0${i}`;
      const roomType = i <= 3 ? 'single' : i <= 7 ? 'double' : 'triple';
      const bedCount = roomType === 'single' ? 1 : roomType === 'double' ? 2 : 3;
      
      const beds: Bed[] = [];
      for (let j = 1; j <= bedCount; j++) {
        beds.push({
          id: generateId(),
          number: `${roomNumber}-${j}`,
          status: 'available',
        });
      }
      
      rooms.push({
        id: generateId(),
        floor,
        roomNumber,
        type: roomType,
        status: Math.random() > 0.1 ? 'available' : 'maintenance',
        beds,
        facilities: facilities.slice(0, Math.floor(Math.random() * 4) + 3),
        monthlyFee: roomType === 'single' ? 5000 : roomType === 'double' ? 3500 : 2500,
        createdAt: new Date().toISOString(),
        updatedAt: new Date().toISOString(),
      });
    }
  });
  
  return rooms;
}

export function generateMockElders(rooms: Room[]): Elder[] {
  const elders: Elder[] = [];
  const today = new Date();
  
  for (let i = 0; i < 20; i++) {
    const availableRooms = rooms.filter(r => 
      r.status === 'available' && r.beds.some(b => b.status === 'available')
    );
    
    let roomId = '';
    let bedId = '';
    let room: Room | undefined;
    
    if (availableRooms.length > 0) {
      room = availableRooms[Math.floor(Math.random() * availableRooms.length)];
      roomId = room.id;
      const availableBed = room.beds.find(b => b.status === 'available');
      if (availableBed) {
        bedId = availableBed.id;
        availableBed.status = 'occupied';
        availableBed.elderId = generateId();
        
        const occupiedBeds = room.beds.filter(b => b.status === 'occupied');
        if (occupiedBeds.length === room.beds.length) {
          room.status = 'occupied';
        }
      }
    }
    
    const gender = Math.random() > 0.4 ? 'female' : 'male';
    const age = Math.floor(Math.random() * 30) + 65;
    
    const checkInDate = new Date(today);
    checkInDate.setDate(checkInDate.getDate() - Math.floor(Math.random() * 365));
    
    elders.push({
      id: generateId(),
      name: elderNames[i],
      gender,
      age,
      height: gender === 'male' ? Math.floor(Math.random() * 20) + 160 : Math.floor(Math.random() * 15) + 150,
      weight: gender === 'male' ? Math.floor(Math.random() * 20) + 55 : Math.floor(Math.random() * 15) + 45,
      bloodType: ['A', 'B', 'AB', 'O'][Math.floor(Math.random() * 4)] as 'A' | 'B' | 'AB' | 'O',
      idCard: `110101${1950 + Math.floor(Math.random() * 20)}${String(Math.floor(Math.random() * 12) + 1).padStart(2, '0')}${String(Math.floor(Math.random() * 28) + 1).padStart(2, '0')}${Math.floor(Math.random() * 1000).toString().padStart(3, '0')}`,
      phone: `138${Math.floor(Math.random() * 100000000).toString().padStart(8, '0')}`,
      emergencyContact: `家属${i + 1}`,
      emergencyPhone: `139${Math.floor(Math.random() * 100000000).toString().padStart(8, '0')}`,
      roomId,
      bedId,
      checkInDate: checkInDate.toISOString().split('T')[0],
      healthStatus: {
        bloodPressure: {
          systolic: Math.floor(Math.random() * 40) + 110,
          diastolic: Math.floor(Math.random() * 20) + 70,
        },
        heartRate: Math.floor(Math.random() * 30) + 60,
        bloodSugar: Math.random() * 3 + 4,
        temperature: 36 + Math.random() * 1,
        mobility: ['independent', 'assisted', 'bedridden'][Math.floor(Math.random() * 3)] as 'independent' | 'assisted' | 'bedridden',
        consciousness: ['alert', 'confused', 'unconscious'][Math.floor(Math.random() * 10) > 7 ? Math.floor(Math.random() * 2) + 1 : 0] as 'alert' | 'confused' | 'unconscious',
        lastCheckup: new Date(today.getTime() - Math.random() * 7 * 24 * 60 * 60 * 1000).toISOString().split('T')[0],
      },
      chronicDiseases: chronicDiseases.slice(0, Math.floor(Math.random() * 3) + 1),
      allergies: allergies.slice(0, Math.floor(Math.random() * 2) + 1),
      medications: medications.slice(0, Math.floor(Math.random() * 3) + 1),
      status: Math.random() > 0.1 ? 'active' : 'hospitalized',
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
    });
  }
  
  return elders;
}

export function generateMockTasks(elders: Elder[]): NursingTask[] {
  const tasks: NursingTask[] = [];
  const today = new Date().toISOString().split('T')[0];
  const activeElders = elders.filter(e => e.status === 'active');
  
  activeElders.forEach(elder => {
    const numTasks = Math.floor(Math.random() * 5) + 3;
    
    for (let i = 0; i < numTasks; i++) {
      const type = taskTypes[Math.floor(Math.random() * taskTypes.length)];
      const titles = taskTitles[type];
      const title = titles[Math.floor(Math.random() * titles.length)];
      const hour = Math.floor(Math.random() * 12) + 7;
      const minute = Math.floor(Math.random() * 4) * 15;
      
      const isCompleted = Math.random() > 0.3;
      
      tasks.push({
        id: generateId(),
        elderId: elder.id,
        elderName: elder.name,
        type,
        title,
        description: `${elder.name}的${title}任务`,
        scheduledTime: `${String(hour).padStart(2, '0')}:${String(minute).padStart(2, '0')}`,
        status: isCompleted ? 'completed' : 'pending',
        completedAt: isCompleted ? new Date().toISOString() : undefined,
        completedBy: isCompleted ? `护理员${Math.floor(Math.random() * 5) + 1}` : undefined,
        priority: ['low', 'medium', 'high'][Math.floor(Math.random() * 3)] as 'low' | 'medium' | 'high',
        date: today,
        createdAt: new Date().toISOString(),
        updatedAt: new Date().toISOString(),
      });
    }
  });
  
  return tasks.sort((a, b) => a.scheduledTime.localeCompare(b.scheduledTime));
}

export function generateMockAlerts(rooms: Room[]): DeviceAlert[] {
  const alerts: DeviceAlert[] = [];
  const alertMessages = [
    { type: 'warning' as const, message: '呼叫器响应超时' },
    { type: 'error' as const, message: '生命体征监测异常' },
    { type: 'warning' as const, message: '传感器信号弱' },
    { type: 'info' as const, message: '设备需要维护' },
    { type: 'error' as const, message: '紧急呼叫' },
  ];
  
  const numAlerts = Math.floor(Math.random() * 5) + 2;
  
  for (let i = 0; i < numAlerts; i++) {
    const room = rooms[Math.floor(Math.random() * rooms.length)];
    const alertInfo = alertMessages[Math.floor(Math.random() * alertMessages.length)];
    
    alerts.push({
      id: generateId(),
      deviceName: `${room.roomNumber}设备${i + 1}`,
      deviceType: ['sensor', 'monitor', 'call_bell', 'other'][Math.floor(Math.random() * 4)] as 'sensor' | 'monitor' | 'call_bell' | 'other',
      roomId: room.id,
      roomNumber: room.roomNumber,
      type: alertInfo.type,
      message: alertInfo.message,
      status: Math.random() > 0.3 ? 'active' : 'resolved',
      createdAt: new Date(Date.now() - Math.random() * 24 * 60 * 60 * 1000).toISOString(),
      resolvedAt: Math.random() > 0.5 ? new Date().toISOString() : undefined,
    });
  }
  
  return alerts;
}

export function initializeMockData() {
  const existingData = localStorage.getItem('retirement-home-data');
  
  if (!existingData) {
    const rooms = generateMockRooms();
    const elders = generateMockElders(rooms);
    const tasks = generateMockTasks(elders);
    const alerts = generateMockAlerts(rooms);
    
    localStorage.setItem('retirement-home-data', JSON.stringify({
      rooms,
      elders,
      tasks,
      alerts,
    }));
    
    return { rooms, elders, tasks, alerts };
  }
  
  return JSON.parse(existingData);
}
