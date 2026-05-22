module.exports = {
GET_ALL_USERS:`select u.*, group_concat(ur.role_id) as roles 
from users u
left join user_roles ur
on u.id = ur.user_id
group by u.id`,
GET_USER:"SELECT * FROM users WHERE id=?",
CREATE_USER:"insert into users (first_name,last_name,email,phone,password,is_active) values(?,?,?,?,?,?)",
INSERT_INTO_USER_ROLES:"insert into user_roles(user_id,role_id) values ?",
GET_ROLE:"select role_id from user_roles where user_id = ?",
UPDATE_USER:"update users set first_name = ?,last_name = ?,email = ?,phone = ?,is_active = ? where id = ?",
DELETE_ROLE:"delete from user_roles where user_id = ?",
}