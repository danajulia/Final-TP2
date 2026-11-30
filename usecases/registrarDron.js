import detectarAlerta from "./detectarAlerta.js";

function reporteValido(reporte) {
    return reporte !== null &&
        typeof reporte === "object" &&
        !Array.isArray(reporte) &&
        typeof reporte.id === "string" &&
        /^[A-Za-z0-9]{6}$/.test(reporte.id) &&
        Number.isFinite(reporte.latitud) &&
        Number.isFinite(reporte.longitud) &&
        Number.isFinite(reporte.altura) &&
        reporte.altura >= 0;
}

async function registrarDron(datos, dronDAO, zonaDAO) {
    if (!reporteValido(datos)) {
        return { estado: "validacion_fallida" };
    }

    const dron = {
        id: datos.id,
        latitud: datos.latitud,
        longitud: datos.longitud,
        altura: datos.altura,
        fechaActualizacion: new Date()
    };

    const dronExistente = await dronDAO.obtenerPorId(dron.id);

    if (dronExistente) {
        await dronDAO.actualizar(dron.id, dron);
    } else {
        await dronDAO.guardar(dron);
    }

    const alerta = await detectarAlerta(dron, zonaDAO);

    return {
        estado: dronExistente ? "actualizado" : "creado",
        alerta
    };
}

export default registrarDron;
