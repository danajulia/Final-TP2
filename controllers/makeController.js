
function makeController(useCases) {
    const controller = {};

    if (useCases.obtenerTodos) {
        controller.obtenerTodos = async (req, res) => {
            const resultado = await useCases.obtenerTodos();
            return res.status(200).json(resultado);
        };
    }

    if (useCases.obtenerPorId) {
        controller.obtenerPorId = async (req, res) => {
            const resultado = await useCases.obtenerPorId(req.params.id);
            return res.status(200).json(resultado);
        };
    }

    if (useCases.registrarDron) {
        controller.registrarDron = async (req, res) => {
            const resultado = await useCases.registrarDron(req.body);

            if (resultado.estado === "validacion_fallida") {
                return res.status(400).json({ guardado: false });
            }

            const statusCode = resultado.estado === "creado" ? 201 : 200;

            return res.status(statusCode).json({
                guardado: true,
                alerta: resultado.alerta
            });
        };
    }

    return controller;
}

export default makeController;
