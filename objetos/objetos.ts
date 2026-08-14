interface computadora{
    ram:number;
    procesador:string;
    ssd:number;
    grafica:string;
    note:number[];
}
let pc1:computadora = {
    ram:16,
    procesador:"ryzen 5800x",
    ssd:900,
    grafica:"rtx 3060",
    note:[55,32,65,43],
};
let promedio:number = 0;
for(const nota of pc1.note) {
    promedio += nota;
}
promedio = promedio / pc1.note.length;
console.log(promedio.toFixed(2));


interface mesa{
    ancho:number;
    largo:number;
    alto:number;
    material:string;
}