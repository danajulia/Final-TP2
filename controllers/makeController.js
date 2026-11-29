
function makeController(useCases) {
    const controller = {};

    if (useCases.obtenerTodos) {
        controller.obtenerTodos = async (req, res) => {
            const resultado = await useCases.obtenerTodos(req.query);
            return res.status(200).json(resultado);
        };
    }

    if (useCases.obtenerPorId) {
        controller.obtenerPorId = async (req, res) => {
            const resultado = await useCases.obtenerPorId(req.params.id);
            return res.status(200).json(resultado);
        };
    }

    if (useCases.crear) {
        controller.crear = async (req, res) => {
            const resultado = await useCases.crear(req.body);
            return res.status(201).json(resultado);
        };
    }

    if (useCases.actualizar) {
        controller.actualizar = async (req, res) => {
            const resultado = await useCases.actualizar(req.params.id, req.body);
            return res.status(200).json(resultado);
        };
    }

    if (useCases.eliminar) {
        controller.eliminar = async (req, res) => {
            await useCases.eliminar(req.params.id);
            return res.status(204).send();
        };
    }

    return controller;
}

export default makeController;
