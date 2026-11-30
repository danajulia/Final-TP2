import MemoryDronDAO from "../dao/memory/MemoryDronDAO.js";
import MemoryZonaDAO from "../dao/memory/MemoryZonaDAO.js";
import makeUseCases from "../usecases/makeUseCases.js";
import makeController from "../controllers/makeController.js";
import makeRouter from "../routes/index.js";

function makeContainer() {
    const dronDAO = new MemoryDronDAO();
    const zonaDAO = new MemoryZonaDAO();
    const useCases = makeUseCases({ dronDAO, zonaDAO });
    const controller = makeController(useCases);

    return makeRouter(controller);
}

export default makeContainer;
