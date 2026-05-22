const {getProject,updateProject,getAllProjects,createProject} = require("./handler");
const express = require("express");
const authorizeRoles = require("../../Middleware/authorize");
const projectRouter = express.Router();

projectRouter.get("/projects",authorizeRoles(["1","2"]),getAllProjects);
projectRouter.post("/projects/create",authorizeRoles(["1","2"]),createProject);
projectRouter.get("/projects/:id",authorizeRoles(["1","2"]),getProject);
projectRouter.put("/projects/:id",authorizeRoles(["1","2"]),updateProject);

module.exports = projectRouter;

