import { Link, useLocation } from "react-router-dom";

export default function Navbar() {
  const location = useLocation();

  const isActive = (path) => location.pathname === path;

  
  const linkStyle = (path) => ({
    textDecoration: "none",
    color: isActive(path) ? "#1d4ed8" : "#475569",
    fontWeight: isActive(path) ? "700" : "500",
    padding: "10px 14px",
    borderRadius: "8px",
    transition: "0.25s ease",
    position: "relative",
  });

  return (
    <nav
      style={{
        position: "fixed",
        top: 0,
        left: 0,
        width: "100%",
        height: "60px",
        background: "rgba(255, 255, 255, 0.85)", 
        backdropFilter: "blur(8px)", 
        borderBottom: "1px solid #e2e8f0",
        display: "flex",
        alignItems: "center",
        
        
        justifyContent: "center",
        
        
        padding: "0 40px",
        boxShadow: "0 2px 6px rgba(0,0,0,0.05)",
        zIndex: 1000,
        gap: "30px",
      }}
    >
      <NavItem to="/" active={isActive("/")}>
        Dashboard
      </NavItem>

      <NavItem to="/tasks" active={isActive("/tasks")}>
        Tasks
      </NavItem>

      <NavItem to="/add" active={isActive("/add")}>
        Add Task
      </NavItem>

      
    </nav>
  );
}


function NavItem({ to, active, children }) {
  return (
    <Link
      to={to}
      style={{
        textDecoration: "none",
        color: active ? "#1d4ed8" : "#475569", 
        fontWeight: active ? "700" : "500",
        padding: "10px 14px",
        borderRadius: "8px",
        position: "relative",
        transition: "0.25s ease",
      }}
    >
      {children}

      
      {active && (
        <div
          style={{
            position: "absolute",
            bottom: "-6px",
            left: "0",
            right: "0",
            margin: "auto",
            height: "3px",
            width: "60%",
            background: "#2563eb",
            borderRadius: "10px",
          }}
        ></div>
      )}
    </Link>
  );
}