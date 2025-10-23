import Cl_mEmpleado from "./Cl_mEmpleado.js";
export default class Cl_mOperadores extends Cl_mEmpleado {
    constructor({ cedula, nombre, sueldoB, horasEx = 0 }) {
        super({ cedula, nombre, sueldoB });
        this._horasEx = 0;
        this.horasEx = horasEx;
    }
    //Sets y Gets
    set horasEx(horasEx) {
        this._horasEx = +horasEx;
    }
    get horasEx() {
        return this._horasEx;
    }
    //Métodos
    prima() {
        return this.horasEx * 5;
    }
    sueldoMensual() {
        return this.sueldoB + this.prima();
    }
    toJSON() {
        return Object.assign(Object.assign({}, super.toJSON()), { horasEx: this.horasEx });
    }
}
