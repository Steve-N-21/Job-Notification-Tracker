import { Routes, Route } from 'react-router-dom';
import Layout from './components/Layout';
import LandingPage from './pages/LandingPage';
import Settings from './pages/Settings';
import Dashboard from './pages/Dashboard';
import Saved from './pages/Saved';
import Digest from './pages/Digest';
import Proof from './pages/Proof';
import PlaceholderPage from './pages/PlaceholderPage';
import TestChecklist from './pages/TestChecklist';
import Ship from './pages/Ship';

function App() {
  return (
    <Routes>
      <Route path="/" element={<Layout />}>
        <Route index element={<LandingPage />} />
        <Route path="dashboard" element={<Dashboard />} />
        <Route path="saved" element={<Saved />} />
        <Route path="digest" element={<Digest />} />
        <Route path="settings" element={<Settings />} />
        <Route path="proof" element={<Proof />} />
        <Route path="jt/07-test" element={<TestChecklist />} />
        <Route path="jt/08-ship" element={<Ship />} />
        <Route path="*" element={<PlaceholderPage title="404 Not Found" />} />
      </Route>
    </Routes>
  );
}

export default App;
