import { Route } from "react-router-dom";
import { ROUTES } from "./utils/constants";
import PublicLayout from "./layouts/PublicLayout";
import Home from "./pages/Home";
import CitizenDashboard from "./features/citizenDashboard/CitizenDashboard";
import SafetyGuide from "./pages/SafetyGuide";
import Analytics from "./pages/Analytics";
import Farmers from "./pages/Farmers";
import Weather from "./pages/Weather";
import Learn from "./pages/Learn";
import About from "./pages/About";
import Contact from "./pages/Contact";
import AdminControlPanel from "./pages/AdminControlPanel";
import ProtectedRoute from "./components/ProtectedRoute";

const AppRoutes = (
  <>
    <Route element={<PublicLayout />}>
      <Route path={ROUTES.HOME} element={<Home />} />
      <Route path={ROUTES.DASHBOARD} element={<CitizenDashboard />} />
      <Route path="/safety-guide" element={<SafetyGuide />} />
      <Route path="/analytics" element={<Analytics />} />
      <Route path={ROUTES.WEATHER} element={<Weather />} />
      <Route path={ROUTES.FARMERS} element={<Farmers />} />
      <Route path={ROUTES.LEARN} element={<Learn />} />
      <Route path={ROUTES.ABOUT} element={<About />} />
      <Route path={ROUTES.CONTACT} element={<Contact />} />
      <Route path="/satellite" element={<Home />} />
      <Route path="/live-map" element={<Home />} />
      <Route path="/reports" element={<Home />} />
      <Route path="/login" element={<Home />} />
      <Route path="/register" element={<Home />} />
    </Route>

    <Route path={ROUTES.ADMIN_PANEL} element={<AdminControlPanel />} />
  </>
);

export default AppRoutes;
