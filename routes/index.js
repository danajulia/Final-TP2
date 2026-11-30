
import { Router } from "express";

function makeRouter(controller) {
    const router = Router();

    router.get("/", controller.listarDrones);
    router.post("/", controller.registrarReporte);

    return router;
}

export default makeRouter;
