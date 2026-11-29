function makeUseCases(dao, useCases) {
    const result = {};

    for (const [nombre, casoDeUso] of Object.entries(useCases)) {
        result[nombre] = (...args) => casoDeUso(...args, dao);
    }

    return result;
}

export default makeUseCases;