const loginDa = require("./loginDa");
const jwt = require("jsonwebtoken");
const bcrypt = require("bcrypt");

exports.loginUser = async(body) =>{
    const {email,password} = body;
const user = await loginDa.loginUser(email);

if(!user){
    throw new Error("User not found");
}
if(user.password !== password){
    throw new Error("Wrong Password");
}
const token = jwt.sign({
      id:user.Id,
      roles:user.roles
},
  "mysecretkey",
  {
    expiresIn:"1h"
  }
);
return{
    token,
    user:{
        id:user.Id,
        roles:user.roles,
        first_name:user.first_name,
        email:user.email,
    }
}
}