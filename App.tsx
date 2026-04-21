
import React from 'react';
import { HashRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import Layout from './components/Layout';
import Home from './pages/Home';
import DonorDashboard from './pages/DonorDashboard';
import SafetySystem from './pages/SafetySystem';
import HospitalPortal from './pages/HospitalPortal';
import OrganCenterPortal from './pages/OrganCenterPortal';
import FAQ from './pages/FAQ';
import Contact from './pages/Contact';
import Auth from './pages/Auth';
import MLInsights from './pages/MLInsights';

const App: React.FC = () => {
  return (
    <Router>
      <Layout>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/dashboard" element={<DonorDashboard />} />
          <Route path="/safety" element={<SafetySystem />} />
          <Route path="/ml-insights" element={<MLInsights />} />
          <Route path="/hospital-portal" element={<HospitalPortal />} />
          <Route path="/organ-center" element={<OrganCenterPortal />} />
          <Route path="/faq" element={<FAQ />} />
          <Route path="/contact" element={<Contact />} />
          <Route path="/auth" element={<Auth />} />
          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
      </Layout>
    </Router>
  );
};

export default App;
