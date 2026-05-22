const {getAllUsers,createUsers,getUser,updateUser} = require("./handler");
const authorizeRoles = require("../../Middleware/authorize");
const express = require("express");
const userRouter = express.Router();

userRouter.get("/users",authorizeRoles(["1"]),getAllUsers);
userRouter.post("/users/create",authorizeRoles(["1"]),createUsers);
userRouter.get("/users/:id",authorizeRoles(["1"]),getUser);
userRouter.put("/users/:id",authorizeRoles(["1"]),updateUser);

module.exports = userRouter;