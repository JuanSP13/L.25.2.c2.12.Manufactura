export default class Cl_mEmpleado {
    private _cedula: string = "";
    private _nombre: string = "";
    private _sueldoB: number = 0;

    constructor({ cedula, nombre, sueldoB 
    }: { cedula: string; 
        nombre: string; 
        sueldoB: number
    }) {
        this.cedula = cedula;
        this.nombre = nombre;
        this.sueldoB = sueldoB;
    }
    //Sets y Gets
    set cedula(cedula: string) {
        this._cedula = cedula;
    }
    get cedula(): string {
        return this._cedula;
    }
    set nombre(nombre: string) {
        this._nombre = nombre;
    }
    get nombre(): string {
        return this._nombre;
    }
    set sueldoB(sueldoB: number) {
        this._sueldoB = +sueldoB;
    }
    get sueldoB(): number {
        return this._sueldoB;
    }
    //Métodos
    adicional(): number {
        return 0;
    }

    prima(): number {
        return 0;
    }

    sueldoMensual(): number {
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
