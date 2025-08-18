import { BrowserRouter, Routes, Route } from 'react-router-dom';

import Header from './components/layout/Header';
import Footer from './components/layout/Footer';
import AlertBar from './components/AlertBar';

import HomePage from './pages/HomePage';
import OperationsListPage from './pages/OperationsListPage';
import TreasurePage from './pages/TreasurePage';
import NotFoundPage from './pages/NotFoundPage';
import MetricsPage from './pages/MetricsPage';

import '@csstools/normalize.css';
import './App.scss';

const App = () => {
  return (
    <BrowserRouter>
      <Header title="Gestion financière" logo="assets/logo.png" />
      <AlertBar />
      <Routes>
        <Route path="/" element={<HomePage />} />
        <Route path="/operations" element={<OperationsListPage />} />
        <Route path="/treasury" element={<TreasurePage />} />
        <Route path="/metrics" element={<MetricsPage />} />
        <Route
          path="*"
          element={<NotFoundPage />}
        />
      </Routes>
      <Footer />
    </BrowserRouter>
  );
};

export default App;
