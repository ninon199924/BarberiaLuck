
require("dotenv").config();

const express = require("express");
const cors = require("cors");

const usuariosRoutes = require("./routes/usuariosRoutes");
const turnosRoutes = require("./routes/turnosRoutes");
const serviciosRoutes = require("./routes/serviciosRoutes");
const profesionalesRoutes = require("./routes/profesionalesRoutes");

const app = express();

app.get("/", (req, res) => {
    res.json({
        ok: true,
        servicio: "API Barbería Luck",
        rutas: ["/saludo", "/usuarios", "/turnos", "/servicios", "/profesionales"]
    });
});

app.use(cors({
    origin: [
        "https://barberia-luck.vercel.app",
        "http://localhost:5173",
        /\.vercel\.app$/
    ],
    credentials: true
}));

app.use(express.json());

// Routes
app.use("/usuarios", usuariosRoutes);
app.use("/turnos", turnosRoutes);
app.use("/servicios", serviciosRoutes);
app.use("/profesionales", profesionalesRoutes);

// Test route
app.get("/saludo", (req, res) => {
    res.send("Servidor de Barbería Luck funcionando");
});

// Start server
const PORT = process.env.PORT || 3000;

app.listen(PORT, () => {
    console.log(`Servidor iniciado en puerto ${PORT}`);
});
