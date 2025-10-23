interface iOperador {
    cedula: string;
    nombre: string;
    sueldoB: number;
    horasEx: number;
}
interface iDirectivo {
    cedula: string;
    nombre: string;
    sueldoB: number;
    nocturno: string;
}

let empleadoOperador: iOperador[], empleadoDirectivo: iDirectivo[];
empleadoOperador = [
    {cedula: "11", nombre: "Luis", sueldoB: 100, horasEx: 10},
    {cedula: "77", nombre: "Ray", sueldoB: 60, horasEx: 20},
    {cedula: "55", nombre: "Leo", sueldoB: 150, horasEx: 25},
    {cedula: "66", nombre: "Joe", sueldoB: 200, horasEx: 15},
];
empleadoDirectivo = [
    {cedula: "22", nombre: "Ana", sueldoB: 100, nocturno: "NO"},
    {cedula: "44", nombre: "Eva", sueldoB: 50, nocturno: "SI"},
    {cedula: "33", nombre: "Liz", sueldoB: 200, nocturno: "SI"},
    {cedula: "88", nombre: "Emy", sueldoB: 100, nocturno: "NO"},
];
export { empleadoOperador, empleadoDirectivo };