export interface Especialidad {
  id: number;
  titulo: string;
  descripcion: string;
  icono: string;
}

export interface Perro {
  id: number;
  especialidadId: number;
  nombre: string;
  raza: string;
  edad: number;
  anosExperiencia: number;
  descripcionPersonalidad: string;
  imagenUrl: string;
}
