import obtenerTodos from "./obtenerTodos.js";
import registrarDron from "./registrarDron.js";

function makeUseCases({ dronDAO, zonaDAO }) {
    return {
        obtenerTodos: () => obtenerTodos(dronDAO),
        registrarDron: (datos) => registrarDron(datos, dronDAO, zonaDAO)
    };
}

export default makeUseCases;
