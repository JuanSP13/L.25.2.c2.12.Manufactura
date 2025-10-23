import Cl_vDirectivos from "./Cl_vDirectivos.js";
import Cl_vOperadores from "./Cl_vOperadores.js";
import Cl_vGeneral from "./Cl_vGeneral.js";
export default class Cl_vEmpresa extends Cl_vGeneral {
    constructor() {
        super({ formName: "mainForm" });
        this._vOperador = new Cl_vOperadores();
        this._vDirectivo = new Cl_vDirectivos();
        this.dataEmpleados = this.crearHTMLElement({ elementName: "dataEmpleados" });
        this.lblTotalPagado = this.crearHTMLElement({ elementName: "lblTotalPagado" });
        this.lblMontoPrimaO = this.crearHTMLElement({ elementName: "lblMontoPrimaO" });
        this.lblMontoAdcnlD = this.crearHTMLElement({ elementName: "lblMontoAdcnlD" });
        this.btAgregarOperador = this.crearHTMLButtonElement({ elementName: "btAgregarOperador",
            onclick: () => {
                this.show({ ver: false });
                this._vOperador.show();
            }
        });
        this.btAgregarDirectivo = this.crearHTMLButtonElement({ elementName: "btAgregarDirectivo",
            onclick: () => {
                this.show({ ver: false });
                this._vDirectivo.show();
            }
        });
        this.dataEmpleados.innerHTML = "";
        this.vOperador.show({ ver: false });
        this.vDirectivo.show({ ver: false });
    }
    //Sets y Gets
    set controlador(controlador) {
        super.controlador = controlador;
        this.vOperador.controlador = controlador;
        this.vDirectivo.controlador = controlador;
    }
    get vOperador() {
        return this._vOperador;
    }
    get vDirectivo() {
        return this._vDirectivo;
    }
    //Reportar
    reportarEmpleado({ dataEmpleado, totalPagado, montoPrimaO, montoAdcnlD }) {
        this.dataEmpleados.innerHTML += `
        <td class="colString">${dataEmpleado.cedula}</td>
        <td class="colString">${dataEmpleado.nombre}</td>
        <td class="colCurrency">${`Bs.${dataEmpleado.sueldoB.toFixed(2)}`}</td>
        <td class="colNumber">${dataEmpleado.horasEx ? dataEmpleado.horasEx : "--"}</td>
        <td class="colString">${dataEmpleado.nocturno ? dataEmpleado.nocturno : "--"}</td>
        <td class="colCurrency">${`Bs.${dataEmpleado.prima.toFixed(2)}`}</td>        
        <td class="colCurrency">${`Bs.${dataEmpleado.adicional.toFixed(2)}`}</td>
        <td class="colCurrency">${`Bs.${dataEmpleado.sueldoMensual.toFixed(2)}`}</td>
        `;
        this.lblTotalPagado.innerHTML = totalPagado.toFixed(2);
        this.lblMontoPrimaO.innerHTML = montoPrimaO.toFixed(2);
        this.lblMontoAdcnlD.innerHTML = montoAdcnlD.toFixed(2);
    }
    show({ ver = true } = { ver: true }) {
        super.show({ ver });
        if (ver) {
            this._vOperador.show({ ver: false });
            this._vDirectivo.show({ ver: false });
        }
    }
}
