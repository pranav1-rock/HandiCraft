const mysql = require('mysql2');
const pool = mysql.createPool({
    host: 'localhost',
    user: 'root',
    password: '130705',
    database: 'student',
});
module.exports = pool.promise();