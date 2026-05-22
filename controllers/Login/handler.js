const loginService = require("./loginServices");
const {sendResponse} = require("../../utils/response");

exports.loginUser = async(req,res) =>{
try {
    const data = await loginService.loginUser(req.body);
    return sendResponse(res,200,true,"Login Successful",data);
} catch (err) {
    return sendResponse(res,401,false,err.message);
}
}