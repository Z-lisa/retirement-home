import { Routes, Route } from 'react-router-dom';
import Layout from './components/Layout';
import Dashboard from './pages/Dashboard';
import Elders from './pages/Elders';
import CareTasks from './pages/CareTasks';
import Rooms from './pages/Rooms';
import { useAppStore } from './store';
import { useEffect } from 'react';

function App() {
  const { initializeData } = useAppStore();

  useEffect(() => {
    initializeData();
  }, [initializeData]);

  return (
    <Routes>
      <Route path="/" element={<Layout />}>
        <Route index element={<Dashboard />} />
        <Route path="elders" element={<Elders />} />
        <Route path="care" element={<CareTasks />} />
        <Route path="rooms" element={<Rooms />} />
      </Route>
    </Routes>
  );
}

export default App;
