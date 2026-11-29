import AppError from "../errors/AppError.js";

async function buscarPorId(id, dao) {
    const resultado = await dao.obtenerPorId(id);

    if (!resultado) {
        throw new AppError(
            "RECURSO_NO_ENCONTRADO",
            "No se encontró el recurso solicitado",
            404
        );
    }

    return resultado;
}

export default buscarPorId;