const {sendResponse} = require("../utils/response");

const authorizeRoles = (roles) =>{
    return (req,res,next) =>{
        const userRoles = req.user.roles.split(",");
        const allowed = roles.some((r)=>(userRoles.includes(r)));

        if(!allowed){
            return sendResponse(res,403,false,"Access Denied");
        }
        next();
    }
}

module.exports = authorizeRoles