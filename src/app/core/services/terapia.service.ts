import { HttpClient } from '@angular/common/http';
import { Injectable, inject } from '@angular/core';
import { Observable, of } from 'rxjs';
import { environment } from '../../../environments/environment';
import { Especialidad, Perro } from '../../models/interfaces';

@Injectable({
  providedIn: 'root',
})
export class TerapiaService {
  private readonly http = inject(HttpClient);
  private readonly apiUrl = environment.apiUrl;

  private readonly especialidades: Especialidad[] = [
    {
      id: 1,
      titulo: 'Niños en Hospitales',
      descripcion:
        'Visitas lúdicas y de contención emocional para niños hospitalizados, reduciendo ansiedad y fomentando la sonrisa.',
      icono:
        'https://images.unsplash.com/photo-1624727828489-a1e03b79bba8?q=80&w=1471&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D',
    },
    {
      id: 2,
      titulo: 'Apoyo Autismo',
      descripcion:
        'Intervenciones asistidas con perros para mejorar la comunicación, la calma y la interacción social en personas con TEA.',
      icono:
        'https://plus.unsplash.com/premium_photo-1733306493972-d839f50dfc79?q=80&w=784&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D',
    },
    {
      id: 3,
      titulo: 'Asistencia Mayores',
      descripcion:
        'Acompañamiento afectivo en residencias y centros de día, estimulando el recuerdo, el contacto y el bienestar.',
      icono:
        'https://images.unsplash.com/photo-1719037108848-685e9e599827?q=80&w=1481&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D',
    },
  ];

  private readonly perros: Perro[] = [
    {
      id: 1,
      especialidadId: 1,
      nombre: 'Luna',
      raza: 'Golden Retriever',
      edad: 4,
      anosExperiencia: 2,
      descripcionPersonalidad:
        'Dulce y paciente; adora a los niños y se adapta con calma a entornos hospitalarios.',
      imagenUrl:
        'https://images.unsplash.com/photo-1552053831-71594a27632d?auto=format&fit=crop&q=80&w=400&h=300',
    },
    {
      id: 2,
      especialidadId: 1,
      nombre: 'Coco',
      raza: 'Border Collie',
      edad: 5,
      anosExperiencia: 3,
      descripcionPersonalidad:
        'Juguetón pero obediente; ideal para dinámicas de juego suave y lectura en voz alta.',
      imagenUrl:
        'https://images.unsplash.com/photo-1587300003388-59208cc962cb?auto=format&fit=crop&q=80&w=400&h=300',
    },
    {
      id: 3,
      especialidadId: 2,
      nombre: 'Nina y Frank',
      raza: 'Corgui y Mestizo',
      edad: 3,
      anosExperiencia: 1,
      descripcionPersonalidad:
        'Tranquilos y muy observadores; respetan el espacio personal y refuerzan las rutinas con cariño.',
      imagenUrl:
        'https://images.unsplash.com/photo-1548199973-03cce0bbc87b?auto=format&fit=crop&q=80&w=400&h=300',
    },
    {
      id: 4,
      especialidadId: 2,
      nombre: 'Rocky',
      raza: 'Bulldog Francés',
      edad: 6,
      anosExperiencia: 4,
      descripcionPersonalidad:
        'Inteligente y sensible; excelente en ejercicios de atención conjunta y señales visuales.',
      imagenUrl:
        'https://images.unsplash.com/photo-1583511655857-d19b40a7a54e?auto=format&fit=crop&q=80&w=400&h=300',
    },
    {
      id: 5,
      especialidadId: 3,
      nombre: 'Bruno',
      raza: 'Mestizo',
      edad: 7,
      anosExperiencia: 5,
      descripcionPersonalidad:
        'Cercano y relajado; disfruta sentarse junto a las personas y escuchar con calma.',
      imagenUrl:
        'https://plus.unsplash.com/premium_photo-1676389281733-aaefab0e7907?q=80&w=686&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D',
    },
    {
      id: 6,
      especialidadId: 3,
      nombre: 'Maya',
      raza: 'Cocker Spaniel',
      edad: 4,
      anosExperiencia: 2,
      descripcionPersonalidad:
        'Afectuosa y serena; perfecta para caricias suaves y conversaciones en residencias.',
      imagenUrl:
        'https://images.unsplash.com/photo-1588943211346-0908a1fb0b01?q=80&w=735&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D',
    },
  ];

  getEspecialidades(): Especialidad[] {
    if (this.apiUrl === 'mock') {
      return [...this.especialidades];
    }
    // Futuro: this.http.get<Especialidad[]>(`${this.apiUrl}/especialidades`)
    return [...this.especialidades];
  }

  getEspecialidadById(id: number): Especialidad | undefined {
    if (this.apiUrl === 'mock') {
      return this.especialidades.find((e) => e.id === id);
    }
    // Futuro: this.http.get<Especialidad>(`${this.apiUrl}/especialidades/${id}`)
    return this.especialidades.find((e) => e.id === id);
  }

  getPerrosByEspecialidadId(especialidadId: number): Perro[] {
    if (this.apiUrl === 'mock') {
      return this.perros.filter((p) => p.especialidadId === especialidadId);
    }
    // Futuro: this.http.get<Perro[]>(`${this.apiUrl}/especialidades/${especialidadId}/perros`)
    return this.perros.filter((p) => p.especialidadId === especialidadId);
  }

  /** Métodos preparados para migración a HTTP (Observable). */
  fetchEspecialidades(): Observable<Especialidad[]> {
    if (this.apiUrl === 'mock') {
      return of([...this.especialidades]);
    }
    return this.http.get<Especialidad[]>(`${this.apiUrl}/especialidades`);
  }

  fetchPerrosByEspecialidadId(especialidadId: number): Observable<Perro[]> {
    if (this.apiUrl === 'mock') {
      return of(
        this.perros.filter((p) => p.especialidadId === especialidadId)
      );
    }
    return this.http.get<Perro[]>(
      `${this.apiUrl}/especialidades/${especialidadId}/perros`
    );
  }
}
