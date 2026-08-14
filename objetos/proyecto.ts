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
    pais: "Perú",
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
    pais: "Perú",
    notas: [70, 80, 75],
    masculino: false,
  }, // Promedio: 75 (Aprobada)
];
