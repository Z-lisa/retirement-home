import type { Elder, Room, Bed, CareTask, DeviceAlert } from '@/types';

// 生成唯一ID
const generateId = () => Math.random().toString(36).substring(2, 15);

// 生成日期
const generateDate = (daysAgo: number = 0) => {
  const date = new Date();
  date.setDate(date.getDate() - daysAgo);
  return date.toISOString().split('T')[0];
};

// 生成时间
const generateTime = (hour: number, minute: number = 0) => {
  return `${hour.toString().padStart(2, '0')}:${minute.toString().padStart(2, '0')}`;
};

// 长者姓名库
const surnames = ['王', '李', '张', '刘', '陈', '杨', '黄', '赵', '吴', '周', '徐', '孙', '马', '朱', '胡', '郭', '何', '林', '罗', '高'];
const names = ['秀英', '桂英', '玉兰', '秀兰', '秀珍', '凤英', '玉梅', '秀梅', '玉珍', '玉英', '兰英', '桂兰', '秀华', '桂芳', '秀芳', '玉兰', '敏', '伟', '强', '磊', '军', '洋', '勇', '杰', '涛', '超', '明', '辉', '刚', '平', '健', '波', '鹏', '飞'];

const getRandomName = () => {
  const surname = surnames[Math.floor(Math.random() * surnames.length)];
  const name = names[Math.floor(Math.random() * names.length)];
  return surname + name;
};

// 疾病库
const diseases = ['高血压', '糖尿病', '心脏病', '关节炎', '阿尔茨海默症', '帕金森', '骨质疏松', '白内障', '冠心病', '中风后遗症'];

// 过敏源库
const allergies = ['青霉素', '磺胺', '花粉', '海鲜', '花生', '牛奶', '鸡蛋', '尘螨'];

// 生成长者数据
export const generateElders = (count: number = 20): Elder[] => {
  const elders: Elder[] = [];
  
  for (let i = 0; i < count; i++) {
    const age = 65 + Math.floor(Math.random() * 35);
    const birthYear = new Date().getFullYear() - age;
    const birthMonth = 1 + Math.floor(Math.random() * 12);
    const birthDay = 1 + Math.floor(Math.random() * 28);
    
    const healthStatuses: Elder['healthStatus'][] = ['healthy', 'mild', 'moderate', 'severe'];
    const healthWeights = [0.3, 0.35, 0.25, 0.1];
    
    let healthStatus: Elder['healthStatus'] = 'healthy';
    const rand = Math.random();
    let cumulative = 0;
    for (let j = 0; j < healthStatuses.length; j++) {
      cumulative += healthWeights[j];
      if (rand < cumulative) {
        healthStatus = healthStatuses[j];
        break;
      }
    }
    
    const medicalHistoryCount = Math.floor(Math.random() * 4);
    const medicalHistory: string[] = [];
    for (let k = 0; k < medicalHistoryCount; k++) {
      const disease = diseases[Math.floor(Math.random() * diseases.length)];
      if (!medicalHistory.includes(disease)) {
        medicalHistory.push(disease);
      }
    }
    
    const allergyCount = Math.floor(Math.random() * 3);
    const elderAllergies: string[] = [];
    for (let k = 0; k < allergyCount; k++) {
      const allergy = allergies[Math.floor(Math.random() * allergies.length)];
      if (!elderAllergies.includes(allergy)) {
        elderAllergies.push(allergy);
      }
    }
    
    const statuses: Elder['status'][] = ['active', 'hospitalized', 'checked_out'];
    const statusWeights = [0.85, 0.1, 0.05];
    
    let status: Elder['status'] = 'active';
    const statusRand = Math.random();
    cumulative = 0;
    for (let j = 0; j < statuses.length; j++) {
      cumulative += statusWeights[j];
      if (statusRand < cumulative) {
        status = statuses[j];
        break;
      }
    }
    
    elders.push({
      id: generateId(),
      name: getRandomName(),
      gender: Math.random() > 0.4 ? 'female' : 'male',
      age,
      birthDate: `${birthYear}-${birthMonth.toString().padStart(2, '0')}-${birthDay.toString().padStart(2, '0')}`,
      height: 150 + Math.floor(Math.random() * 30),
      weight: 45 + Math.floor(Math.random() * 40),
      phone: `1${3 + Math.floor(Math.random() * 7)}${Array(9).fill(0).map(() => Math.floor(Math.random() * 10)).join('')}`,
      emergencyContact: getRandomName(),
      emergencyPhone: `1${3 + Math.floor(Math.random() * 7)}${Array(9).fill(0).map(() => Math.floor(Math.random() * 10)).join('')}`,
      address: `北京市${['朝阳区', '海淀区', '丰台区', '石景山区', '通州区'][Math.floor(Math.random() * 5)]}某某街道${Math.floor(Math.random() * 100)}号`,
      healthStatus,
      medicalHistory,
      allergies: elderAllergies,
      roomId: null,
      bedId: null,
      checkInDate: generateDate(30 + Math.floor(Math.random() * 1000)),
      status,
      notes: '',
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
    });
  }
  
  return elders;
};

// 生成房间和床位数据
export const generateRoomsAndBeds = (): { rooms: Room[]; beds: Bed[] } => {
  const rooms: Room[] = [];
  const beds: Bed[] = [];
  
  const floors = [1, 2, 3, 4];
  const roomsPerFloor = 10;
  
  floors.forEach(floor => {
    for (let i = 1; i <= roomsPerFloor; i++) {
      const roomNumber = `${floor}${i.toString().padStart(2, '0')}`;
      const roomTypes: Room['roomType'][] = ['single', 'double', 'triple', 'quad'];
      const roomType = roomTypes[Math.floor(Math.random() * roomTypes.length)];
      
      const bedCount = {
        single: 1,
        double: 2,
        triple: 3,
        quad: 4,
      }[roomType];
      
      const roomBeds: Bed[] = [];
      for (let j = 1; j <= bedCount; j++) {
        const bed: Bed = {
          id: generateId(),
          bedNumber: `${roomNumber}-${j}`,
          roomId: '',
          status: 'available',
          elderId: null,
          elderName: null,
          createdAt: new Date().toISOString(),
          updatedAt: new Date().toISOString(),
        };
        roomBeds.push(bed);
        beds.push(bed);
      }
      
      const room: Room = {
        id: generateId(),
        floor,
        roomNumber,
        roomType,
        status: 'available',
        beds: roomBeds,
        facilities: ['空调', '电视', '独立卫生间', '紧急呼叫按钮'].filter(() => Math.random() > 0.2),
        dailyRate: [180, 150, 120, 100][roomTypes.indexOf(roomType)],
        notes: '',
        createdAt: new Date().toISOString(),
        updatedAt: new Date().toISOString(),
      };
      
      roomBeds.forEach(bed => {
        bed.roomId = room.id;
      });
      
      rooms.push(room);
    }
  });
  
  return { rooms, beds };
};

// 分配长者到床位
export const assignEldersToBeds = (elders: Elder[], rooms: Room[], beds: Bed[]) => {
  const activeElders = elders.filter(e => e.status === 'active');
  const availableBeds = beds.filter(b => b.status === 'available');
  
  const assignCount = Math.min(activeElders.length, Math.floor(availableBeds.length * 0.75));
  
  for (let i = 0; i < assignCount; i++) {
    const elder = activeElders[i];
    const bed = availableBeds[i];
    const room = rooms.find(r => r.id === bed.roomId);
    
    if (elder && bed && room) {
      elder.roomId = room.id;
      elder.bedId = bed.id;
      bed.status = 'occupied';
      bed.elderId = elder.id;
      bed.elderName = elder.name;
      
      const occupiedBedsInRoom = room.beds.filter(b => b.status === 'occupied').length;
      if (occupiedBedsInRoom === room.beds.length) {
        room.status = 'occupied';
      } else if (occupiedBedsInRoom > 0) {
        room.status = 'occupied';
      }
    }
  }
  
  // 随机设置一些房间为维护状态
  rooms.forEach(room => {
    if (room.status === 'available' && Math.random() < 0.05) {
      room.status = 'maintenance';
      room.beds.forEach(bed => {
        bed.status = 'maintenance';
      });
    }
  });
};

// 生成护理任务
export const generateCareTasks = (elders: Elder[]): CareTask[] => {
  const tasks: CareTask[] = [];
  const taskTypes: CareTask['type'][] = ['medication', 'feeding', 'hygiene', 'mobility', 'checkup', 'other'];
  const taskTitles: Record<CareTask['type'], string[]> = {
    medication: ['晨间服药', '午间服药', '晚间服药', '睡前服药', '胰岛素注射'],
    feeding: ['早餐协助', '午餐协助', '晚餐协助', '加餐', '喂水'],
    hygiene: ['晨间洗漱', '晚间洗漱', '洗澡协助', '更换衣物', '口腔护理'],
    mobility: ['翻身拍背', '康复训练', '散步陪同', '轮椅转移', '床上运动'],
    checkup: ['血压测量', '血糖监测', '体温测量', '心率监测', '健康巡查'],
    other: ['房间整理', '衣物清洗', '陪同聊天', '户外活动', '文娱活动'],
  };
  
  const activeElders = elders.filter(e => e.status === 'active');
  
  activeElders.forEach(elder => {
    const dailyTaskCount = 3 + Math.floor(Math.random() * 5);
    
    for (let i = 0; i < dailyTaskCount; i++) {
      const type = taskTypes[Math.floor(Math.random() * taskTypes.length)];
      const titles = taskTitles[type];
      const title = titles[Math.floor(Math.random() * titles.length)];
      
      const hour = 7 + Math.floor(Math.random() * 14);
      const minute = [0, 15, 30, 45][Math.floor(Math.random() * 4)];
      
      const priorities: CareTask['priority'][] = ['low', 'medium', 'high', 'urgent'];
      const priorityWeights = [0.3, 0.4, 0.2, 0.1];
      
      let priority: CareTask['priority'] = 'medium';
      const rand = Math.random();
      let cumulative = 0;
      for (let j = 0; j < priorities.length; j++) {
        cumulative += priorityWeights[j];
        if (rand < cumulative) {
          priority = priorities[j];
          break;
        }
      }
      
      tasks.push({
        id: generateId(),
        title,
        description: `为${elder.name}进行${title}`,
        type,
        elderId: elder.id,
        elderName: elder.name,
        scheduledTime: generateTime(hour, minute),
        completed: Math.random() < 0.4,
        completedAt: null,
        completedBy: null,
        priority,
        recurring: Math.random() < 0.7,
        recurringDays: [1, 2, 3, 4, 5, 6, 0],
        notes: '',
        createdAt: new Date().toISOString(),
        updatedAt: new Date().toISOString(),
      });
    }
  });
  
  // 设置已完成任务的完成时间
  tasks.filter(t => t.completed).forEach(task => {
    task.completedAt = new Date().toISOString();
    task.completedBy = '张护士';
  });
  
  return tasks;
};

// 生成设备预警
export const generateDeviceAlerts = (rooms: Room[]): DeviceAlert[] => {
  const alerts: DeviceAlert[] = [];
  const deviceTypes: DeviceAlert['deviceType'][] = ['bed_sensor', 'emergency_button', 'camera', 'door_sensor', 'wearable'];
  const deviceNames: Record<DeviceAlert['deviceType'], string[]> = {
    bed_sensor: ['智能床垫传感器', '床离床感应器', '睡眠监测仪'],
    emergency_button: ['紧急呼叫按钮', '拉绳报警器', '床头呼叫器'],
    camera: ['房间监控摄像头', '走廊摄像头', '公共区域摄像头'],
    door_sensor: ['门窗磁感应器', '房门开关监测器'],
    wearable: ['智能手环', '定位胸卡', '跌倒检测器'],
  };
  const alertTypes: DeviceAlert['alertType'][] = ['offline', 'low_battery', 'abnormal', 'emergency'];
  
  const alertCount = 3 + Math.floor(Math.random() * 8);
  
  for (let i = 0; i < alertCount; i++) {
    const deviceType = deviceTypes[Math.floor(Math.random() * deviceTypes.length)];
    const names = deviceNames[deviceType];
    const deviceName = names[Math.floor(Math.random() * names.length)];
    const room = rooms[Math.floor(Math.random() * rooms.length)];
    const alertType = alertTypes[Math.floor(Math.random() * alertTypes.length)];
    
    const messages: Record<DeviceAlert['alertType'], string[]> = {
      offline: ['设备离线', '连接中断', '信号丢失', '通信故障'],
      low_battery: ['电量低于20%', '电量不足', '需要更换电池', '电量低警告'],
      abnormal: ['数据异常', '检测到异常活动', '传感器故障', '读数异常'],
      emergency: ['紧急呼叫触发', '跌倒检测报警', 'SOS按钮按下', '紧急情况'],
    };
    
    const message = messages[alertType][Math.floor(Math.random() * messages[alertType].length)];
    
    const statuses: DeviceAlert['status'][] = ['active', 'resolved', 'ignored'];
    const statusWeights = [0.5, 0.4, 0.1];
    
    let status: DeviceAlert['status'] = 'active';
    const rand = Math.random();
    let cumulative = 0;
    for (let j = 0; j < statuses.length; j++) {
      cumulative += statusWeights[j];
      if (rand < cumulative) {
        status = statuses[j];
        break;
      }
    }
    
    alerts.push({
      id: generateId(),
      deviceName,
      deviceType,
      location: `${room.floor}楼${room.roomNumber}房间`,
      roomId: room.id,
      alertType,
      message,
      status,
      createdAt: new Date(Date.now() - Math.random() * 86400000 * 3).toISOString(),
      resolvedAt: status === 'resolved' ? new Date().toISOString() : null,
      resolvedBy: status === 'resolved' ? '李工程师' : null,
    });
  }
  
  return alerts;
};

// 生成所有初始数据
export const generateInitialData = () => {
  const elders = generateElders(25);
  const { rooms, beds } = generateRoomsAndBeds();
  assignEldersToBeds(elders, rooms, beds);
  const careTasks = generateCareTasks(elders);
  const deviceAlerts = generateDeviceAlerts(rooms);
  
  return {
    elders,
    rooms,
    beds,
    careTasks,
    deviceAlerts,
  };
};
