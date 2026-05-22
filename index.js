const express = require("express");
const router = express.Router();
const userRouter = require("./controllers/Users/index");
const projectRouter = require("./controllers/Projects/index");
const loginRouter = require("./controllers/Login/index");
const verifyToken = require("./Middleware/auth")

router.use(loginRouter);
router.use(verifyToken,userRouter);
router.use(verifyToken,projectRouter);

module.exports = router;