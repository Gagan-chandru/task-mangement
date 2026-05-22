import { useState,useEffect } from 'react';
import { useParams,useNavigate } from 'react-router-dom';
import { getUser,updateUser } from '../../Services/api';
import '../../styles/editUser.css';

function EditUser() {
const navigate = useNavigate();
const [user,setUser] = useState({});
  const {id} = useParams();

  useEffect(()=>{
   fetchUser()
  },[])

  async function fetchUser() {
   try {
     const res = await getUser(id);
     setUser(res.data.data);
   } catch (err){
        alert(err.response?.data?.message || "Something went wrong");

        if(err.response?.status === 401){
          navigate("/")
        }
        if(err.response?.status === 403){
          navigate("/welcome")
        }
    } 
  }

  function handleRoleChange(e){

   const checked = e.target.checked;
   const value = Number(e.target.value);

   if(checked){
      setUser({...user,roles:[...user.roles,value]})
   }
   else{
      setUser({...user,roles:user.roles.filter((u)=>(u !== value))})
   }
  }

  async function handleUpdate(e){
   e.preventDefault();
  const res = await updateUser(id,user);
  navigate("/users");
  }

  return (
    <div className="edit-container">
   <h1 className="edit-title">Edit User</h1>
   <form className="edit-form">
      <input type="text" value={user.first_name || ""} onChange={(e)=>{setUser({...user,first_name:e.target.value})}} className="edit-inp" placeholder="First Name"/>
      <input type="text" value={user.last_name || ""}  onChange={(e)=>{setUser({...user,last_name:e.target.value})}} className="edit-inp" placeholder="Last Name"/>
      <input type="email" value={user.email || ""}  onChange={(e)=>{setUser({...user,email:e.target.value})}} className="edit-inp" placeholder="Email"/>
      <input type="number" value={user.phone || ""}  onChange={(e)=>{setUser({...user,phone:e.target.value})}} className="edit-inp" placeholder="Phone"/>
      <div className="role-container">
         <p className="role-title">Select Role</p>

         <div className="role-options">
            <label className="role-label">
               <input type='checkbox' name="role" value="1" checked={user.roles?.includes(1) || false}
                onChange={handleRoleChange}/>
               Admin
            </label>

            <label className="role-label">
               <input type='checkbox' name="role" value="3" checked={user.roles?.includes(3) || false}
                onChange={handleRoleChange}/>
               Employee
            </label>

            <label className="role-label">
               <input type='checkbox' name="role" value="2" checked={user.roles?.includes(2) || false}
                onChange={handleRoleChange}/>
               Manager
            </label>
         </div>
         
   <div className="toggle-container">
      <h3 className='status'>User Status -</h3>
   <p className={`toggle-text ${user.is_active ? "active-text" : "inactive-text"}`}>
      {user.is_active ? "Active" : "Inactive"}
   </p>
   <div
      className={`toggle-switch ${user.is_active ? "active" : ""}`}
      onClick={() =>
         setUser({
            ...user,
            is_active: !user.is_active
         })
      }>
      <div className="toggle-ball"></div>
   </div>
</div>
      </div>
      
      <button className="edit-btn" onClick={handleUpdate}>
         Update User
      </button>
   </form>
</div>
  )
}

export default EditUser
