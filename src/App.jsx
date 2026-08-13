import { Routes, Route } from "react-router-dom";
import Navbar from "./components/Navbar";
import Home from "./pages/Home";
import Employees from "./pages/Employees";
import AddEmployee from "./pages/AddEmployee";

export default function App() {
  return (
    <div className="min-h-screen bg-gray-100">
      <Navbar />

      <div className="p-4">
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/employees" element={<Employees />} />
          <Route path="/add" element={<AddEmployee />} />
        </Routes>
      </div>
    </div>
  );
}