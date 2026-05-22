const usersDa = require("./usersDa");

exports.getAllUsers = async()=>{
const data = await usersDa.getAllUsers();
return data;
};

exports.getUser = async(id)=>{
const userData = await usersDa.getUser(id);
const roleData = await usersDa.getRoles(id);

const user = userData[0];

user.roles = roleData.map((r)=>r.role_id);
return user;
};

exports.createUser = async(body)=>{

const {first_name,last_name,email,phone,password,roles,is_active} = body;
const values = [first_name,last_name,email,phone,password,is_active];
const data = await usersDa.createUser(values);

const userId = data.insertId;

const userRoles = roles.map((r)=>[userId,r]);
await usersDa.insertRoles(userRoles);
};

exports.updateUser = async(id,body)=>{

const {first_name,last_name,email,phone,roles,is_active}=body;
const values = [first_name,last_name,email,phone,is_active,id];

const data = await usersDa.updateUser(values);
await usersDa.deleteRoles(id);

const userRoles = roles.map((r)=>[id,r]);
await usersDa.insertRoles(userRoles);

return data;
};
