
function makeController(useCases) {
    const controller = {};

    if (useCases.listarDrones) {
        controller.listarDrones = async (req, res) => {
            const resultado = await useCases.listarDrones();
            return res.status(200).json(resultado);
        };
    }

    if (useCases.registrarReporte) {
        controller.registrarReporte = async (req, res) => {
            const resultado = await useCases.registrarReporte(req.body);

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
