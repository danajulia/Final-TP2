import buscarPorId from "../usecases/buscarPorId.js";

function makeUseCases(dao) {
    return {
        buscarPorId: (id) => buscarPorId(id, dao)
    };
}

export default makeUseCases;