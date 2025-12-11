import { useEffect, useState } from "react";
import API from "../api";
import { useNavigate } from "react-router-dom";
import { DragDropContext, Droppable, Draggable } from "@hello-pangea/dnd";

export default function Tasks() {
  const [tasks, setTasks] = useState([]);
  const [filterPriority, setFilterPriority] = useState('All'); 
  const navigate = useNavigate();

  
  useEffect(() => {
    API.get("/tasks")
      .then((res) => {
        setTasks(res.data);
      })
      .catch((err) => console.log(err));
  }, []);

  
  const completeTask = async (task) => {
    const confirmComplete = window.confirm(
      "Mark this task as completed?"
    );
    if (!confirmComplete) return;

    try {
      const url = `/tasks/${task._id}/complete`;
      const res = await API.put(url);
      const updated = res.data;

      setTasks((prev) =>
        prev.map((t) => (t._id === updated._id ? updated : t))
      );
    } catch (err) {
      console.error("Error completing task:", err);
    }
  };

  
  const deleteTask = (id) => {
    if (!window.confirm("Are you sure you want to delete this task?")) return;

    API.delete(`/tasks/${id}`)
      .then(() => {
        setTasks((prev) => prev.filter((t) => t._id !== id));
      })
      .catch((err) => console.log(err));
  };

  
  const handleOnDragEnd = (result) => {
    if (!result.destination) return;
    if (result.source.index === result.destination.index) return;
    
    const active = tasks.filter((t) => !t.completed);
    const items = Array.from(active);
    
    const [reorderedItem] = items.splice(result.source.index, 1);
    items.splice(result.destination.index, 0, reorderedItem);

    const completed = tasks.filter((t) => t.completed);
    
    setTasks([...items, ...completed]); 
  };

  
  const filteredTasks = tasks
    .filter(t => filterPriority === 'All' || t.priority === filterPriority);

  
  const activeTasks = filteredTasks.filter((t) => !t.completed);
  const completedTasks = filteredTasks.filter((t) => t.completed);

  return (
    
    <div 
      style={{
        minHeight: '100vh', 
        background: '#f3f4f6', 
        padding: '30px 0',
        fontFamily: "Inter, sans-serif",
      }}
    >
      <div
        style={{
          
          maxWidth: "1200px", 
          margin: "20px auto", 
          padding: "40px",
          background: "#ffffff", 
          borderRadius: "16px", 
          boxShadow: "0 20px 25px -5px rgba(0, 0, 0, 0.1), 0 10px 10px -5px rgba(0, 0, 0, 0.04)", 
        }}
      >
        <h1
          style={{
            fontWeight: "800",
            marginBottom: "35px",
            fontSize: "40px", 
            color: "#1f2937", 
          }}
        >
          Study Planner: Tasks
        </h1>

        <div
          style={{
            display: "grid",
            gridTemplateColumns: "250px 1fr 1fr",
            gap: "30px", 
          }}
        >
          
          <div 
            style={{ 
              background: '#eef2ff', 
              padding: '20px', 
              borderRadius: '12px', 
              alignSelf: 'start',
              boxShadow: "0 1px 3px rgba(0, 0, 0, 0.05)"
            }}
          >
            <h3 style={{ fontSize: '20px', color: '#1f2937', marginBottom: '20px' }}>
              Filter
            </h3>
            
            
            <div style={{ marginBottom: '25px' }}>
              <h4 style={{ color: '#374151', marginBottom: '10px' }}>Filter by Priority</h4>
              {['All', 'High', 'Medium', 'Low'].map(priority => (
                <button
                  key={priority}
                  onClick={() => setFilterPriority(priority)}
                  style={{
                    display: 'block',
                    width: '100%',
                    textAlign: 'left',
                    background: filterPriority === priority ? '#c7d2fe' : 'transparent', 
                    color: '#1f2937',
                    border: 'none',
                    borderRadius: '6px',
                    padding: '8px 10px',
                    marginBottom: '5px',
                    cursor: 'pointer',
                    transition: 'background 0.1s',
                    fontWeight: filterPriority === priority ? '600' : '400',
                  }}
                >
                  {priority}
                </button>
              ))}
            </div>
          </div>
          
          
          <DragDropContext onDragEnd={handleOnDragEnd}> 
            <Droppable droppableId="activeTasks">
              {(provided) => (
                <div 
                  ref={provided.innerRef} 
                  {...provided.droppableProps}
                >
                  <h2 
                    style={{ 
                      marginBottom: "20px", 
                      fontSize: "24px", 
                      color: "#374151", 
                      borderBottom: "2px solid #2563eb", 
                      paddingBottom: "8px"
                    }}>
                    Active Tasks
                  </h2>

                  {activeTasks.length === 0 && (
                    <p style={{ color: "#6b7280" }}>No active tasks found for this filter.</p>
                  )}

                  {activeTasks.map((task, index) => (
                    <Draggable key={task._id} draggableId={task._id} index={index}>
                      {(provided) => (
                        <div
                          ref={provided.innerRef}
                          {...provided.draggableProps}
                          {...provided.dragHandleProps} 
                          style={{
                            ...provided.draggableProps.style,
                            
                            background: "#fefefe", 
                            padding: "18px 20px",
                            borderRadius: "12px",
                            marginBottom: "15px",
                            border: "1px solid #e5e7eb",
                            boxShadow: "0 4px 6px -1px rgba(0, 0, 0, 0.03), 0 2px 4px -2px rgba(0, 0, 0, 0.03)", 
                            cursor: 'grab' 
                          }}
                        >
                          <div
                            style={{
                              display: "flex",
                              justifyContent: "space-between",
                              alignItems: "center",
                            }}
                          >
                            <div
                              style={{ display: "flex", alignItems: "center", gap: "12px" }}
                            >
                              <button
                                onClick={() => completeTask(task)}
                                title="Mark as complete"
                                style={{
                                  background: "transparent",
                                  border: "none",
                                  fontSize: "28px",
                                  cursor: "pointer",
                                }}
                              >
                                ✅
                              </button>

                              <h2
                                style={{
                                  margin: 0,
                                  fontSize: "20px",
                                  fontWeight: "600",
                                  color: "#1f2937",
                                }}
                              >
                                {task.title}
                              </h2>
                            </div>

                            <span
                              style={{
                                background: "#2563eb",
                                color: "white",
                                padding: "4px 10px",
                                borderRadius: "20px",
                                fontSize: "12px",
                                fontWeight: "600",
                              }}
                            >
                              {task.priority}
                            </span>
                          </div>

                          <p style={{ margin: "6px 0 2px", color: "#4b5563" }}>
                            Module: <strong>{task.module}</strong>
                          </p>
                          <p style={{ margin: 0, color: "#4b5563" }}>
                            Due: <strong>{task.dueDate}</strong>
                          </p>

                          <div style={{ display: "flex", gap: "10px", marginTop: "14px" }}>
                            <button
                              onClick={() => navigate(`/edit/${task._id}`)}
                              style={{
                                background: "#2563eb",
                                border: "none",
                                color: "white",
                                padding: "8px 14px",
                                borderRadius: "8px",
                                cursor: "pointer",
                              }}
                            >
                              Edit
                            </button>

                            <button
                              onClick={() => deleteTask(task._id)}
                              style={{
                                background: "#ef4444",
                                border: "none",
                                color: "white",
                                padding: "8px 14px",
                                borderRadius: "8px",
                                cursor: "pointer",
                              }}
                            >
                              Delete
                            </button>
                          </div>
                        </div>
                      )}
                    </Draggable>
                  ))}
                  {provided.placeholder}
                </div>
              )}
            </Droppable>
          </DragDropContext>

          
          <div>
            <h2 
              style={{ 
                marginBottom: "20px", 
                fontSize: "24px", 
                color: "#374151",
                borderBottom: "2px solid #4ade80", 
                paddingBottom: "8px"
              }}>
              Completed Tasks
            </h2>

            {completedTasks.length === 0 && (
              <p style={{ color: "#6b7280" }}>No completed tasks found for this filter.</p>
            )}

            {completedTasks.map((task) => (
              <div
                key={task._id}
                style={{
                  background: "#e0ffe0",
                  padding: "18px 20px",
                  borderRadius: "12px",
                  marginBottom: "15px",
                  border: "1px solid #4ade80",
                  boxShadow: "0 2px 5px rgba(0, 0, 0, 0.04)",
                }}
              >
                <div 
                  style={{ 
                    display: 'flex', 
                    justifyContent: 'space-between', 
                    alignItems: 'center' 
                  }}
                >
                  <h3
                    style={{
                      margin: 0,
                      fontWeight: "600",
                      fontSize: "18px",
                      color: "#166534",
                    }}
                  >
                    {task.title} ✓ Completed
                  </h3>

                  <button
                    onClick={() => deleteTask(task._id)}
                    title="Delete task permanently"
                    onMouseEnter={(e) => { e.currentTarget.style.color = '#ef4444'; }}
                    onMouseLeave={(e) => { e.currentTarget.style.color = '#999'; }}
                    style={{
                      background: "transparent",
                      border: "none",
                      color: "#999",
                      fontSize: "20px",
                      cursor: "pointer",
                      padding: '0 5px',
                      transition: 'color 0.1s',
                    }}
                  >
                    &times;
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}