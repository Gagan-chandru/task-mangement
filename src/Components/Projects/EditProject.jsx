import {useEffect,useState} from "react";
import {useParams,useNavigate} from "react-router-dom";
import { getProject,updateProject,getAllUsers } from "../../Services/api";
import "../../styles/editProject.css";

function EditProject(){

const {id} = useParams();
const navigate=useNavigate();

const [users,setUsers]=useState([]);

const [formData,setFormData]=useState({
   project_name:"",
   project_owner:"",
   status_id:null
})

useEffect(()=>{
   fetchUsers();
   fetchProject();
},[]);

async function fetchUsers(){
    try{
        const res = await getAllUsers();
        console.log("all users:",res.data.data);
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

async function fetchProject(){
   try{
      const res = await getProject(id);

      setFormData({
         project_name:res.data.data.project_name,
         project_owner:res.data.data.project_owner,
         status_id:Number(res.data.data.status_id)
      })
   }
   catch(err){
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
await updateProject(id,formData);
navigate("/projects");
}
catch(err){
console.log(err);
alert(err.response.data.message);
}
}
return(
<div className="project-container">
<div className="project-card">
<h1>Edit Project</h1>
<input name="project_name" value={formData.project_name} onChange={handleChange} placeholder="Project Name"/>
<select name="project_owner" value={formData.project_owner} onChange={handleChange}>
<option>
Select Owner
</option>
{
users.map(user=>(
<option key = {user.Id} value ={user.first_name}>
{user.first_name}
</option>
))
}
</select>
<div className="status-container">
<h3>Project Status :-</h3>
<select name="status_id" value = {formData.status_id} onChange={handleChange}>
<option value="2">Yet To Start</option>
<option value="3">In Progress</option>
<option value="4" disabled={(formData.status_id)<3}>Completed</option>
</select>
</div>
<button
onClick={handleSubmit}>Update Project</button>
</div>
</div>
)
}

export default EditProject;