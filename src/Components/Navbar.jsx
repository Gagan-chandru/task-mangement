import { Link, useNavigate } from "react-router-dom";
import "../styles/navbar.css"

function Navbar() {
   const navigate = useNavigate();
   const user =JSON.parse(localStorage.getItem("user"));
   const roles = user?.roles?.split(",") || []; 

   function logout(){
      localStorage.removeItem("token");
      localStorage.removeItem("user");
      navigate("/");
   }
     return(
      <nav className="navbar">
         <div className="left-section">
            <button className="back-btn" onClick={()=>navigate("/welcome")}>Back</button>
            <h2 className="logo">Task Management</h2>
         </div>
         <div className="nav-links">
            {roles.includes("1") && (
               <Link to="/users"> Users </Link>
            )}

            {(roles.includes("1") || roles.includes("2")) && (
               <Link to="/projects">Projects</Link>
            )}

            {(roles.includes("1") || roles.includes("2") || roles.includes("3")) && (
               <Link to="/tasks">Tasks</Link>
            )}
         </div>
         <div className="right-section">
            <div className="profile-circle">
               {user?.first_name?.charAt(0)}
            </div>
            <span className="username">{user?.first_name}</span>
            <button className="logout-btn" onClick={logout}>Logout</button>
         </div>
      </nav>
   )
}

export default Navbar