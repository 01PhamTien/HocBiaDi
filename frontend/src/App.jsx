import { Route, Routes } from "react-router-dom";
import MainLayout from "./app/layout/MainLayout";

import DashboardPage from "./pages/DashboardPage";
import CrowdsalePage from "./pages/CrowdsalePage";
import ProjectsPage from "./pages/ProjectsPage";
import VotingPage from "./pages/VotingPage";
import TreasuryPage from "./pages/TreasuryPage";
import AdminPage from "./pages/AdminPage";
import AboutPage from "./pages/AboutPage";


import AdminRoute from "./components/auth/AdminRoute";

function App() {
  return (
    <MainLayout>
      <Routes>
        <Route path="/" element={<DashboardPage />} />
        <Route path="/crowdsale" element={<CrowdsalePage />} />
        <Route path="/projects" element={<ProjectsPage />} />
        <Route path="/voting" element={<VotingPage />} />
        <Route path="/treasury" element={<TreasuryPage />} />
        <Route path="/about" element={<AboutPage />} />
        <Route
          path="/admin"
          element={
            <AdminRoute>
              <AdminPage />
            </AdminRoute>
          }
        />      
        </Routes>
    </MainLayout>
  );
}

export default App;