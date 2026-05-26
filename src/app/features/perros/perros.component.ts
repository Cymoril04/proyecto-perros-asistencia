import { UpperCasePipe } from '@angular/common';
import { Component, inject } from '@angular/core';
import { ActivatedRoute, RouterLink } from '@angular/router';
import { TerapiaService } from '../../core/services/terapia.service';
import { Especialidad, Perro } from '../../models/interfaces';
import { AniosPipe } from '../../shared/pipes/anios.pipe';

@Component({
  selector: 'app-perros',
  standalone: true,
  imports: [RouterLink, AniosPipe, UpperCasePipe],
  templateUrl: './perros.component.html',
  styleUrl: './perros.component.scss',
})
export class PerrosComponent {
  private readonly route = inject(ActivatedRoute);
  private readonly terapiaService = inject(TerapiaService);

  readonly especialidad: Especialidad | undefined;
  readonly perros: Perro[];

  constructor() {
    const id = Number(this.route.snapshot.paramMap.get('id'));
    this.especialidad = this.terapiaService.getEspecialidadById(id);
    this.perros = this.terapiaService.getPerrosByEspecialidadId(id);
  }
}
