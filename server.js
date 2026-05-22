const express = require("express");
const cors = require("cors");
const db = require("./utils/db");
const router = require("./index");

const app = express();

app.use(cors());
app.use(express.json());
app.use(router);

app.listen(5000,()=>{
    console.log("server running on port 5000")
});

