
import express from "express";

// Middlewares
import logger from "./middlewares/logger.js";
import notFound from "./middlewares/notFound.js";
import errorHandler from "./middlewares/errorHandler.js";

// DAO
import MemoryDao from "./dao/memory/MemoryDao.js";

// Use Cases
import obtenerTodos from "./usecases/obtenerTodos.js";
import crear from "./usecases/crear.js";

// Factories
import makeUseCases from "./factories/useCasesFactory.js";
import makeController from "./controllers/makeController.js";
import makeRouter from "./routes/index.js";

const app = express();

// 1. Creamos el DAO
const dao = new MemoryDao();

// 2. Construimos los casos de uso
const useCases = makeUseCases(dao, {
    obtenerTodos,
    crear
});

// 3. Construimos el controller
const controller = makeController(useCases);

// 4. Construimos el router
const router = makeRouter(controller);

// Middlewares generales
app.use(express.json());
app.use(logger);

// Rutas
app.use("/api", router);

// Manejo de rutas inexistentes
app.use(notFound);

// Manejo centralizado de errores
app.use(errorHandler);

const PORT = 3000;

app.listen(PORT, () => {
    console.log(`Servidor escuchando en el puerto ${PORT}`);
});
