const jwt = require("jsonwebtoken");
const {sendResponse} = require("../utils/response");

const verifyToken = (req,res,next) =>{
    try{
        const token = req.headers.authorization?.split(" ")[1];

        if(!token){
            return sendResponse(res,401,false,"Token missing");
        }
     const decode = jwt.verify(token,"mysecretkey");
     req.user = decode;
     next();   
    } catch(err){
        console.log(err.message);
        return sendResponse(res,401,false,"Invalid or expired token");
    }
}

module.exports = verifyToken