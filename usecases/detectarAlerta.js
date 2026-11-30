function distanciaGPS(lat1, lon1, lat2, lon2) {
    const R = 6371000;
    const dLat = (lat2 - lat1) * Math.PI / 180;
    const dLon = (lon2 - lon1) * Math.PI / 180;
    const lat1Rad = lat1 * Math.PI / 180;
    const lat2Rad = lat2 * Math.PI / 180;
    const aCalculada = Math.sin(dLat / 2) ** 2 +
        Math.cos(lat1Rad) * Math.cos(lat2Rad) *
        Math.sin(dLon / 2) ** 2;
    const a = Math.min(1, aCalculada);
    const c = 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a));

    return R * c;
}

async function detectarAlerta(dron, zonaDao) {
    const zonas = await zonaDao.obtenerTodas();
    let alertaMasCercana = null;

    for (const zona of zonas) {
        const distancia = distanciaGPS(
            dron.latitud,
            dron.longitud,
            zona.latitud,
            zona.longitud
        );

        if (
            distancia < 120 &&
            dron.altura < zona.alturaMaxima &&
            (!alertaMasCercana || distancia < alertaMasCercana.distanciaGPS)
        ) {
            alertaMasCercana = {
                idZona: zona.idZona,
                nombre: zona.nombre,
                distanciaGPS: distancia,
                altura: dron.altura
            };
        }
    }

    return alertaMasCercana;
}

export default detectarAlerta;
