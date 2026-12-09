import { Route, Routes } from "react-router";
import "./index.css";
import LandingPage from "./pages/LandingPage";
import "remixicon/fonts/remixicon.css";
import Login from "./pages/user/Login";
import Register from "./pages/user/Regester";
import { ToastContainer } from "react-toastify";

export default function App() {
  return (
    <>
      <Routes>
        <Route path="/" element={<LandingPage />} />
        <Route path="/login" element={<Login />} />
        <Route path="/register" element={<Register />} />

      </Routes>
      <ToastContainer position="top-center" autoClose={4000} theme="dark" />
    </>
  )
}

