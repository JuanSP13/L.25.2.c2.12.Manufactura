import Cl_mEmpleado from "./Cl_mEmpleado.js";

export default class Cl_mEmpresa {
    private acMontoPag: number = 0;
    private acPrimaO: number = 0;
    private acAdicionalD: number = 0;

    procesarEmpleado(empleado: Cl_mEmpleado) {
        this.acMontoPag += empleado.sueldoMensual();
        this.acPrimaO += empleado.prima();
        this.acAdicionalD += empleado.adicional();
    }

    totalPagado(): number {
        return this.acMontoPag;
    }

    montoPrimaO(): number {
        return this.acPrimaO;
    }

    montoAdcnlD(): number {
        return this.acAdicionalD;
    }
}