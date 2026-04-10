import { useState, useEffect } from 'react';
import { useParams, useNavigate, Link } from 'react-router-dom';
import { useAppStore } from '@/store';
import { Elder } from '@/types';

const generateId = () => Math.random().toString(36).substring(2, 11);

const chronicDiseaseOptions = [
  '高血压', '糖尿病', '冠心病', '脑梗塞后遗症', '帕金森病',
  '老年痴呆', '慢性支气管炎', '骨质疏松', '关节炎', '白内障'
];

const allergyOptions = ['青霉素', '磺胺类', '海鲜', '花粉', '无'];

export default function ElderForm() {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const { getElderById, addElder, updateElder, rooms } = useAppStore();
  
  const isEdit = Boolean(id);
  const existingElder = id ? getElderById(id) : undefined;

  const [formData, setFormData] = useState({
    name: '',
    gender: 'male' as 'male' | 'female',
    age: 70,
    height: 165,
    weight: 60,
    bloodType: 'A' as 'A' | 'B' | 'AB' | 'O',
    idCard: '',
    phone: '',
    emergencyContact: '',
    emergencyPhone: '',
    roomId: '',
    bedId: '',
    checkInDate: new Date().toISOString().split('T')[0],
    status: 'active' as 'active' | 'hospitalized' | 'discharged',
    chronicDiseases: [] as string[],
    allergies: [] as string[],
    bloodPressureSystolic: 120,
    bloodPressureDiastolic: 80,
    heartRate: 75,
    bloodSugar: 5.5,
    temperature: 36.5,
    mobility: 'independent' as 'independent' | 'assisted' | 'bedridden',
    consciousness: 'alert' as 'alert' | 'confused' | 'unconscious',
  });

  const [errors, setErrors] = useState<Record<string, string>>({});

  useEffect(() => {
    if (existingElder) {
      setFormData({
        name: existingElder.name,
        gender: existingElder.gender,
        age: existingElder.age,
        height: existingElder.height,
        weight: existingElder.weight,
        bloodType: existingElder.bloodType,
        idCard: existingElder.idCard,
        phone: existingElder.phone,
        emergencyContact: existingElder.emergencyContact,
        emergencyPhone: existingElder.emergencyPhone,
        roomId: existingElder.roomId,
        bedId: existingElder.bedId,
        checkInDate: existingElder.checkInDate,
        status: existingElder.status,
        chronicDiseases: existingElder.chronicDiseases,
        allergies: existingElder.allergies,
        bloodPressureSystolic: existingElder.healthStatus.bloodPressure.systolic,
        bloodPressureDiastolic: existingElder.healthStatus.bloodPressure.diastolic,
        heartRate: existingElder.healthStatus.heartRate,
        bloodSugar: existingElder.healthStatus.bloodSugar,
        temperature: existingElder.healthStatus.temperature,
        mobility: existingElder.healthStatus.mobility,
        consciousness: existingElder.healthStatus.consciousness,
      });
    }
  }, [existingElder]);

  const availableRooms = rooms.filter(
    (r) => r.status === 'available' || r.beds.some((b) => b.status === 'available')
  );

  const selectedRoom = rooms.find((r) => r.id === formData.roomId);
  const availableBeds = selectedRoom?.beds.filter(
    (b) => b.status === 'available' || b.id === formData.bedId
  ) || [];

  const validate = () => {
    const newErrors: Record<string, string> = {};
    
    if (!formData.name.trim()) {
      newErrors.name = '请输入姓名';
    }
    if (!formData.idCard.trim()) {
      newErrors.idCard = '请输入身份证号';
    }
    if (!formData.phone.trim()) {
      newErrors.phone = '请输入联系电话';
    }
    if (!formData.emergencyContact.trim()) {
      newErrors.emergencyContact = '请输入紧急联系人';
    }
    if (!formData.emergencyPhone.trim()) {
      newErrors.emergencyPhone = '请输入紧急联系电话';
    }
    
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!validate()) return;

    const elderData: Elder = {
      id: isEdit ? id! : generateId(),
      name: formData.name,
      gender: formData.gender,
      age: formData.age,
      height: formData.height,
      weight: formData.weight,
      bloodType: formData.bloodType,
      idCard: formData.idCard,
      phone: formData.phone,
      emergencyContact: formData.emergencyContact,
      emergencyPhone: formData.emergencyPhone,
      roomId: formData.roomId,
      bedId: formData.bedId,
      checkInDate: formData.checkInDate,
      status: formData.status,
      chronicDiseases: formData.chronicDiseases,
      allergies: formData.allergies,
      healthStatus: {
        bloodPressure: {
          systolic: formData.bloodPressureSystolic,
          diastolic: formData.bloodPressureDiastolic,
        },
        heartRate: formData.heartRate,
        bloodSugar: formData.bloodSugar,
        temperature: formData.temperature,
        mobility: formData.mobility,
        consciousness: formData.consciousness,
        lastCheckup: new Date().toISOString().split('T')[0],
      },
      medications: existingElder?.medications || [],
      createdAt: existingElder?.createdAt || new Date().toISOString(),
      updatedAt: new Date().toISOString(),
    };

    if (isEdit) {
      updateElder(id!, elderData);
    } else {
      addElder(elderData);
    }

    navigate(`/elders/${elderData.id}`);
  };

  const toggleArrayItem = (field: 'chronicDiseases' | 'allergies', item: string) => {
    setFormData((prev) => ({
      ...prev,
      [field]: prev[field].includes(item)
        ? prev[field].filter((i) => i !== item)
        : [...prev[field], item],
    }));
  };

  return (
    <div className="space-y-6">
      <div className="flex items-center gap-4">
        <Link to={isEdit ? `/elders/${id}` : '/elders'} className="text-elder-lg text-gray-500 hover:text-gray-700">
          ← 返回
        </Link>
        <h1 className="text-elder-2xl font-bold text-gray-800">
          {isEdit ? '编辑长者信息' : '新增长者'}
        </h1>
      </div>

      <form onSubmit={handleSubmit} className="space-y-6">
        <div className="elder-card">
          <h2 className="text-elder-xl font-bold text-gray-800 mb-6">基本信息</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div>
              <label className="elder-label">姓名 *</label>
              <input
                type="text"
                value={formData.name}
                onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                className={`elder-input ${errors.name ? 'border-red-500' : ''}`}
              />
              {errors.name && <p className="text-red-500 text-base mt-1">{errors.name}</p>}
            </div>

            <div>
              <label className="elder-label">性别</label>
              <div className="flex gap-4">
                <button
                  type="button"
                  onClick={() => setFormData({ ...formData, gender: 'male' })}
                  className={`flex-1 py-3 rounded-lg text-elder-base font-medium transition-all ${
                    formData.gender === 'male'
                      ? 'bg-primary-600 text-white'
                      : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                  }`}
                >
                  男
                </button>
                <button
                  type="button"
                  onClick={() => setFormData({ ...formData, gender: 'female' })}
                  className={`flex-1 py-3 rounded-lg text-elder-base font-medium transition-all ${
                    formData.gender === 'female'
                      ? 'bg-primary-600 text-white'
                      : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                  }`}
                >
                  女
                </button>
              </div>
            </div>

            <div>
              <label className="elder-label">年龄</label>
              <input
                type="number"
                value={formData.age}
                onChange={(e) => setFormData({ ...formData, age: parseInt(e.target.value) || 0 })}
                className="elder-input"
              />
            </div>

            <div>
              <label className="elder-label">血型</label>
              <select
                value={formData.bloodType}
                onChange={(e) => setFormData({ ...formData, bloodType: e.target.value as 'A' | 'B' | 'AB' | 'O' })}
                className="elder-input"
              >
                <option value="A">A型</option>
                <option value="B">B型</option>
                <option value="AB">AB型</option>
                <option value="O">O型</option>
              </select>
            </div>

            <div>
              <label className="elder-label">身高 (cm)</label>
              <input
                type="number"
                value={formData.height}
                onChange={(e) => setFormData({ ...formData, height: parseInt(e.target.value) || 0 })}
                className="elder-input"
              />
            </div>

            <div>
              <label className="elder-label">体重 (kg)</label>
              <input
                type="number"
                value={formData.weight}
                onChange={(e) => setFormData({ ...formData, weight: parseInt(e.target.value) || 0 })}
                className="elder-input"
              />
            </div>

            <div>
              <label className="elder-label">身份证号 *</label>
              <input
                type="text"
                value={formData.idCard}
                onChange={(e) => setFormData({ ...formData, idCard: e.target.value })}
                className={`elder-input ${errors.idCard ? 'border-red-500' : ''}`}
              />
              {errors.idCard && <p className="text-red-500 text-base mt-1">{errors.idCard}</p>}
            </div>

            <div>
              <label className="elder-label">联系电话 *</label>
              <input
                type="text"
                value={formData.phone}
                onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                className={`elder-input ${errors.phone ? 'border-red-500' : ''}`}
              />
              {errors.phone && <p className="text-red-500 text-base mt-1">{errors.phone}</p>}
            </div>

            <div>
              <label className="elder-label">紧急联系人 *</label>
              <input
                type="text"
                value={formData.emergencyContact}
                onChange={(e) => setFormData({ ...formData, emergencyContact: e.target.value })}
                className={`elder-input ${errors.emergencyContact ? 'border-red-500' : ''}`}
              />
              {errors.emergencyContact && <p className="text-red-500 text-base mt-1">{errors.emergencyContact}</p>}
            </div>

            <div>
              <label className="elder-label">紧急联系电话 *</label>
              <input
                type="text"
                value={formData.emergencyPhone}
                onChange={(e) => setFormData({ ...formData, emergencyPhone: e.target.value })}
                className={`elder-input ${errors.emergencyPhone ? 'border-red-500' : ''}`}
              />
              {errors.emergencyPhone && <p className="text-red-500 text-base mt-1">{errors.emergencyPhone}</p>}
            </div>

            <div>
              <label className="elder-label">入住日期</label>
              <input
                type="date"
                value={formData.checkInDate}
                onChange={(e) => setFormData({ ...formData, checkInDate: e.target.value })}
                className="elder-input"
              />
            </div>

            <div>
              <label className="elder-label">状态</label>
              <select
                value={formData.status}
                onChange={(e) => setFormData({ ...formData, status: e.target.value as 'active' | 'hospitalized' | 'discharged' })}
                className="elder-input"
              >
                <option value="active">在住</option>
                <option value="hospitalized">住院</option>
                <option value="discharged">已出院</option>
              </select>
            </div>
          </div>
        </div>

        <div className="elder-card">
          <h2 className="text-elder-xl font-bold text-gray-800 mb-6">房间分配</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div>
              <label className="elder-label">选择房间</label>
              <select
                value={formData.roomId}
                onChange={(e) => setFormData({ ...formData, roomId: e.target.value, bedId: '' })}
                className="elder-input"
              >
                <option value="">请选择房间</option>
                {availableRooms.map((room) => (
                  <option key={room.id} value={room.id}>
                    {room.roomNumber} - {room.type === 'single' ? '单人间' : room.type === 'double' ? '双人间' : '三人间'}
                  </option>
                ))}
              </select>
            </div>

            {formData.roomId && (
              <div>
                <label className="elder-label">选择床位</label>
                <select
                  value={formData.bedId}
                  onChange={(e) => setFormData({ ...formData, bedId: e.target.value })}
                  className="elder-input"
                >
                  <option value="">请选择床位</option>
                  {availableBeds.map((bed) => (
                    <option key={bed.id} value={bed.id}>
                      床位 {bed.number}
                    </option>
                  ))}
                </select>
              </div>
            )}
          </div>
        </div>

        <div className="elder-card">
          <h2 className="text-elder-xl font-bold text-gray-800 mb-6">健康状况</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div>
              <label className="elder-label">收缩压 (mmHg)</label>
              <input
                type="number"
                value={formData.bloodPressureSystolic}
                onChange={(e) => setFormData({ ...formData, bloodPressureSystolic: parseInt(e.target.value) || 0 })}
                className="elder-input"
              />
            </div>

            <div>
              <label className="elder-label">舒张压 (mmHg)</label>
              <input
                type="number"
                value={formData.bloodPressureDiastolic}
                onChange={(e) => setFormData({ ...formData, bloodPressureDiastolic: parseInt(e.target.value) || 0 })}
                className="elder-input"
              />
            </div>

            <div>
              <label className="elder-label">心率 (次/分)</label>
              <input
                type="number"
                value={formData.heartRate}
                onChange={(e) => setFormData({ ...formData, heartRate: parseInt(e.target.value) || 0 })}
                className="elder-input"
              />
            </div>

            <div>
              <label className="elder-label">血糖 (mmol/L)</label>
              <input
                type="number"
                step="0.1"
                value={formData.bloodSugar}
                onChange={(e) => setFormData({ ...formData, bloodSugar: parseFloat(e.target.value) || 0 })}
                className="elder-input"
              />
            </div>

            <div>
              <label className="elder-label">体温 (°C)</label>
              <input
                type="number"
                step="0.1"
                value={formData.temperature}
                onChange={(e) => setFormData({ ...formData, temperature: parseFloat(e.target.value) || 0 })}
                className="elder-input"
              />
            </div>

            <div>
              <label className="elder-label">行动能力</label>
              <select
                value={formData.mobility}
                onChange={(e) => setFormData({ ...formData, mobility: e.target.value as 'independent' | 'assisted' | 'bedridden' })}
                className="elder-input"
              >
                <option value="independent">自理</option>
                <option value="assisted">半护理</option>
                <option value="bedridden">全护理</option>
              </select>
            </div>

            <div>
              <label className="elder-label">意识状态</label>
              <select
                value={formData.consciousness}
                onChange={(e) => setFormData({ ...formData, consciousness: e.target.value as 'alert' | 'confused' | 'unconscious' })}
                className="elder-input"
              >
                <option value="alert">清醒</option>
                <option value="confused">意识模糊</option>
                <option value="unconscious">昏迷</option>
              </select>
            </div>
          </div>
        </div>

        <div className="elder-card">
          <h2 className="text-elder-xl font-bold text-gray-800 mb-4">慢性病史</h2>
          <div className="flex flex-wrap gap-3">
            {chronicDiseaseOptions.map((disease) => (
              <button
                key={disease}
                type="button"
                onClick={() => toggleArrayItem('chronicDiseases', disease)}
                className={`px-4 py-2 rounded-lg text-elder-base font-medium transition-all ${
                  formData.chronicDiseases.includes(disease)
                    ? 'bg-primary-600 text-white'
                    : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                }`}
              >
                {disease}
              </button>
            ))}
          </div>
        </div>

        <div className="elder-card">
          <h2 className="text-elder-xl font-bold text-gray-800 mb-4">过敏史</h2>
          <div className="flex flex-wrap gap-3">
            {allergyOptions.map((allergy) => (
              <button
                key={allergy}
                type="button"
                onClick={() => toggleArrayItem('allergies', allergy)}
                className={`px-4 py-2 rounded-lg text-elder-base font-medium transition-all ${
                  formData.allergies.includes(allergy)
                    ? 'bg-red-600 text-white'
                    : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                }`}
              >
                {allergy}
              </button>
            ))}
          </div>
        </div>

        <div className="flex gap-4">
          <button type="submit" className="flex-1 elder-btn elder-btn-primary">
            {isEdit ? '保存修改' : '创建长者档案'}
          </button>
          <Link
            to={isEdit ? `/elders/${id}` : '/elders'}
            className="flex-1 elder-btn bg-gray-100 text-gray-700 hover:bg-gray-200 text-center"
          >
            取消
          </Link>
        </div>
      </form>
    </div>
  );
}
