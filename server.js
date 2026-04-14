const express = require("express");
const cors = require("cors");

const app = express();

app.use(cors());
app.use(express.json());

// Rutas
app.use("/auth", require("./routes/auth"));
app.use("/cursos", require("./routes/cursos"));

app.listen(4000, () => {
    console.log("Servidor activo en puerto 4000");
});