import DronDao from "../interfaces/DronDao.js";

class MemoryDronDao extends DronDao {
    constructor() {
        super();
        this.drones = new Map();
    }

    async obtenerTodos() {
        return [...this.drones.values()];
    }

    async obtenerPorId(id) {
        return this.drones.get(id) || null;
    }

    async guardar(dron) {
        this.drones.set(dron.id, dron);
        return dron;
    }

    async actualizar(id, nuevosDatos) {
        const dronExistente = this.drones.get(id);

        if (!dronExistente) {
            return null;
        }

        const dronActualizado = { ...dronExistente, ...nuevosDatos, id };
        this.drones.set(id, dronActualizado);

        return dronActualizado;
    }
}

export default MemoryDronDao;
