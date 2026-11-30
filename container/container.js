import MemoryDronDao from "../dao/memory/MemoryDronDao.js";
import MemoryZonaDao from "../dao/memory/MemoryZonaDao.js";
import makeUseCases from "../usecases/makeUseCases.js";
import makeController from "../controllers/makeController.js";
import makeRouter from "../routes/index.js";

function makeContainer() {
    const dronDao = new MemoryDronDao();
    const zonaDao = new MemoryZonaDao();
    const useCases = makeUseCases({ dronDao, zonaDao });
    const controller = makeController(useCases);

    return makeRouter(controller);
}

export default makeContainer;
