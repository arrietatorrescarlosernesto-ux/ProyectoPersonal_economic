import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import AppLayout from "@/components/layout/AppLayout";
import { useTheme } from "@/hooks/useTheme";
import ContagioPage from "@/pages/Contagio/ContagioPage";
import DashboardPage from "@/pages/Dashboard/DashboardPage";
import FraudePage from "@/pages/Fraude/FraudePage";
import Home from "@/pages/Home";
import PaisesPage from "@/pages/Paises/PaisesPage";

export default function App() {
  useTheme();

  return (
    <Router>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route element={<AppLayout />}>
          <Route path="/dashboard" element={<DashboardPage />} />
          <Route path="/contagio" element={<ContagioPage />} />
          <Route path="/fraude" element={<FraudePage />} />
          <Route path="/paises" element={<PaisesPage />} />
        </Route>
      </Routes>
    </Router>
  );
}
