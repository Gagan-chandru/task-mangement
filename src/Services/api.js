import axios from "axios";

const API = axios.create({
    baseURL:"http://localhost:5000"
});

API.interceptors.request.use((req)=>{
    const token = localStorage.getItem("token");

    if(token){
        req.headers.Authorization = `Bearer ${token}`;
    }
    return req;
});

const loginUser = (userdata) =>{
    return API.post("/",userdata);
}

const createUsers = (userdata) =>{
    return API.post("/users/create",userdata);
}

const createProject = (userdata) =>{
    return API.post("/projects/create",userdata);
}

const getAllUsers = () =>{
    return API.get("/users");
}

const getAllProjects = () =>{
    return API.get("/projects");
}

const getUser = (id) =>{
    return API.get(`/users/${id}`);
}

const getProject = (id) =>{
    return API.get(`/projects/${id}`);
}

const updateProject = (id,projectdata) =>{
    return API.put(`/projects/${id}`,projectdata);
}

const editUser = (id) =>{
    return API.get(`/users/${id}`);
}

const updateUser = (id,userdata) =>{
    return API.put(`/users/${id}`,userdata);
}

const deleteUser = (id) =>{
    return API.delete(`/user/${id}`);
}

export {
loginUser,
createUsers,
getUser,
editUser,
updateUser,
getAllUsers,
getAllProjects,
createProject,
getProject,
updateProject
}