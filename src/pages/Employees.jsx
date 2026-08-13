import { useContext } from "react";
import { EmployeeContext } from "../context/EmployeeContext";

export default function Employees() {
  const { employees, deleteEmployee } = useContext(EmployeeContext);

  return (
    <div>
      <h2 className="text-xl font-bold mb-4">Employees</h2>

      {employees.length === 0 ? (
        <p>No employees added yet.</p>
      ) : (
        <div className="grid gap-4">
          {employees.map((emp) => (
            <div
              key={emp.id}
              className="bg-white p-4 rounded shadow flex justify-between"
            >
              <div>
                <h3 className="font-bold">{emp.name}</h3>
                <p>{emp.role}</p>
                <p className="text-gray-500">{emp.email}</p>
              </div>

              <button
                onClick={() => deleteEmployee(emp.id)}
                className="bg-red-500 text-white px-3 py-1 rounded"
              >
                Delete
              </button>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}