import { Route, Router, Routes } from "react-router";
import "./index.css";
import LandingPage from "./pages/LandingPage";
import "remixicon/fonts/remixicon.css";

export default function App() {
  return (
    <Routes>
      <Route path="/" element={<LandingPage />} />
    </Routes>
  )
}

