import BaseDAO from "../interfaces/BaseDao.js";

class MemoryDao extends BaseDAO {
    constructor() {
        super();
        this.datos = [];
    }

    async obtenerTodos() {
        return [...this.datos];
    }

    async obtenerPorId(id) {
        return this.datos.find(dato => dato.id === id) || null;
    }

    async guardar(datos) {
        this.datos.push(datos);
        return datos;
    }

    async actualizar(id, nuevosDatos) {
        const indice = this.datos.findIndex(dato => dato.id === id);

        if (indice === -1) {
            return null;
        }

        this.datos[indice] = {
            ...this.datos[indice],
            ...nuevosDatos
        };

        return this.datos[indice];
    }

    async eliminar(id) {
        const indice = this.datos.findIndex(dato => dato.id === id);

        if (indice === -1) {
            return null;
        }

        const [eliminado] = this.datos.splice(indice, 1);

        return eliminado;
    }
}

export default MemoryDao;
