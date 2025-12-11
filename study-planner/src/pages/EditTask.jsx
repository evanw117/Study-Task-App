import { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import API from "../api";

export default function EditTask() {
  const { id } = useParams();
  const navigate = useNavigate();

  const [title, setTitle] = useState("");
  const [module, setModule] = useState("");
  const [dueDate, setDueDate] = useState("");
  const [priority, setPriority] = useState("");

  useEffect(() => {
    API.get(`/tasks/${id}`).then((res) => {
      const t = res.data;
      setTitle(t.title);
      setModule(t.module);
      setDueDate(t.dueDate);
      setPriority(t.priority);
    });
  }, [id]);

  const handleUpdate = (e) => {
    e.preventDefault();

    API.put(`/tasks/${id}`, { title, module, dueDate, priority })
      .then(() => {
        alert("Task updated!");
        navigate("/tasks");
      })
      .catch((err) => console.log(err));
  };

  return (
    <div style={{ padding: "40px", maxWidth: "600px", margin: "0 auto" }}>
      <h1 style={{ fontSize: "32px", fontWeight: "700", color: "#1e3a8a" }}>
        Edit Task
      </h1>

      <form onSubmit={handleUpdate} style={{ marginTop: "25px" }}>
        <label className="input-label">Task Title</label>
        <input
          className="input-field"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
        />

        <label className="input-label">Module</label>
        <input
          className="input-field"
          value={module}
          onChange={(e) => setModule(e.target.value)}
        />

        <label className="input-label">Due Date</label>
        <input
          className="input-field"
          value={dueDate}
          onChange={(e) => setDueDate(e.target.value)}
        />

        <label className="input-label">Priority</label>
        <select
          className="input-field"
          value={priority}
          onChange={(e) => setPriority(e.target.value)}
        >
          <option value="">Choose Priority</option>
          <option value="Low">Low</option>
          <option value="Medium">Medium</option>
          <option value="High">High</option>
        </select>

        <button className="primary-btn" type="submit" style={{ width: "100%" }}>
          Save Changes
        </button>
      </form>
    </div>
  );
}
