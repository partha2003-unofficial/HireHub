import { Route, Routes } from "react-router";
import "./index.css";
import LandingPage from "./pages/LandingPage";
import "remixicon/fonts/remixicon.css";
import Login from "./pages/user/Login";
import Register from "./pages/user/Regester";
import PageLayout from "@/components/PageLayout"
import { ToastContainer } from "react-toastify";
import Dashboard from "./pages/employer/Dashboard";

export default function App() {
  return (
    <>
      <Routes>
        <Route path="/" element={<LandingPage />} />
        <Route path="/login" element={<Login />} />
        <Route path="/register" element={<Register />} />
        <Route element={<PageLayout />}>
          <Route path="/employer/dashboard" element={<Dashboard />} />
        </Route>
      </Routes>
      <ToastContainer position="bottom-right" autoClose={2000} theme="dark" />
    </>
  )
}

