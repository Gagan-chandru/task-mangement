import { useState,useEffect } from 'react'
import { getAllUsers,editUser,updateUser } from '../../Services/api';
import "../../styles/users.css";
import {useNavigate} from "react-router-dom";

function Users() {
const navigate = useNavigate();
const [users,setUsers] = useState([]);

useEffect(()=>{
    fetchUser() 
},[]);

async function fetchUser() {
    try {
        const res = await getAllUsers();
    setUsers(res.data.data);
    } 
    catch (err){
        alert(err.response?.data?.message || "Something went wrong");

        if(err.response?.status === 401){
          navigate("/")
        }
        if(err.response?.status === 403){
          navigate("/welcome")
        }
    } 
}

function handleEdit(id){
navigate(`/users/edit/${id}`);
}

function handleCreate(){
navigate(`/users/create`);
}

const columns = ["First Name","Last Name","Email","Phone","User Status"];
  return (
    <div className='user-container'>
        <h1 className='users-title'>Users</h1>
        
        <table className='users-table'>
            <thead>
              <tr>
              <th>
                <div className='create-header'>
                  <button className='button user-create-btn' onClick={handleCreate}>Create User</button>
                </div>
              </th>
                {columns.map((col,i)=>(
                  <th key={i}>{col}</th>
                ))}
              </tr>
            </thead>
         
         <tbody>
            {users.map((user,index)=>(
             <tr key={user.Id}>
              <td className='action-cell'>{<button className='button edit1-btn' onClick={()=>{handleEdit(user.Id)}}>Edit</button>}</td>
                <td>{user.first_name}</td>
                <td>{user.last_name}</td>
                <td>{user.email}</td>
                <td>{user.phone}</td>
                <td>{user.is_active ? "Active":"Inactive"}</td>
             </tr>
            ))}
         </tbody>
        </table>
    </div>
  )
}

export default Users
