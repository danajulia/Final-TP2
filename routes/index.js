
import { Router } from "express";

function makeRouter(controller) {
    const router = Router();

    router.get("/", controller.obtenerTodos);
    router.post("/", controller.registrarDron);

    return router;
}

export default makeRouter;
