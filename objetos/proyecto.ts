interface Estudiantes {
  id: number;
  nombre: string;
  pais: string;
  notas: number[];
  masculino: boolean;
}

const estudiantes: Estudiantes[] = [
  {
    id: 1,
    nombre: "Lucía",
    pais: "Bolivia",
    notas: [80, 70, 90],
    masculino: false,
  }, // Promedio: 80 (Aprobada)

  {
    id: 2,
    nombre: "Mateo",
    pais: "Argentina",
    notas: [40, 50, 55],
    masculino: true,
  }, // Promedio: 48.3 (Reprobado)

  {
    id: 3,
    nombre: "Carlos",
    pais: "Bolivia",
    notas: [60, 65, 70],
    masculino: true,
  }, // Promedio: 65 (Aprobado)

  {
    id: 4,
    nombre: "Sofía",
    pais: "Peru",
    notas: [90, 95, 100],
    masculino: false,
  }, // Promedio: 95 (Aprobada)

  {
    id: 5,
    nombre: "Diego",
    pais: "Bolivia",
    notas: [30, 40, 50],
    masculino: true,
  }, // Promedio: 40 (Reprobado)

  {
    id: 6,
    nombre: "Elena",
    pais: "Peru",
    notas: [70, 80, 75],
    masculino: false,
  }, // Promedio: 75 (Aprobada)

  {
    id: 7,
    nombre: "Mateo",
    pais: "Argentina",
    notas: [90, 90, 90],
    masculino: true,
  }, // Promedio: 90 (Aprobado)
];

const promedio = (notas:number[]):number =>{
  let resultado:number = 0;
  for(const note of notas){
    resultado += note;
  }
  return resultado = resultado / notas.length;
}

const aprobados = (estudiantes:Estudiantes[], pais:string):number =>{
  let cantidad:number = 0;

  for(const estudiante of estudiantes) {
    if(estudiante.pais === pais){
      let prom:number = promedio(estudiante.notas)
      if(prom >= 51){
        cantidad ++;
      }
    }
  }
  return cantidad;
}

const paisMayor = (estudiantes:Estudiantes[]):string =>{
  let mejorPais:string = "";
  let mayorCanidad:number = 0;
  const paises:string[] = ["Peru","Bolivia","Argentina"];
  for(const pais of paises){
    let cantidad:number = aprobados(estudiantes,pais);
    if(cantidad >= mayorCanidad) {
      mayorCanidad = cantidad;
      mejorPais = pais;
    }
  }
  return mejorPais;
}

const mostrarResultado = (callback:(estudiantes:Estudiantes[]) =>string):void =>{
  
  console.log("El pais con mas aprobados: ",callback(estudiantes));
}

console.log(mostrarResultado(paisMayor));