import React, { useEffect, useState } from "react";
import axios from "axios";

function App() {
  const [tasks, setTasks] = useState([]);
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [assignedTo, setAssignedTo] = useState("");
  const [status, setStatus] = useState("Pending");
  const [editingId, setEditingId] = useState(null);

  // FastAPI Gateway URL
  const API_URL = "http://localhost:8081/tasks";

  useEffect(() => {
    fetchTasks();
  }, []);

  const fetchTasks = async () => {
    try {
      const response = await axios.get(API_URL);
      setTasks(response.data);
    } catch (error) {
      console.error("Backend not running:", error);
    }
  };

  // Add or Update Task
  const handleSubmit = async (e) => {
    e.preventDefault();

    const taskData = {
      title,
      description,
      assignedTo,
      status,
    };

    try {
      if (editingId) {
        await axios.put(`${API_URL}/${editingId}`, taskData);
        setEditingId(null);
      } else {
        await axios.post(API_URL, taskData);
      }

      setTitle("");
      setDescription("");
      setAssignedTo("");
      setStatus("Pending");

      fetchTasks();
    } catch (error) {
      console.error(error);
    }
  };

  // Delete Task
  const deleteTask = async (id) => {
    try {
      await axios.delete(`${API_URL}/${id}`);
      fetchTasks();
    } catch (error) {
      console.error(error);
    }
  };

  // Edit Task
  const editTask = (task) => {
    setEditingId(task.id);
    setTitle(task.title);
    setDescription(task.description || "");
    setAssignedTo(task.assignedTo || "");
    setStatus(task.status);
  };

  return (
    <div style={styles.page}>
      <div style={styles.container}>
        <h1 style={styles.heading}>
          Task Workflow & Status Management Portal
        </h1>

        <p style={styles.subheading}>
          Manage tasks, assign ownership, update workflow stages, and track
          progress efficiently.
        </p>

        {/* Form */}
        <form onSubmit={handleSubmit} style={styles.form}>
          <input
            type="text"
            placeholder="Enter Task Title"
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            required
            style={styles.input}
          />

          <input
            type="text"
            placeholder="Enter Description"
            value={description}
            onChange={(e) => setDescription(e.target.value)}
            required
            style={styles.input}
          />

          <input
            type="text"
            placeholder="Assigned To"
            value={assignedTo}
            onChange={(e) => setAssignedTo(e.target.value)}
            required
            style={styles.input}
          />

          <select
            value={status}
            onChange={(e) => setStatus(e.target.value)}
            style={styles.select}
          >
            <option value="Pending">Pending</option>
            <option value="In Progress">In Progress</option>
            <option value="Completed">Completed</option>
          </select>

          <button type="submit" style={styles.addButton}>
            {editingId ? "Update Task" : "Add Task"}
          </button>
        </form>

        {/* Table */}
        <table style={styles.table}>
          <thead>
            <tr>
              <th style={styles.th}>ID</th>
              <th style={styles.th}>Title</th>
              <th style={styles.th}>Description</th>
              <th style={styles.th}>Assigned To</th>
              <th style={styles.th}>Status</th>
              <th style={styles.th}>Actions</th>
            </tr>
          </thead>

          <tbody>
            {tasks.map((task) => (
              <tr key={task.id}>
                <td style={styles.td}>{task.id}</td>
                <td style={styles.td}>{task.title}</td>
                <td style={styles.td}>{task.description}</td>
                <td style={styles.td}>{task.assignedTo}</td>

                <td style={styles.td}>
                  <span
                    style={{
                      ...styles.badge,
                      backgroundColor:
                        task.status === "Completed"
                          ? "#28a745"
                          : task.status === "In Progress"
                          ? "#f59e0b"
                          : "#dc2626",
                    }}
                  >
                    {task.status}
                  </span>
                </td>

                <td style={styles.td}>
                  <button
                    onClick={() => editTask(task)}
                    style={styles.editButton}
                  >
                    Edit
                  </button>

                  <button
                    onClick={() => deleteTask(task.id)}
                    style={styles.deleteButton}
                  >
                    Delete
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}

const styles = {
  page: {
    minHeight: "100vh",
    background: "#f4f6f9",
    display: "flex",
    justifyContent: "center",
    alignItems: "center",
    padding: "40px",
    fontFamily: "Arial, sans-serif",
  },

  container: {
    width: "95%",
    maxWidth: "1300px",
    background: "#ffffff",
    padding: "35px",
    borderRadius: "12px",
    boxShadow: "0 4px 20px rgba(0,0,0,0.1)",
  },

  heading: {
    textAlign: "center",
    color: "#1e293b",
    marginBottom: "10px",
  },

  subheading: {
    textAlign: "center",
    color: "#64748b",
    marginBottom: "30px",
  },

  form: {
    display: "flex",
    gap: "15px",
    marginBottom: "30px",
    flexWrap: "wrap",
  },

  input: {
    flex: 1,
    minWidth: "200px",
    padding: "12px",
    borderRadius: "8px",
    border: "1px solid #cbd5e1",
    fontSize: "16px",
  },

  select: {
    padding: "12px",
    borderRadius: "8px",
    border: "1px solid #cbd5e1",
    fontSize: "16px",
  },

  addButton: {
    background: "#2563eb",
    color: "white",
    border: "none",
    padding: "12px 22px",
    borderRadius: "8px",
    cursor: "pointer",
    fontWeight: "bold",
  },

  table: {
    width: "100%",
    borderCollapse: "collapse",
  },

  th: {
    background: "#1e293b",
    color: "white",
    padding: "14px",
    textAlign: "left",
  },

  td: {
    padding: "14px",
    borderBottom: "1px solid #e2e8f0",
  },

  badge: {
    color: "white",
    padding: "6px 12px",
    borderRadius: "20px",
    fontSize: "14px",
    fontWeight: "bold",
  },

  editButton: {
    background: "#f59e0b",
    color: "white",
    border: "none",
    padding: "8px 14px",
    marginRight: "10px",
    borderRadius: "6px",
    cursor: "pointer",
  },

  deleteButton: {
    background: "#dc2626",
    color: "white",
    border: "none",
    padding: "8px 14px",
    borderRadius: "6px",
    cursor: "pointer",
  },
};

export default App;