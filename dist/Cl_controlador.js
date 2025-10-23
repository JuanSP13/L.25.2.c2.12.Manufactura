import Cl_mDirectivos from "./Cl_mDirectivos.js";
import Cl_mOperadores from "./Cl_mOperadores.js";
export default class Cl_controlador {
    constructor(modelo, vista) {
        this.modelo = modelo;
        this.vista = vista;
    }
    procesarEmpleadoOperador(data) {
        let mOperador = new Cl_mOperadores({
            cedula: data.cedula,
            nombre: data.nombre,
            sueldoB: data.sueldoB,
            horasEx: data.horasEx,
        });
        this.modelo.procesarEmpleado(mOperador);
        this.reportarEmpleado({ mEmpleado: mOperador });
    }
    procesarEmpleadoDirectivo(data) {
        let mDirectivo = new Cl_mDirectivos({
            cedula: data.cedula,
            nombre: data.nombre,
            sueldoB: data.sueldoB,
            nocturno: data.nocturno,
        });
        this.modelo.procesarEmpleado(mDirectivo);
        this.reportarEmpleado({ mEmpleado: mDirectivo });
    }
    reportarEmpleado({ mEmpleado }) {
        this.vista.reportarEmpleado({
            dataEmpleado: mEmpleado.toJSON(),
            totalPagado: this.modelo.totalPagado(),
            montoPrimaO: this.modelo.montoPrimaO(),
            montoAdcnlD: this.modelo.montoAdcnlD(),
        });
        this.vista.show();
    }
}
