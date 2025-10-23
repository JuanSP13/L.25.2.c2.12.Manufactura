export default class Cl_mEmpleado {
    constructor({ cedula, nombre, sueldoB }) {
        this._cedula = "";
        this._nombre = "";
        this._sueldoB = 0;
        this.cedula = cedula;
        this.nombre = nombre;
        this.sueldoB = sueldoB;
    }
    //Sets y Gets
    set cedula(cedula) {
        this._cedula = cedula;
    }
    get cedula() {
        return this._cedula;
    }
    set nombre(nombre) {
        this._nombre = nombre;
    }
    get nombre() {
        return this._nombre;
    }
    set sueldoB(sueldoB) {
        this._sueldoB = +sueldoB;
    }
    get sueldoB() {
        return this._sueldoB;
    }
    //Métodos
    adicional() {
        return 0;
    }
    prima() {
        return 0;
    }
    sueldoMensual() {
        return 0;
    }
    toJSON() {
        return {
            cedula: this.cedula,
            nombre: this.nombre,
            sueldoB: this.sueldoB,
            adicional: this.adicional(),
            prima: this.prima(),
            sueldoMensual: this.sueldoMensual(),
        };
    }
}
