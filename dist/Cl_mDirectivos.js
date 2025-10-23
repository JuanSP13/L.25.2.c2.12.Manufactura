import Cl_mEmpleado from "./Cl_mEmpleado.js";
export default class Cl_mDirectivos extends Cl_mEmpleado {
    constructor({ cedula, nombre, sueldoB, nocturno }) {
        super({ cedula, nombre, sueldoB });
        this._nocturno = "";
        this.nocturno = nocturno;
    }
    //Sets y Gets
    set nocturno(nocturno) {
        this._nocturno = nocturno;
    }
    get nocturno() {
        return this._nocturno;
    }
    //Métodos
    adicional() {
        if (this.nocturno.toUpperCase() === "SI") {
            return this.sueldoB * 20 / 100;
        }
        else
            return 0;
    }
    sueldoMensual() {
        return this.sueldoB + this.adicional();
    }
    toJSON() {
        return Object.assign(Object.assign({}, super.toJSON()), { nocturno: this.nocturno });
    }
}
