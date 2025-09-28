const express = require("express");
const cors = require("cors");
const bodyParser = require("body-parser");
const db = require("./db");

const app = express();
const PORT = 3000;

app.use(cors());
app.use(bodyParser.json());
app.use(express.static("public"));

// Obtener todos los empleados
app.get("/empleados", async (req, res) => {
    try {
        const [rows] = await db.query("SELECT * FROM empleados ORDER BY id DESC");
        res.json(rows);
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
});

// Agregar empleado
app.post("/empleados", async (req, res) => {
    const { codigo, nombres, apellidos, direccion, telefono, nacimiento, puesto } = req.body;
    try {
        await db.query(
            "INSERT INTO empleados (codigo, nombres, apellidos, direccion, telefono, nacimiento, puesto) VALUES (?, ?, ?, ?, ?, ?, ?)",
            [codigo, nombres, apellidos, direccion, telefono, nacimiento, puesto]
        );
        res.json({ mensaje: "Empleado agregado con éxito" });
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
});

app.listen(PORT, () => {
    console.log(`✅ Servidor corriendo en http://localhost:${PORT}`);
});
