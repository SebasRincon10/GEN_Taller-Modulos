const {formatearPrecio,calcularDescuento} = require("./utilidades.js");
const Usuario = require("./usuario");
const Producto = require("./producto");
class Carrito{
    constructor(usuario,producto,items=[]){
        this.items = items;
        this.usuario = usuario;
        this.producto = producto;
    }
    agregar(producto,cantidad){
        if(producto.hayStock(cantidad)){
            this.items.push({producto: producto,cantidad: cantidad});
            console.log(`Confirmado! se agrego ${cantidad} ${producto.nombre} al carrito`);
        } else {
            console.log(`Sin Stock`);   
        }
    }
    // subtotal(){
    //     for (let i = 0; i < this.items.length; i++) {
    //         const item = this.items[i];
    //         const subtotal = item.producto.precio * item.cantidad;
    //         return subtotal;
    //     }
    // }
    subtotal(){
         let subtotal = 0;
        for (let item of this.items) {
            subtotal += item.producto.precio * item.cantidad;
        }
        return subtotal;
    }
    total(){
        if(this.usuario.esVip){
            const total = calcularDescuento(this.subtotal());
            return total;
        } else {
            return this.subtotal();
        }
    }
    recibo(){
        const total = this.total();
        console.log(
            this.usuario.saludo()+"\n"+
            this.items.map(item => `Nombre: ${item.producto.nombre}, Cantidad: ${item.cantidad}, Precio: ${formatearPrecio(item.producto.precio)}`)
            .join("\n") + "\n" +
            `Total: ${formatearPrecio(total)}`
        );
    }
}

module.exports = Carrito;