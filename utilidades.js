function formatearPrecio(precio) {
    return `$${precio.toLocaleString("es-CO")}`;
}

function esEmailValido(email) {
    const patron = /.+@.+\..+/;
    return patron.test(email);
}

function calcularDescuento(precio) {
    const descuento = precio * (10 / 100);
    return precio - descuento;
}

module.exports = {
    formatearPrecio,
    esEmailValido,
    calcularDescuento
};