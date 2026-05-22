const sql = require("./sql");
const DB = require("../../utils/db");

exports.loginUser = async(email) =>{
    const [rows] = await DB.query(sql.LOGIN_USER,[email]);
    return rows[0];
}