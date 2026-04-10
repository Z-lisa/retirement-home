import { useParams, Link } from 'react-router-dom';
import { useAppStore } from '@/store';

const statusLabels: Record<string, string> = {
  active: '在住',
  hospitalized: '住院',
  discharged: '已出院',
};

const statusColors: Record<string, string> = {
  active: 'elder-badge-success',
  hospitalized: 'elder-badge-warning',
  discharged: 'elder-badge-info',
};

const mobilityLabels: Record<string, string> = {
  independent: '自理',
  assisted: '半护理',
  bedridden: '全护理',
};

const consciousnessLabels: Record<string, string> = {
  alert: '清醒',
  confused: '意识模糊',
  unconscious: '昏迷',
};

export default function ElderDetail() {
  const { id } = useParams<{ id: string }>();
  const { getElderById, getRoomById, getTasksByElderId } = useAppStore();
  
  const elder = getElderById(id || '');
  const room = elder ? getRoomById(elder.roomId) : undefined;
  const tasks = elder ? getTasksByElderId(elder.id).slice(0, 5) : [];

  if (!elder) {
    return (
      <div className="elder-card text-center py-12">
        <p className="text-elder-xl text-gray-500">未找到该长者信息</p>
        <Link to="/elders" className="mt-4 inline-block elder-btn elder-btn-primary">
          返回列表
        </Link>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-4">
          <Link to="/elders" className="text-elder-lg text-gray-500 hover:text-gray-700">
            ← 返回列表
          </Link>
          <h1 className="text-elder-2xl font-bold text-gray-800">{elder.name} 的档案</h1>
        </div>
        <div className="flex gap-4">
          <Link to={`/elders/${elder.id}/edit`} className="elder-btn elder-btn-primary">
            编辑信息
          </Link>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2 space-y-6">
          <div className="elder-card">
            <h2 className="text-elder-xl font-bold text-gray-800 mb-6">基本信息</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="flex items-center gap-4">
                <div className="w-24 h-24 bg-primary-100 rounded-full flex items-center justify-center text-5xl">
                  {elder.gender === 'male' ? '👴' : '👵'}
                </div>
                <div>
                  <h3 className="text-elder-2xl font-bold text-gray-800">{elder.name}</h3>
                  <p className="text-elder-lg text-gray-500">
                    {elder.gender === 'male' ? '男' : '女'} | {elder.age}岁
                  </p>
                  <span className={`elder-badge mt-2 ${statusColors[elder.status]}`}>
                    {statusLabels[elder.status]}
                  </span>
                </div>
              </div>

              <div className="space-y-3">
                <div className="flex justify-between text-elder-base">
                  <span className="text-gray-500">身份证号</span>
                  <span className="font-medium text-gray-800">{elder.idCard}</span>
                </div>
                <div className="flex justify-between text-elder-base">
                  <span className="text-gray-500">联系电话</span>
                  <span className="font-medium text-gray-800">{elder.phone}</span>
                </div>
                <div className="flex justify-between text-elder-base">
                  <span className="text-gray-500">紧急联系人</span>
                  <span className="font-medium text-gray-800">{elder.emergencyContact}</span>
                </div>
                <div className="flex justify-between text-elder-base">
                  <span className="text-gray-500">紧急联系电话</span>
                  <span className="font-medium text-gray-800">{elder.emergencyPhone}</span>
                </div>
              </div>
            </div>

            <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mt-6 pt-6 border-t border-gray-200">
              <div className="text-center p-4 bg-gray-50 rounded-lg">
                <p className="text-elder-base text-gray-500">身高</p>
                <p className="text-elder-xl font-bold text-gray-800 mt-1">{elder.height}cm</p>
              </div>
              <div className="text-center p-4 bg-gray-50 rounded-lg">
                <p className="text-elder-base text-gray-500">体重</p>
                <p className="text-elder-xl font-bold text-gray-800 mt-1">{elder.weight}kg</p>
              </div>
              <div className="text-center p-4 bg-gray-50 rounded-lg">
                <p className="text-elder-base text-gray-500">血型</p>
                <p className="text-elder-xl font-bold text-gray-800 mt-1">{elder.bloodType}型</p>
              </div>
              <div className="text-center p-4 bg-gray-50 rounded-lg">
                <p className="text-elder-base text-gray-500">入住日期</p>
                <p className="text-elder-xl font-bold text-gray-800 mt-1">{elder.checkInDate}</p>
              </div>
            </div>
          </div>

          <div className="elder-card">
            <h2 className="text-elder-xl font-bold text-gray-800 mb-6">健康状况</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="space-y-4">
                <div className="p-4 bg-red-50 rounded-lg">
                  <p className="text-elder-base text-gray-500">血压</p>
                  <p className="text-elder-xl font-bold text-red-700 mt-1">
                    {elder.healthStatus.bloodPressure.systolic}/{elder.healthStatus.bloodPressure.diastolic} mmHg
                  </p>
                </div>
                <div className="p-4 bg-purple-50 rounded-lg">
                  <p className="text-elder-base text-gray-500">心率</p>
                  <p className="text-elder-xl font-bold text-purple-700 mt-1">
                    {elder.healthStatus.heartRate} 次/分
                  </p>
                </div>
              </div>
              <div className="space-y-4">
                <div className="p-4 bg-blue-50 rounded-lg">
                  <p className="text-elder-base text-gray-500">血糖</p>
                  <p className="text-elder-xl font-bold text-blue-700 mt-1">
                    {elder.healthStatus.bloodSugar.toFixed(1)} mmol/L
                  </p>
                </div>
                <div className="p-4 bg-green-50 rounded-lg">
                  <p className="text-elder-base text-gray-500">体温</p>
                  <p className="text-elder-xl font-bold text-green-700 mt-1">
                    {elder.healthStatus.temperature.toFixed(1)} °C
                  </p>
                </div>
              </div>
            </div>

            <div className="grid grid-cols-2 gap-4 mt-6 pt-6 border-t border-gray-200">
              <div className="flex justify-between text-elder-base">
                <span className="text-gray-500">行动能力</span>
                <span className="font-medium text-gray-800">
                  {mobilityLabels[elder.healthStatus.mobility]}
                </span>
              </div>
              <div className="flex justify-between text-elder-base">
                <span className="text-gray-500">意识状态</span>
                <span className="font-medium text-gray-800">
                  {consciousnessLabels[elder.healthStatus.consciousness]}
                </span>
              </div>
              <div className="flex justify-between text-elder-base col-span-2">
                <span className="text-gray-500">上次体检</span>
                <span className="font-medium text-gray-800">
                  {elder.healthStatus.lastCheckup}
                </span>
              </div>
            </div>
          </div>

          <div className="elder-card">
            <h2 className="text-elder-xl font-bold text-gray-800 mb-4">用药情况</h2>
            {elder.medications.length === 0 ? (
              <p className="text-elder-base text-gray-500">暂无用药记录</p>
            ) : (
              <div className="space-y-4">
                {elder.medications.map((med, index) => (
                  <div key={index} className="p-4 bg-blue-50 rounded-lg">
                    <div className="flex justify-between items-start">
                      <div>
                        <p className="text-elder-lg font-bold text-gray-800">{med.name}</p>
                        <p className="text-elder-base text-gray-600">
                          剂量: {med.dosage} | {med.frequency}
                        </p>
                      </div>
                      <div className="flex flex-wrap gap-2">
                        {med.time.map((t, i) => (
                          <span key={i} className="elder-badge elder-badge-info">
                            {t}
                          </span>
                        ))}
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>

        <div className="space-y-6">
          <div className="elder-card">
            <h2 className="text-elder-xl font-bold text-gray-800 mb-4">房间信息</h2>
            {room ? (
              <div className="space-y-4">
                <div className="p-4 bg-primary-50 rounded-lg text-center">
                  <p className="text-elder-base text-gray-500">房间号</p>
                  <p className="text-elder-2xl font-bold text-primary-700 mt-1">
                    {room.roomNumber}
                  </p>
                </div>
                <div className="flex justify-between text-elder-base">
                  <span className="text-gray-500">楼层</span>
                  <span className="font-medium text-gray-800">{room.floor}楼</span>
                </div>
                <div className="flex justify-between text-elder-base">
                  <span className="text-gray-500">房型</span>
                  <span className="font-medium text-gray-800">
                    {room.type === 'single' ? '单人间' : room.type === 'double' ? '双人间' : '三人间'}
                  </span>
                </div>
                <div className="flex justify-between text-elder-base">
                  <span className="text-gray-500">月费</span>
                  <span className="font-medium text-gray-800">¥{room.monthlyFee}</span>
                </div>
                <div>
                  <p className="text-elder-base text-gray-500 mb-2">设施</p>
                  <div className="flex flex-wrap gap-2">
                    {room.facilities.map((facility, index) => (
                      <span key={index} className="elder-badge elder-badge-info">
                        {facility}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            ) : (
              <p className="text-elder-base text-gray-500">暂未分配房间</p>
            )}
          </div>

          <div className="elder-card">
            <h2 className="text-elder-xl font-bold text-gray-800 mb-4">慢性病史</h2>
            {elder.chronicDiseases.length === 0 ? (
              <p className="text-elder-base text-gray-500">暂无慢性病史</p>
            ) : (
              <div className="flex flex-wrap gap-2">
                {elder.chronicDiseases.map((disease, index) => (
                  <span key={index} className="elder-badge elder-badge-warning">
                    {disease}
                  </span>
                ))}
              </div>
            )}
          </div>

          <div className="elder-card">
            <h2 className="text-elder-xl font-bold text-gray-800 mb-4">过敏史</h2>
            {elder.allergies.length === 0 ? (
              <p className="text-elder-base text-gray-500">暂无过敏史</p>
            ) : (
              <div className="flex flex-wrap gap-2">
                {elder.allergies.map((allergy, index) => (
                  <span key={index} className="elder-badge elder-badge-danger">
                    {allergy}
                  </span>
                ))}
              </div>
            )}
          </div>

          <div className="elder-card">
            <h2 className="text-elder-xl font-bold text-gray-800 mb-4">近期护理任务</h2>
            {tasks.length === 0 ? (
              <p className="text-elder-base text-gray-500">暂无护理任务</p>
            ) : (
              <div className="space-y-3">
                {tasks.map((task) => (
                  <div
                    key={task.id}
                    className={`p-3 rounded-lg ${
                      task.status === 'completed' ? 'bg-green-50' : 'bg-gray-50'
                    }`}
                  >
                    <p className="text-elder-base font-medium text-gray-800">{task.title}</p>
                    <p className="text-elder-base text-gray-500">
                      {task.date} {task.scheduledTime}
                    </p>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
