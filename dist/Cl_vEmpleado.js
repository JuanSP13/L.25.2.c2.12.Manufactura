import Cl_vGeneral from "./Cl_vGeneral.js";
export default class Cl_vEmpleado extends Cl_vGeneral {
    constructor() {
        super({ formName: "empleadoForm" });
        this.lblTipo = this.crearHTMLElement({ elementName: "lblTipo" });
        this.inCedula = this.crearHTMLInputElement({ elementName: "inCedula" });
        this.inNombre = this.crearHTMLInputElement({ elementName: "inNombre" });
        this.inSueldoB = this.crearHTMLInputElement({ elementName: "inSueldoB" });
        this.btCancelar = this.crearHTMLButtonElement({ elementName: "btCancelar",
            onclick: () => {
                var _a;
                this.show({ ver: false });
                (_a = this.controlador) === null || _a === void 0 ? void 0 : _a.vista.show();
            }
        });
    }
    //Gets
    get cedula() {
        return this.inCedula.value;
    }
    get nombre() {
        return this.inNombre.value;
    }
    get sueldoB() {
        return +this.inSueldoB.value;
    }
    show({ ver = true, nombreTipo = "", }) {
        super.show({ ver });
        this.lblTipo.innerHTML = nombreTipo;
        this.inCedula.value = "";
        this.inNombre.value = "";
        this.inSueldoB.value = "";
        this.inCedula.focus();
    }
}
