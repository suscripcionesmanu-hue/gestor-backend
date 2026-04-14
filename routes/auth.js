const express = require("express");
const router = express.Router();

// Simulación de login (sin base de datos por ahora para que funcione rápido)
router.post("/login", (req, res) => {
    const { username, password } = req.body;
    
    if (username === "admin" && password === "1234") {
        res.json({ 
            success: true, 
            token: "token_simulado", 
            user: { name: "Manuel", role: "admin" } 
        });
    } else {
        res.status(401).json({ success: false, message: "Credenciales incorrectas" });
    }
});

module.exports = router;