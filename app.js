
import express from "express";

// Middlewares
import logger from "./middlewares/logger.js";
import notFound from "./middlewares/notFound.js";
import errorHandler from "./middlewares/errorHandler.js";

// Composición de dependencias
import makeContainer from "./container/container.js";

const app = express();
const router = makeContainer();

// Middlewares generales
app.use(express.json());
app.use(logger);

// Únicos endpoints funcionales del examen: GET y POST /drones
app.use("/drones", router);

// Manejo de rutas inexistentes
app.use(notFound);

// Manejo centralizado de errores
app.use(errorHandler);

const PORT = 3000;

app.listen(PORT, () => {
    console.log(`Servidor escuchando en el puerto ${PORT}`);
});
