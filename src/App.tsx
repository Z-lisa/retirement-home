import { BrowserRouter, Routes, Route } from 'react-router-dom';
import { useEffect } from 'react';
import { useAppStore } from '@/store';
import Layout from '@/components/Layout';
import Dashboard from '@/pages/Dashboard';
import ElderList from '@/pages/ElderList';
import ElderDetail from '@/pages/ElderDetail';
import ElderForm from '@/pages/ElderForm';
import NursingTasks from '@/pages/NursingTasks';
import RoomManagement from '@/pages/RoomManagement';

function App() {
  const { initStore, initialized } = useAppStore();

  useEffect(() => {
    if (!initialized) {
      initStore();
    }
  }, [initialized, initStore]);

  if (!initialized) {
    return (
      <div className="min-h-screen bg-elder-bg flex items-center justify-center">
        <div className="text-center">
          <div className="text-6xl mb-4">🏥</div>
          <p className="text-elder-xl text-gray-600">正在加载数据...</p>
        </div>
      </div>
    );
  }

  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Layout />}>
          <Route index element={<Dashboard />} />
          <Route path="elders" element={<ElderList />} />
          <Route path="elders/new" element={<ElderForm />} />
          <Route path="elders/:id" element={<ElderDetail />} />
          <Route path="elders/:id/edit" element={<ElderForm />} />
          <Route path="nursing" element={<NursingTasks />} />
          <Route path="rooms" element={<RoomManagement />} />
        </Route>
      </Routes>
    </BrowserRouter>
  );
}

export default App;
