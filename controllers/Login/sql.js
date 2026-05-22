module.exports = {
LOGIN_USER:`select u.*, group_concat(ur.role_id) as roles
from users u 
left join user_roles ur
on u.id = ur.user_id
where u.email =?
group by u.id` 
}
