import { useState, useContext } from "react";
import { EmployeeContext } from "../context/EmployeeContext";
import { useNavigate } from "react-router-dom";

export default function AddEmployee() {
  const { addEmployee } = useContext(EmployeeContext);
  const navigate = useNavigate();

  const [form, setForm] = useState({
    name: "",
    role: "",
    email: "",
  });

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    addEmployee(form);
    navigate("/employees");
  };

  return (
    <div className="max-w-md mx-auto bg-white p-6 shadow rounded">
      <h2 className="text-xl font-bold mb-4">Add Employee</h2>

      <form onSubmit={handleSubmit} className="flex flex-col gap-3">
        <input
          name="name"
          placeholder="Name"
          className="border p-2"
          onChange={handleChange}
        />

        <input
          name="role"
          placeholder="Role"
          className="border p-2"
          onChange={handleChange}
        />

        <input
          name="email"
          placeholder="Email"
          className="border p-2"
          onChange={handleChange}
        />

        <button className="bg-green-600 text-white p-2 rounded">
          Add Employee
        </button>
      </form>
    </div>
  );
}