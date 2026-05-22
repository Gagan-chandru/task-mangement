const DB = require("../../utils/db");
const sql = require("./sql");

exports.getAllUsers = async()=>{
const [data] = await DB.query(sql.GET_ALL_USERS);
return data;
};

exports.getUser = async(id)=>{
const [data] = await DB.query(sql.GET_USER,[id]);
return data;
};

exports.getRoles = async(id)=>{
const [data] = await DB.query(sql.GET_ROLE,[id]);
return data;
};

exports.createUser=async(values)=>{
const [data] = await DB.query(sql.CREATE_USER,values);
return data;
};

exports.insertRoles = async(userRoles)=>{
const [data] = await DB.query(sql.INSERT_INTO_USER_ROLES,[userRoles]);
return data;
};

exports.updateUser = async(values)=>{
const [data] = await DB.query(sql.UPDATE_USER,values);
return data;
};

exports.deleteRoles = async(id)=>{
const [data] = await DB.query(sql.DELETE_ROLE,[id]);
return data;
};