const {loginUser} = require("./handler");
const express = require("express");
const loginRouter = express.Router();

loginRouter.post("/",loginUser);

module.exports = loginRouter