const express = require("express");
const router = express.Router();

// Datos de prueba simulados (sin base de datos real por ahora)
const cursosFake = [
    { id: 1, nombre: "Carretillas Elevadoras", empresa_nombre: "Loxam Equipment", fecha_inicio: "2023-10-01" },
    { id: 2, nombre: "PRL Construcción", empresa_nombre: "Construcciones Pérez", fecha_inicio: "2023-11-15" }
];

router.get("/", (req, res) => {
    res.json(cursosFake);
});

module.exports = router;