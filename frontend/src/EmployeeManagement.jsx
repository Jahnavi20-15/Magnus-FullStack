
import { useEffect, useState } from "react";
import axios from "axios";
import "./App.css";

const API_URL = "http://localhost:5000/api/employees";

function EmployeeManagement() {
  const [employees, setEmployees] = useState([]);
  const [form, setForm] = useState({
    firstName: "",
    lastName: "",
    email: "",
    mobile: "",
    department: "",
    role: "",
    salary: "",
    joiningDate: ""
  });
  const [editingId, setEditingId] = useState(null);
  const [message, setMessage] = useState("");

  const fetchEmployees = async () => {
    try {
      const response = await axios.get(API_URL);
      setEmployees(response.data.data);
    } catch (error) {
      setMessage("Unable to load employees.");
    }
  };

  useEffect(() => {
    fetchEmployees();
  }, []);

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const resetForm = () => {
    setForm({
      firstName: "",
      lastName: "",
      email: "",
      mobile: "",
      department: "",
      role: "",
      salary: "",
      joiningDate: ""
    });
    setEditingId(null);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      const employeeData = {
        ...form,
        salary: Number(form.salary) || 0
      };

      if (editingId) {
        await axios.put(`${API_URL}/${editingId}`, employeeData);
        setMessage("Employee updated successfully!");
      } else {
        await axios.post(API_URL, employeeData);
        setMessage("Employee created successfully!");
      }

      resetForm();
      fetchEmployees();
    } catch (error) {
      setMessage(error.response?.data?.message || "Something went wrong.");
    }
  };

  const handleEdit = (employee) => {
    setForm({
      firstName: employee.firstName || "",
      lastName: employee.lastName || "",
      email: employee.email || "",
      mobile: employee.mobile || "",
      department: employee.department || "",
      role: employee.role || "",
      salary: employee.salary ?? "",
      joiningDate: employee.joiningDate
        ? employee.joiningDate.substring(0, 10)
        : ""
    });

    setEditingId(employee._id);
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const handleDelete = async (id) => {
    if (!window.confirm("Are you sure you want to delete this employee?")) {
      return;
    }

    try {
      await axios.delete(`${API_URL}/${id}`);
      setMessage("Employee deleted successfully!");
      fetchEmployees();
    } catch (error) {
      setMessage(error.response?.data?.message || "Delete failed.");
    }
  };

  return (
    <div className="app-container">
      <header className="header">
        <h1>MAGNUS</h1>
        <p>Employee Management System</p>
      </header>

      <main className="main-content">
        <section className="form-card">
          <h2>{editingId ? "Update Employee" : "Create Employee"}</h2>

          {message && <p className="message">{message}</p>}

          <form onSubmit={handleSubmit}>
            <div className="form-grid">
              {[
                ["firstName", "First Name"],
                ["lastName", "Last Name"],
                ["email", "Email"],
                ["mobile", "Mobile"],
                ["department", "Department"],
                ["role", "Role"],
                ["salary", "Salary"],
                ["joiningDate", "Joining Date"]
              ].map(([name, label]) => (
                <div className="form-group" key={name}>
                  <label>{label}</label>
                  <input
                    type={
                      name === "joiningDate"
                        ? "date"
                        : name === "salary"
                        ? "number"
                        : name === "email"
                        ? "email"
                        : "text"
                    }
                    name={name}
                    value={form[name]}
                    onChange={handleChange}
                    required={name !== "salary" && name !== "joiningDate"}
                    min={name === "salary" ? "0" : undefined}
                  />
                </div>
              ))}
            </div>

            <div className="form-actions">
              <button type="submit" className="primary-btn">
                {editingId ? "Update Employee" : "Save Employee"}
              </button>

              <button
                type="button"
                className="secondary-btn"
                onClick={resetForm}
              >
                Clear
              </button>
            </div>
          </form>
        </section>

        <section className="table-card">
          <h2>Employee List</h2>

          <div className="table-wrapper">
            <table>
              <thead>
                <tr>
                  <th>Name</th>
                  <th>Email</th>
                  <th>Mobile</th>
                  <th>Department</th>
                  <th>Role</th>
                  <th>Salary</th>
                  <th>Actions</th>
                </tr>
              </thead>

              <tbody>
                {employees.length === 0 ? (
                  <tr>
                    <td colSpan="7" className="empty">
                      No employees found. Add your first employee.
                    </td>
                  </tr>
                ) : (
                  employees.map((employee) => (
                    <tr key={employee._id}>
                      <td>{employee.firstName} {employee.lastName}</td>
                      <td>{employee.email}</td>
                      <td>{employee.mobile}</td>
                      <td>{employee.department}</td>
                      <td>{employee.role}</td>
                      <td>{employee.salary}</td>
                      <td>
                        <button
                          className="edit-btn"
                          onClick={() => handleEdit(employee)}
                        >
                          Edit
                        </button>

                        <button
                          className="delete-btn"
                          onClick={() => handleDelete(employee._id)}
                        >
                          Delete
                        </button>
                      </td>
                    </tr>
                  ))
                )}
              </tbody>
            </table>
          </div>
        </section>
      </main>
    </div>
  );
}

export default EmployeeManagement;
