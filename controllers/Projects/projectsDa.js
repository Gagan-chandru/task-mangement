const DB = require("../../utils/db");
const sql = require("./sql");

exports.getAllProjects = async()=>{
const [data] = await DB.query(sql.GET_ALL_PROJECTS);
return data;
};

exports.createProject = async(values)=>{
const [data] = await DB.query(sql.CREATE_PROJECT,values);
return data;
};

exports.getProject = async(id)=>{
const [data] = await DB.query(sql.GET_PROJECT,[id]);
return data[0];
}

exports.updateProject = async(values)=>{
const [data] = await DB.query(sql.UPDATE_PROJECT,values);
return data;
}