import Cl_mEmpresa from "./Cl_mEmpresa.js";
import Cl_mEmpleado from "./Cl_mEmpleado.js";
import Cl_mDirectivos from "./Cl_mDirectivos.js";
import Cl_mOperadores from "./Cl_mOperadores.js";
import Cl_vEmpresa from "./Cl_vEmpresa.js";
import { iOperador } from "./Cl_vOperadores.js";
import { iDirectivo } from "./Cl_vDirectivos.js";

export default class Cl_controlador {
    public modelo: Cl_mEmpresa;
    public vista: Cl_vEmpresa;

    constructor(modelo: Cl_mEmpresa, vista: Cl_vEmpresa) {
        this.modelo = modelo;
        this.vista = vista;
    }
    procesarEmpleadoOperador(data: iOperador) {
        let mOperador = new Cl_mOperadores({
            cedula: data.cedula,
            nombre: data.nombre,
            sueldoB: data.sueldoB,
            horasEx: data.horasEx,
        });
        this.modelo.procesarEmpleado(mOperador);
        this.reportarEmpleado({mEmpleado: mOperador});
    }

    procesarEmpleadoDirectivo(data: iDirectivo) {
        let mDirectivo = new Cl_mDirectivos({
            cedula: data.cedula,
            nombre: data.nombre,
            sueldoB: data.sueldoB,
            nocturno: data.nocturno,
        });
        this.modelo.procesarEmpleado(mDirectivo);
        this.reportarEmpleado({mEmpleado: mDirectivo});
    }

    reportarEmpleado({mEmpleado}: {mEmpleado: Cl_mEmpleado}) {
        this.vista.reportarEmpleado({
            dataEmpleado: mEmpleado.toJSON(),
            totalPagado: this.modelo.totalPagado(),
            montoPrimaO: this.modelo.montoPrimaO(),
            montoAdcnlD: this.modelo.montoAdcnlD(),
        });
        this.vista.show();
    }
}