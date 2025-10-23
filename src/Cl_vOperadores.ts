import Cl_vEmpleado from "./Cl_vEmpleado.js";
interface iOperador {
    cedula: string;
    nombre: string;
    sueldoB: number;
    horasEx: number;
}

export default class Cl_vOperadores extends Cl_vEmpleado {
    private divInHorasEx: HTMLElement;
    private inHorasEx: HTMLInputElement;
    private btAceptar: HTMLElement;

    constructor() {
        super();
        this.divInHorasEx = this.crearHTMLElement({elementName: "divInHorasEx"});
        this.inHorasEx = this.crearHTMLInputElement({elementName: "inHorasEx"});
        this.btAceptar = this.crearHTMLButtonElement({elementName: "btAceptarOperador",
            onclick: () => this.controlador?.procesarEmpleadoOperador({
                cedula: this.cedula,
                nombre: this.nombre,
                sueldoB: this.sueldoB,
                horasEx: this.horasEx
            }),
        });
    }
    get horasEx(): number {
        return +this.inHorasEx.value;
    }
    show({ver = true}: {ver?: boolean} = {ver: true}) {
        super.show({ver, nombreTipo: "Operador"});
        this.inHorasEx.value = "";
        this.divInHorasEx.hidden = ver === false;
        this.btAceptar.hidden = ver === false;
    }
}
export { iOperador };