const usersService = require("./usersService");

const getAllUsers = async(req,res) =>{
    try {
         const data = await usersService.getAllUsers();
         return res.status(200).json({success:true,
            message:"Users fetched successfuly",
            data
        });
    }catch (err){
        return res.status(500).json({success:false,
                message:"Failed to fetch user"});
    }
}

const createUsers = async(req,res) =>{
    try {
       await usersService.createUser(req.body);
        return res.status(201).json({success:true,
            message:"User created successfuly",
        });
    } catch (err){
        return res.status(500).json({success:false,
                message:"could not create user"
            })
    }
}

const getUser = async(req,res) =>{
    const id = req.params.id;
    try {
        const data = await usersService.getUser(id);
        if(!data){
            return res.status(404).json({success:false,
                message:"User not found"});
        }
        return res.status(200).json({success:true,
                message:"User fetched",data});
    } catch (err) {
        return res.status(500).json({success:false,
                message:"Failed to fetch user"});
    }
};

const updateUser = async(req,res) =>{
    const id = req.params.id;
        try {
            const data = await usersService.updateUser(id,req.body)
            if(data.affectedRows === 0){
            return res.status(404).json({success:false,
                message:"User not found"});
            }
            return res.status(200).json({
                    success:true,
                    message:"User updated successfully"
                })
        } catch (err) {
            return res.status(500).json({success:false,
                message:"Failed to update user"});
        }
    }

module.exports = {
    getAllUsers,
    getUser,
    createUsers,
    updateUser
}