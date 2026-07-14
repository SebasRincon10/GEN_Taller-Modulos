class Usuario{
    constructor(nombre,email,esVip=false){
        this.nombre = nombre;
        this.email = email;
        this.esVip = esVip;
    }
    saludo(){
        return `Hola ${this.nombre} bienvenido!`;
    }
}
module.exports = Usuario;