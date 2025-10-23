export default class Cl_mEmpresa {
    constructor() {
        this.acMontoPag = 0;
        this.acPrimaO = 0;
        this.acAdicionalD = 0;
    }
    procesarEmpleado(empleado) {
        this.acMontoPag += empleado.sueldoMensual();
        this.acPrimaO += empleado.prima();
        this.acAdicionalD += empleado.adicional();
    }
    totalPagado() {
        return this.acMontoPag;
    }
    montoPrimaO() {
        return this.acPrimaO;
    }
    montoAdcnlD() {
        return this.acAdicionalD;
    }
}
