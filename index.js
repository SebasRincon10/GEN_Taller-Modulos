const Usuario = require('./usuario');
const Producto = require('./producto');
const Carrito = require('./carrito');
const {esEmailValido} = require('./utilidades.js');

const usuario1 = new Usuario("Sebas Rincón","sebasrincon.10@hotmail.com",false);
esEmailValido(usuario1.email) ? console.log("Email Valido y Legal") : console.log("Email Invalido e Ilegal");
const produc1 = new Producto("Celular Iphone 17", 7000000,'Celulares',50);
const produc2 =new Producto ('PC Acer Gaming', 3000000,'Computadores', 15);

const carrito1 = new Carrito(usuario1,produc2);
carrito1.agregar(produc1, 50);
carrito1.agregar(produc2, 10);
carrito1.recibo(carrito1.total(carrito1.subtotal(),usuario1.esVip))