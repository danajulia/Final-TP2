
import { Router } from "express";

function makeRouter(controller) {
    const router = Router();

    if (controller.obtenerTodos) {
        router.get("/", controller.obtenerTodos);
    }

    if (controller.obtenerPorId) {
        router.get("/:id", controller.obtenerPorId);
    }

    if (controller.crear) {
        router.post("/", controller.crear);
    }

    if (controller.actualizar) {
        router.put("/:id", controller.actualizar);
    }

    if (controller.eliminar) {
        router.delete("/:id", controller.eliminar);
    }

    return router;
}

export default makeRouter;
