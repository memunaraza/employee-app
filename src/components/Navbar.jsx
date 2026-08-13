import { Link } from "react-router-dom";

export default function Navbar() {
  return (
    <nav className="bg-black text-white p-4 flex justify-between">
      <h1 className="font-bold">Employee System</h1>

      <div className="flex gap-4">
        <Link to="/">Home</Link>
        <Link to="/employees">Employees</Link>
        <Link to="/add">Add Employee</Link>
      </div>
    </nav>
  );
}