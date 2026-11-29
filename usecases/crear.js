async function crear(datos, dao) {
    return await dao.guardar(datos);
}

export default crear;