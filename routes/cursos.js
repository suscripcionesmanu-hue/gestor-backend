const express = require("express");
const router = express.Router();

// Base de datos simulada con cursos reales de ConductaGestión
const cursosFake = [
    { 
        id: 1, 
        nombre: "Carretillas Elevadoras", 
        empresa_nombre: "Loxam Equipment", 
        fecha_inicio: "2024-02-10", 
        fecha_fin: "2024-02-12" 
    },
    { 
        id: 2, 
        nombre: "PRL en la Construcción (20h)", 
        empresa_nombre: "Construcciones Pérez S.L.", 
        fecha_inicio: "2024-03-01", 
        fecha_fin: "2024-03-05" 
    },
    { 
        id: 3, 
        nombre: "Plataformas Elevadoras (PEMP)", 
        empresa_nombre: "Alquiler Maquinaria S.L.", 
        fecha_inicio: "2024-01-15", 
        fecha_fin: "2024-01-16" // FECHA PASADA -> Aparecerá como FINALIZADO (Rojo)
    },
    { 
        id: 4, 
        nombre: "Primeros Auxilios y RCP", 
        empresa_nombre: "Clínica Salud Integral", 
        fecha_inicio: "2024-04-20", 
        fecha_fin: "2024-04-20" 
    },
    { 
        id: 5, 
        nombre: "Manipulación Manual de Cargas", 
        empresa_nombre: "LogisTrans Madrid", 
        fecha_inicio: "2024-05-10", 
        fecha_fin: "2024-05-12" 
    },
    { 
        id: 6, 
        nombre: "Riesgo Eléctrico Básico", 
        empresa_nombre: "Instalaciones ElSur", 
        fecha_inicio: "2024-06-01", 
        fecha_fin: "2024-06-03" 
    },
    { 
        id: 7, 
        nombre: "Conducción Eficiente (Eco-driving)", 
        empresa_nombre: "Flotas del Norte", 
        fecha_inicio: "2024-02-28", 
        fecha_fin: "2024-02-28" 
    },
    { 
        id: 8, 
        nombre: "Trabajos en Altura", 
        empresa_nombre: "Montajes Integrales", 
        fecha_inicio: "2025-01-15", 
        fecha_fin: "2025-01-17" // FECHA FUTURA -> Aparecerá como PRÓXIMO (Amarillo)
    }
];

router.get("/", (req, res) => {
    res.json(cursosFake);
});

module.exports = router;