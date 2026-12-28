import Home from "./pages/Home";
import Layout from "./components/layout/Layout";
import { Routes, Route } from "react-router-dom";
import NotFound from "./pages/NotFound";
import Login from "./pages/Login";
import Register from "./pages/Register";
import { api } from "./api/client";
import { useEffect } from "react";
import Dashboard from "./pages/Dashboard";
import GuestRoute from "./routes/GuestRoute";
import ProtectedRoute from "./routes/ProtectedRoute";
import Students from "./pages/Students";
import RoleRoute from "./routes/RoleRoute";
import AdminUsers from "./pages/AdminUsers";

import { lazy,Suspense } from "react";
const Profile = lazy(()=> import("./pages/Profile"))
const Courses = lazy(()=> import("./pages/Courses"))
import ForgotPassword from "./pages/ForgotPassword";
import ResetPassword from "./pages/ResetPassword";
export default function App() {
  useEffect(() => {
    api("/health").then(console.log).catch(console.error);
  }, []);
  return (
    <Suspense fallback={<p className="p-10 text-center text-slate-600">Loading Page...</p>}>

    <Routes>
      <Route element={<Layout />}>
        <Route path="/" element={<Home />} />
        <Route path="/forgot-password" element={<ForgotPassword />} />
        <Route path="/reset-password" element={<ResetPassword />} />

        <Route element={<GuestRoute />}>
          <Route path="/login" element={<Login />} />
          <Route path="/register" element={<Register />} />
        </Route>
        <Route element={<ProtectedRoute />}>
          <Route path="/dashboard" element={<Dashboard />} />
          <Route path="/students" element={<Students />} />
          <Route path="/courses" element={<Courses />} />
          <Route path="/profile" element={<Profile />} />
          <Route element={<RoleRoute roles={["admin"]} />}>
            <Route path="/admin/users" element={<AdminUsers />} />
          </Route>
        </Route>
        <Route path="*" element={<NotFound />} />
      </Route>
    </Routes>
    </Suspense>
  );
}
