const projectsDa = require("./projectsDa");

exports.getAllProjects = async() =>{
const data = await projectsDa.getAllProjects();
return data;
};

exports.createProject = async(body)=>{
    const {project_name,project_owner,status_id} = body;
    const values = [project_name,project_owner,status_id];
    const data = await projectsDa.createProject(values);
    return data;
}

exports.getProject = async(id)=>{
return await projectsDa.getProject(id);
}

exports.updateProject = async(id,values)=>{

const oldProject = await projectsDa.getProject(id);
const currentStatus = Number(oldProject.status_id);
const newStatus = Number(values.status_id);

if((newStatus-currentStatus)>1){
throw new Error("Cannot skip status");
}
if(newStatus<currentStatus){
throw new Error("Cannot move backward");
}
return await projectsDa.updateProject([values.project_name,values.project_owner,values.status_id,id]);
}