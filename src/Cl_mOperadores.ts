import Cl_mEmpleado from "./Cl_mEmpleado.js";

export default class Cl_mOperadores extends Cl_mEmpleado {
    
    private _horasEx: number = 0;

    constructor({
        cedula, 
        nombre, 
        sueldoB, 
        horasEx = 0
    }: {
        cedula: string; 
        nombre: string; 
        sueldoB: number; 
        horasEx: number
    }) {
        super({cedula, nombre, sueldoB});
        this.horasEx = horasEx;
    }

    //Sets y Gets

    set horasEx(horasEx: number) {
        this._horasEx = +horasEx;
    }

    get horasEx(): number {
        return this._horasEx;
    }

    //Métodos

    prima(): number {
        return this.horasEx * 5;
    }

    sueldoMensual(): number {
        return this.sueldoB + this.prima();
    }

    toJSON() {
        return {
            ...super.toJSON(),
            horasEx: this.horasEx
        };
    }
}