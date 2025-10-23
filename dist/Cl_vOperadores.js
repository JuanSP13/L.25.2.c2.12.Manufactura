import Cl_vEmpleado from "./Cl_vEmpleado.js";
export default class Cl_vOperadores extends Cl_vEmpleado {
    constructor() {
        super();
        this.divInHorasEx = this.crearHTMLElement({ elementName: "divInHorasEx" });
        this.inHorasEx = this.crearHTMLInputElement({ elementName: "inHorasEx" });
        this.btAceptar = this.crearHTMLButtonElement({ elementName: "btAceptarOperador",
            onclick: () => {
                var _a;
                return (_a = this.controlador) === null || _a === void 0 ? void 0 : _a.procesarEmpleadoOperador({
                    cedula: this.cedula,
                    nombre: this.nombre,
                    sueldoB: this.sueldoB,
                    horasEx: this.horasEx
                });
            },
        });
    }
    get horasEx() {
        return +this.inHorasEx.value;
    }
    show({ ver = true } = { ver: true }) {
        super.show({ ver, nombreTipo: "Operador" });
        this.inHorasEx.value = "";
        this.divInHorasEx.hidden = ver === false;
        this.btAceptar.hidden = ver === false;
    }
}
