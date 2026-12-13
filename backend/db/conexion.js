
const mysql = require("mysql2");

const conexion = mysql.createConnection({
    host: process.env.DB_HOST,
    port: Number(process.env.DB_PORT || 3306),
    user: process.env.DB_USER,
    password: process.env.DB_PASSWORD,
    database: process.env.DB_NAME
});

conexion.connect((error) => {
    if (error) {
        console.error("Error conectando a MySQL:", error.message);
        return;
    }

    console.log("✅ Base de datos conectada correctamente.");
});

module.exports = conexion;
