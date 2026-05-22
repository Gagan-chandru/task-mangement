import {useEffect,useState} from "react";
import {useNavigate} from "react-router-dom"
import "../styles/welcome.css"
import Navbar from "../Components/Navbar";

function Welcome() {
const navigate = useNavigate();
const [user,setUser] = useState(null)
useEffect(()=>{
    const user = JSON.parse(localStorage.getItem("user"));
    setUser(user);
},[])

function logout(){
    localStorage.removeItem("token");
    localStorage.removeItem("user");
    navigate("/")
}

const roles = user?.roles?.split(",") || [];
 return (
    <div className="welcome-container">
      <div className="cards-container">
        {roles.includes("1") && (
          <div className="dashboard-card admin">
            <h2>Users</h2>
            <p>Manage all users in the system</p>
            <button onClick={() => navigate("/users")}>Open</button>
          </div>
        )}

        {(roles.includes("1") || roles.includes("2")) && (
          <div className="dashboard-card manager">
            <h2>Projects</h2>
            <p>Manage projects and teams</p>
            <button onClick={() => navigate("/projects")}>Open</button>
          </div>
        )}

        {(roles.includes("1") || roles.includes("2") || roles.includes("3")) && (
          <div className="dashboard-card employee">
            <h2>Tasks</h2>
            <p>View and manage your tasks</p>
            <button onClick={() => navigate("/tasks")}>Open</button>
          </div>
        )}
      </div>
    </div>
  );
}

export default Welcome
