import obtenerTodos from "./obtenerTodos.js";
import crear from "./crear.js";

function makeUseCases(dao) {
    return {
        obtenerTodos: () => obtenerTodos(dao),
        crear: (datos) => crear(datos, dao)
    };
}

export default makeUseCases;
