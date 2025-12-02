import { Route, Routes, Link } from "react-router-dom";
import { MainLayout } from "@/components/MainLayout";
import Home from "@/pages/Home";
import Marketplace from "@/pages/Marketplace";
import Founder from "@/pages/Founder";
import Community from "@/pages/Community";
import Team from "@/pages/Team";
import AdminDashboard from "@/pages/admin/AdminDashboard";
import InventoryManager from "@/pages/admin/InventoryManager";
import ContentPlanner from "@/pages/admin/ContentPlanner";
import PeopleManager from "@/pages/admin/PeopleManager";
import AdminLogin from "@/pages/admin/AdminLogin";
import AdminProtectedLayout from "@/pages/admin/AdminProtectedLayout";

export default function App() {
  return (
    <Routes>
      <Route element={<MainLayout />}>
        <Route index element={<Home />} />
        <Route path="marketplace" element={<Marketplace />} />
        <Route path="founder" element={<Founder />} />
        <Route path="community" element={<Community />} />
        <Route path="team" element={<Team />} />
        <Route path="admin/login" element={<AdminLogin />} />
      </Route>
      <Route path="admin" element={<AdminProtectedLayout />}>
        <Route index element={<AdminDashboard />} />
        <Route path="inventory" element={<InventoryManager />} />
        <Route path="content" element={<ContentPlanner />} />
        <Route path="people" element={<PeopleManager />} />
      </Route>
      <Route
        path="*"
        element={
          <div style={{ padding: "2rem", textAlign: "center" }}>
            <h1>Page not found</h1>
            <p>Return to the marketplace or admin console using the navigation above.</p>
            <Link to="/">Go home</Link>
          </div>
        }
      />
    </Routes>
  );
}
