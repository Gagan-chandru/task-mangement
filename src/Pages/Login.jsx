import {useState} from "react";
import {useNavigate} from "react-router-dom";
import { loginUser } from "../Services/api";
import "../styles/login.css";

function Login(){
   const navigate = useNavigate();
   const [email,setEmail] = useState("");
   const [password,setPassword] = useState("");
   const [login,setLogin] = useState(false);
   const [message,setMessage] = useState("");

   async function handleSubmit(e){
     e.preventDefault();
     setLogin(true);
     try {
        if(email !=="" && password !==""){
        const res = await loginUser({email,password});
        if(res.data.success){
           setEmail("");
           setPassword("");
           localStorage.setItem("token",res.data.data.token);
           localStorage.setItem("user",JSON.stringify(res.data.data.user));
           navigate("/welcome");
        }
        else{
            setMessage(res.data.message)
        }
        }
     } catch(err){
            setMessage(err.response?.data?.message || "Login Failed");
     }
   }

    return(
        <>
        <form onSubmit={handleSubmit}>
        <div className="container">
            <div className="card">
        <div className="login login-left">
            <h1>Login</h1>
            {message !== "" && <p className="error">{message}</p>}
            <input  className="inp_login" type="text" placeholder="email" value={email} onChange={(e)=>{setEmail(e.target.value)}}/>
            {(login === true && email === "") && <p className="error">Please Enter email</p>}
            <input className="inp_login" type="password" placeholder="Password" value={password} onChange={(e)=>{setPassword(e.target.value)}}/>
            {(login === true && password === "") && <p className="error">Please Enter Password</p>}
            <button className="btn btn-left" type="submit">Login</button>
        </div>
        </div>
</div>
</form>
        </>
    )
}
export default Login;