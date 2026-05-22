import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { createUsers } from "../../Services/api";
import "../../styles/createUser.css";

function CreateUser() {

  const navigate = useNavigate();
   const [user,setUser] = useState({first_name:"",last_name:"",email:"",phone:"",password:"",roles:[],is_active:true});
   

   function handleRoleChange(e){

      const value = Number(e.target.value);
      const checked = e.target.checked;

      if(checked){

         setUser({
            ...user,
            roles:[...user.roles,value]
         });
      }
      else{
         setUser({
            ...user,
            roles:user.roles.filter(
               (role)=> role !== value
            )
         });
      }
   }

   async function handleCreate(e){
      e.preventDefault();
      try {
        const res = await createUsers(user);
      alert(res.data.message);
    navigate("/users");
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

   return(
      <div className="create-container">
         <form
            className="create-form"
            onSubmit={handleCreate}
         >
            <h1 className="create-title">
               Create User
            </h1>
            <input type="text" placeholder="First Name" className="create-inp" value={user.first_name}
               onChange={(e)=>
                  setUser({
                     ...user,
                     first_name:e.target.value
                  })
               }
            />
            <input
               type="text" placeholder="Last Name" className="create-inp" value={user.last_name}
               onChange={(e)=>
                  setUser({
                     ...user,
                     last_name:e.target.value
                  })
               }
            />
            <input
               type="email" placeholder="Email" className="create-inp" value={user.email}
               onChange={(e)=>
                  setUser({
                     ...user,
                     email:e.target.value
                  })
               }
            />
            <input
               type="number" placeholder="Phone" className="create-inp" value={user.phone}
               onChange={(e)=>
                  setUser({
                     ...user,
                     phone:e.target.value
                  })
               }
            />
           
            <div className="role-container">
               <p className="role-title">
                  Select Roles
               </p>
               <div className="role-options">
                  <label className="role-label">
                     <input type="checkbox" value="1" checked={user.roles.includes(1)} onChange={handleRoleChange}/>
                     Admin
                  </label>
                  <label className="role-label">
                     <input type="checkbox" value="2"checked={user.roles.includes(2)} onChange={handleRoleChange}/>
                     Manager
                  </label>
                  <label className="role-label">
                     <input type="checkbox" value="3" checked={user.roles.includes(3)} onChange={handleRoleChange}/>
                     Employee
                  </label>
               </div>
            </div>
            <div className="toggle-container">
      <h3 className='status'>User Status -</h3>
   <p className={`toggle-text ${user.is_active ? "active-text" : "inactive-text"}`}>
      {user.is_active ? "Active" : "Inactive"}
   </p>
   <div className={"toggle-switch active"}>
      <div className="toggle-ball"></div>
   </div>
</div>
            <button className="create-btn" onClick={handleCreate}>Create User</button>
         </form>
      </div>
   );
}

export default CreateUser;