class Producto {
    constructor(nombre, precio, categoria, stock){
    this.nombre = nombre;
    this.precio = precio;
    this.categoria = categoria;
    this.stock = stock;
    }
    hayStock(pedido){
        return this.stock >= pedido;
    }
    ficha(){
        return `Nombre: ${this.nombre}, Precio: $${this.precio}, Categoria: ${this.categoria}, Stock: ${this.stock}`;
    }
}

module.exports = Producto;
