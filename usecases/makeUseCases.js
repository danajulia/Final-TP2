import listarDrones from "./listarDrones.js";
import registrarReporte from "./registrarReporte.js";

function makeUseCases({ dronDao, zonaDao }) {
    return {
        listarDrones: () => listarDrones(dronDao),
        registrarReporte: (datos) => registrarReporte(datos, dronDao, zonaDao)
    };
}

export default makeUseCases;
