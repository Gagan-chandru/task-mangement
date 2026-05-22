module.exports = {
GET_ALL_PROJECTS:"SELECT * FROM projects",
CREATE_PROJECT:`INSERT INTO projects(project_name,project_owner,status_id)
VALUES(?,?,?)`,
GET_ALL_PROJECTS:"SELECT * FROM projects",
GET_PROJECT:"SELECT * FROM projects WHERE id=?",
UPDATE_PROJECT:`UPDATE projects
SET
project_name=?,
project_owner=?,
status_id=?
WHERE id=?`
}
