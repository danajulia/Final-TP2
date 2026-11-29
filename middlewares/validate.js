
import AppError from "../errors/AppError.js";

function validate(reglas) {
    return (req, res, next) => {
        const errores = [];

        for (const [campo, regla] of Object.entries(reglas)) {
            const valor = req.body[campo];

            if (regla.required && (valor === undefined || valor === null || valor === "")) {
                errores.push(`El campo ${campo} es obligatorio`);
                continue;
            }

            if (valor === undefined || valor === null) {
                continue;
            }

            if (regla.type && typeof valor !== regla.type) {
                errores.push(`El campo ${campo} debe ser de tipo ${regla.type}`);
                continue;
            }

            if (regla.min !== undefined && valor < regla.min) {
                errores.push(`El campo ${campo} debe ser mayor o igual a ${regla.min}`);
            }

            if (regla.max !== undefined && valor > regla.max) {
                errores.push(`El campo ${campo} debe ser menor o igual a ${regla.max}`);
            }

            if (regla.minLength !== undefined && valor.length < regla.minLength) {
                errores.push(`El campo ${campo} debe tener al menos ${regla.minLength} caracteres`);
            }

            if (regla.maxLength !== undefined && valor.length > regla.maxLength) {
                errores.push(`El campo ${campo} no puede superar ${regla.maxLength} caracteres`);
            }

            if (regla.enum && !regla.enum.includes(valor)) {
                errores.push(`El valor de ${campo} no es válido`);
            }
        }

        if (errores.length > 0) {
            return next(
                new AppError(
                    "ERROR_VALIDACION",
                    "Los datos enviados no son válidos",
                    400,
                    errores
                )
            );
        }

        next();
    };
}

export default validate;
