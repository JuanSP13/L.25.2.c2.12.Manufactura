import Cl_mEmpleado from "./Cl_mEmpleado.js";

export default class Cl_mDirectivos extends Cl_mEmpleado {

    private _nocturno: string = ""

    constructor({
        cedula,
        nombre,
        sueldoB,
        nocturno
    }: {
        cedula: string;
        nombre: string;
        sueldoB: number;
        nocturno: string;
    }) {
        super({cedula, nombre, sueldoB});
        this.nocturno = nocturno;
    }

    //Sets y Gets
    set nocturno(nocturno: string) {
        this._nocturno = nocturno;
    }

    get nocturno(): string {
        return this._nocturno;
    }

    //Métodos

    adicional(): number {
        if (this.nocturno.toUpperCase() === "SI") {
            return this.sueldoB*20/100;
        } else return 0;
    }

    sueldoMensual(): number {
        return this.sueldoB + this.adicional();
    }

    toJSON() {
        return {
            ...super.toJSON(),
            nocturno: this.nocturno
        };
    }
}
