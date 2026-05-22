import { useState,useEffect } from 'react';
import {useNavigate} from 'react-router-dom'
import "../../styles/users.css";
import { getAllProjects } from '../../Services/api';

function Project() {
    
const navigate = useNavigate();
const [projects,setProjects] = useState([]);

useEffect(()=>{
    fetchProjects() 
},[]);

async function fetchProjects() {
    try {
        const res = await getAllProjects();
    setProjects(res.data.data);
    } 
    catch (err){
        console.log(err);
    } 
}

function handleEdit(id){
navigate(`/projects/edit/${id}`);
}

function handleCreate(){
navigate(`/projects/create`);
}

    const col = ["Project Name","Project Owner","Project Status"]
  return (
     <div className='user-container'>
        <h1 className='users-title'>Projects</h1>
        <table className='users-table'>
        <thead>
            <tr>
                <th>
                <div className='create-header'>
                <button className='button user-create-btn' onClick={handleCreate}>Create Project</button>
                </div>
                </th>
                {col.map((i,index)=>(<th key={index}>{i}</th>))}
            </tr>
        </thead>
        <tbody>
            {projects.map((project,index)=>(
            <tr key={project.id}>
            <td className='action-cell'>{<button className='button edit1-btn' onClick={()=>{handleEdit(project.id)}}>Edit</button>}</td>
            <td>{project.project_name}</td>
            <td>{project.project_owner}</td>
            <td>{project.status_id === 2 ? "Yet to start":project.status_id === 3 ? "In Progress":"Completed"}</td>
        </tr>
        ))}
        </tbody>
        
      </table>
    </div>
  )
}

export default Project
