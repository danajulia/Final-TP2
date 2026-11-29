import AppError from "../errors/AppError.js";

function validate(schema) {
    return (req, res, next) => {
        const resultado = schema.safeParse(req.body);

        if (!resultado.success) {
            return next(
                new AppError(
                    "ERROR_VALIDACION",
                    "Los datos enviados no son válidos",
                    400,
                    resultado.error.issues
                )
            );
        }

        req.body = resultado.data;

        next();
    };
}

export default validate;