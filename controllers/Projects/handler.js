const projectsService = require("./projectsService");
const {sendResponse} = require("../../utils/response");

const getAllProjects = async(req,res) =>{
    try {
         const data = await projectsService.getAllProjects();
         return sendResponse(res,200,true,"Projects fetched successfully",data);
    }catch (err){
        return sendResponse(res,500,false,"Failed to fetch Projects");
    }
}

const createProject = async(req,res) =>{
    try {
       await projectsService.createProject(req.body);
        return sendResponse(res,201,true,"Project created successfuly")
        }
    catch (err){
        return sendResponse(res,500,false,"could not create Project")
    }
}

const getProject = async(req,res)=>{
try{
const data = await projectsService.getProject(req.params.id);
return sendResponse(res,200,true,"Project fetched successfuly",data)
}
catch(err){
console.log(err);
return sendResponse(res,500,false,"Could not fetch project")
}
};

const updateProject = async(req,res)=>{
try{
await projectsService.updateProject(req.params.id,req.body);
return sendResponse(res,200,true,"Project updated successfuly") 
}
catch(err){
console.log(err);
return sendResponse(res,500,false,err.message)
}
}

module.exports = {
    getAllProjects,
    createProject,
    getProject,
    updateProject
}