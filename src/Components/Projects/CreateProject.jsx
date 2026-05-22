import {useEffect,useState} from "react";
import {createProject,getAllUsers} from "../../Services/api";
import "../../styles/createProject.css";
import {useNavigate} from "react-router-dom";

function CreateProject(){
const navigate = useNavigate();
 const [users,setUsers]=useState([]);

 const [formData,setFormData]=useState({
    project_name:"",
    project_owner:"",
    status_id:2
 });

 useEffect(()=>{
    fetchUsers();
 },[]);

 async function fetchUsers(){
    try{
        const res = await getAllUsers();
        const filteredUsers = res.data.data.filter(user =>{
        const roles = user.roles?.split(",") || [];
   
        return roles.includes("1") ||
            roles.includes("2");
        });
        setUsers(filteredUsers);
    }catch(err){
        console.log(err);
    }
 }

 function handleChange(e){
    setFormData({
        ...formData,
        [e.target.name]:e.target.value
    })
 }

 async function handleSubmit(){
     try{
        await createProject(formData);
        alert("Project Created");
        navigate("/projects");
     }
     catch(err){
        console.log(err);
     }
 }
 return(
<div className="create-container">
<div className="create-card">
<h1>Create Project</h1>
<input name="project_name" value={formData.project_name} placeholder="Project Name" onChange={handleChange}/>
<select name="project_owner" value={formData.project_owner} onChange={handleChange}>
<option>Select Owner</option>
{
users.map(user=>(
<option key={user.Id} value={user.first_name}>{user.first_name}</option>
))
}
</select>
<div className="status-box">
   Project Status: 
<select name="status_id" value = {formData.status_id} onChange={handleChange}>
<option value="2">Yet To Start</option>
<option value="3" disabled ="true">In Progress</option>
<option value="4" disabled ="true">Completed</option>
</select>
</div>
<button onClick={handleSubmit}>Create Project</button>
</div>
</div>
)
}

export default CreateProject;