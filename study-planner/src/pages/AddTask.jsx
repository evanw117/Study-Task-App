import { useState } from "react";
import API from "../api";

export default function AddTask() {
  const [title, setTitle] = useState("");
  const [module, setModule] = useState("");
  const [dueDate, setDueDate] = useState("");
  const [priority, setPriority] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();

    API.post("/tasks", { title, module, dueDate, priority })
      .then(() => {
        alert("Task added successfully!");
        setTitle("");
        setModule("");
        setDueDate("");
        setPriority("");
      })
      .catch((err) => console.log(err));
  };



  const styles = {
    
    label: {
      display: 'block',
      fontWeight: '600',
      color: '#374151',
      marginTop: '15px',
      marginBottom: '5px',
      fontSize: '14px',
    },
    input: {
      width: '100%',
      padding: '12px',
      border: '1px solid #d1d5db',
      borderRadius: '8px',
      fontSize: '16px',
      boxSizing: 'border-box',
      transition: 'border-color 0.2s, box-shadow 0.2s',
      marginBottom: '10px',
    },
    select: {
        width: '100%',
        padding: '12px',
        border: '1px solid #d1d5db',
        borderRadius: '8px',
        fontSize: '16px',
        boxSizing: 'border-box',
        transition: 'border-color 0.2s, box-shadow 0.2s',
        marginBottom: '10px',
        backgroundColor: 'white', 
    },
    button: {
      width: '100%',
      padding: '12px',
      marginTop: '25px',
      background: '#2563eb', 
      color: 'white',
      border: 'none',
      borderRadius: '8px',
      fontSize: '18px',
      fontWeight: '700',
      cursor: 'pointer',
      transition: 'background 0.2s',
      boxShadow: '0 4px 6px rgba(37, 99, 235, 0.2)',
    }
  };


  return (
    
    <div 
        style={{
            minHeight: '100vh', 
            background: '#f3f4f6', 
            padding: '40px 0',
            fontFamily: "Inter, sans-serif",
        }}
    >
        <div 
            style={{ 
                
                maxWidth: "600px", 
                margin: "0 auto",
                padding: "40px", 
                background: "#ffffff",
                borderRadius: "16px",
                boxShadow: "0 20px 25px -5px rgba(0, 0, 0, 0.1), 0 10px 10px -5px rgba(0, 0, 0, 0.04)",
            }}
        >
            <h1 
                style={{ 
                    fontSize: "32px", 
                    fontWeight: "800", 
                    color: "#1f2937", 
                    borderBottom: "2px solid #2563eb",
                    paddingBottom: "10px",
                    marginBottom: "20px"
                }}
            >
                     Create New Task
            </h1>

            <form onSubmit={handleSubmit} style={{ marginTop: "25px" }}>
                <label style={styles.label}>Task Title</label>
                <input
                    style={styles.input}
                    
                    value={title}
                    onChange={(e) => setTitle(e.target.value)}
                />

                <label style={styles.label}>Module</label>
                <input
                    style={styles.input}
                    
                    value={module}
                    onChange={(e) => setModule(e.target.value)}
                />

                <label style={styles.label}>Due Date</label>
                <input
                    style={styles.input}
                    type="text" 
                    
                    placeholder="DD-MM-YYYY"
                    value={dueDate}
                    onChange={(e) => setDueDate(e.target.value)}
                />

                <label style={styles.label}>Priority</label>
                <select
                    style={styles.select}
                    
                    value={priority}
                    onChange={(e) => setPriority(e.target.value)}
                >
                    <option value="">-- Choose Priority --</option>
                    <option value="Low">Low</option>
                    <option value="Medium">Medium</option>
                    <option value="High">High</option>
                </select>

                <button 
                    style={styles.button}
                    
                    type="submit"
                    
                    onMouseEnter={(e) => e.currentTarget.style.background = '#1e40af'}
                    onMouseLeave={(e) => e.currentTarget.style.background = '#2563eb'}
                >
                    Add Task
                </button>
            </form>
        </div>
    </div>
  );
}