import { useEffect, useState } from "react";
import API from "../api";

export default function Dashboard() {
  const [tasks, setTasks] = useState([]);

  useEffect(() => {
    API.get("/tasks")
      .then((res) => setTasks(res.data))
      .catch((err) => console.log(err));
  }, []);

  
  const activeTasks = tasks.filter((task) => !task.completed);
  const highPriorityTasks = activeTasks.filter(t => t.priority === 'High');
  const totalTasks = tasks.length;

  
  const priorityBreakdown = {
    High: activeTasks.filter(t => t.priority === 'High').length,
    Medium: activeTasks.filter(t => t.priority === 'Medium').length,
    Low: activeTasks.filter(t => t.priority === 'Low').length,
  };
    
  const totalActive = activeTasks.length;
 


  return (
    
    <div 
      style={{
        minHeight: '100vh', 
        background: '#f3f4f6', 
        fontFamily: "Inter, sans-serif",
        padding: '30px 0',
      }}
    >
      <div 
        style={{
          maxWidth: "1200px",
          margin: "0 auto",
          padding: '0 20px', 
        }}
      >
        
        <h1
          style={{
            fontSize: "38px",
            fontWeight: "800",
            color: "#1f2937",
            marginBottom: "10px",
            marginTop: '10px',
          }}
        >
          Study Management Dashboard 🚀
        </h1>

        <div
          style={{
            height: "4px",
            width: "320px",
            background: "#3b82f6", 
            marginBottom: "30px",
            borderRadius: "6px",
          }}
        ></div>

        
        <div
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(auto-fit, minmax(280px, 1fr))",
            gap: "25px",
            marginBottom: "40px",
          }}
        >
          <MetricCard 
            title="TOTAL TASKS" 
            value={totalTasks} 
            borderColor="#93c5fd" 
            backgroundColor="#eff6ff" 
            textColor="#1d4ed8"
          />
          <MetricCard 
            title="TASKS REMAINING" 
            value={activeTasks.length} 
            borderColor="#fcd34d" 
            backgroundColor="#fffbeb" 
            textColor="#d97706"
          />
          <MetricCard 
            title="HIGH PRIORITY" 
            value={highPriorityTasks.length} 
            borderColor="#fca5a5" 
            backgroundColor="#fef2f2" 
            textColor="#dc2626"
          />
        </div>

        
        <div
          style={{
            background: "white",
            padding: "30px",
            borderRadius: "12px", 
            boxShadow: "0 1px 3px rgba(0,0,0,0.05)", 
            border: "1px solid #e5e7eb",
            marginBottom: '40px', 
          }}
        >
          <h2 style={{ 
            fontSize: "22px", 
            fontWeight: "700", 
            marginBottom: "25px", 
            color: "#1f2937",
            borderBottom: "2px solid #f3f4f6",
            paddingBottom: "10px"
          }}>
            🎯 Active Task Breakdown by Priority
          </h2>

          {totalActive === 0 ? (
            <p style={{ color: "#6b7280", textAlign: "center", padding: '10px 0' }}>
              No active tasks to analyze!
            </p>
          ) : (
            <div style={{ display: 'grid', gap: '20px' }}>
              {Object.entries(priorityBreakdown).map(([priority, count]) => {
                const percent = totalActive > 0 ? (count / totalActive) * 100 : 0;
                let color;

                if (priority === 'High') {
                  color = '#dc2626'; 
                } else if (priority === 'Medium') {
                  color = '#d97706'; 
                } else {
                  color = '#1d4ed8'; 
                }

                return (
                  <div key={priority}>
                    <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '5px', fontSize: '15px' }}>
                      <span style={{ fontWeight: '600', color: color }}>{priority}</span>
                      <span style={{ color: '#4b5563' }}>{count} tasks ({percent.toFixed(0)}%)</span>
                    </div>
                    
                    <div 
                      style={{ 
                        height: '10px', 
                        backgroundColor: '#e5e7eb', 
                        borderRadius: '5px', 
                        overflow: 'hidden' 
                      }}
                    >
                      <div 
                        style={{
                          width: `${percent}%`,
                          height: '100%',
                          backgroundColor: color,
                          borderRadius: '5px',
                          transition: 'width 0.5s ease-in-out'
                        }}
                      />
                    </div>
                  </div>
                );
              })}
            </div>
          )}
        </div>
        
      </div>
    </div>
  );
}



const MetricCard = ({ title, value, borderColor, backgroundColor, textColor }) => (
  <div
    style={{
      background: backgroundColor,
      padding: "35px", 
      borderRadius: "12px",
      border: `1px solid ${borderColor}`,
      boxShadow: "0 1px 2px rgba(0,0,0,0.05)",
    }}
  >
    <p style={{ 
      fontSize: "15px", 
      color: "#6b7280", 
      marginBottom: '8px', 
      fontWeight: '700', 
      letterSpacing: '0.05em', 
    }}>
      {title}
    </p>
    <p
      style={{
        fontSize: "52px", 
        fontWeight: "900", 
        color: textColor,
        margin: "0",
      }}
    >
      {value}
    </p>
  </div>
);