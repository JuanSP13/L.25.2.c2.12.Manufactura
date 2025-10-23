import Cl_vGeneral from "./Cl_vGeneral.js";

export default class Cl_vEmpleado extends Cl_vGeneral {
    private inCedula: HTMLInputElement;
    private inNombre: HTMLInputElement;
    private inSueldoB: HTMLInputElement;
    private lblTipo: HTMLElement;
    private btCancelar: HTMLButtonElement;
    
    constructor() {
        super({formName: "empleadoForm"});
        this.lblTipo = this.crearHTMLElement({ elementName: "lblTipo"});
        this.inCedula = this.crearHTMLInputElement({ elementName: "inCedula"});
        this.inNombre = this.crearHTMLInputElement({ elementName: "inNombre"});
        this.inSueldoB = this.crearHTMLInputElement({ elementName: "inSueldoB"});
        this.btCancelar = this.crearHTMLButtonElement({ elementName: "btCancelar",
            onclick: () => {
                this.show({ver: false});
                this.controlador?.vista.show();
            }
        });
    }
    //Gets
    get cedula(): string {
        return this.inCedula.value;
    }

    get nombre(): string {
        return this.inNombre.value;
    }

    get sueldoB(): number {
        return +this.inSueldoB.value;
    }

    show({
        ver = true,
        nombreTipo = "",
    }: {
        ver?: boolean;
        nombreTipo?: string;
    }): void {
        super.show({ver});
        this.lblTipo.innerHTML = nombreTipo;
        this.inCedula.value = "";
        this.inNombre.value = "";
        this.inSueldoB.value = "";
        this.inCedula.focus();
    }
}