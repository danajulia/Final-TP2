import MemoryDao from "../dao/memory/MemoryDao.js";
import makeUseCases from "../usecases/makeUseCases.js";
import makeController from "../controllers/makeController.js";
import makeRouter from "../routes/index.js";

function makeContainer() {
    const dao = new MemoryDao();
    const useCases = makeUseCases(dao);
    const controller = makeController(useCases);

    return makeRouter(controller);
}

export default makeContainer;
