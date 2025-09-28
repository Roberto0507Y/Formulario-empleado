const mysql = require("mysql2");

const pool = mysql.createPool({
    host: "localhost",
    user: "root",
    password: "Umg2025@",   // tu contraseña de MySQL
    database: "empresa"
});

module.exports = pool.promise();
