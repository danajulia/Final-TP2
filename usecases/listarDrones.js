async function listarDrones(dronDao) {
    return await dronDao.obtenerTodos();
}

export default listarDrones;
