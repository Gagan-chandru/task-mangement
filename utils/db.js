const mysql = require("mysql2");

const db = mysql.createConnection({
    host: "localhost",
    user: "root",
    password:"Shamala@123#",
    database:"task_management"
})

db.connect((err)=>{
    if(err){
        console.log(err);
    }
    else{
        console.log("connected to Mysql");
    }
});

module.exports = {
    query:(sql,values) =>{
        return db.promise().query(sql,values)
    }
}