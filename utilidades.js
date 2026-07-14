function formatearPrecio(precio) {
    return `$${precio.toLocaleString("es-CO")}`;
}

function esEmailValido(email) {
    const patron = /.+@.+\..+/;
    return patron.test(email);
}

function calcularDescuento(precio, porcentaje) {
    const descuento = precion * (porcentaje / 100);
    return precio - descuento;
}

module.exports = {
    formatearPrecio,
    esEmailValido,
    calcularDescuento
};