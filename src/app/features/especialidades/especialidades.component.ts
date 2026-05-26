import { UpperCasePipe } from '@angular/common';
import { Component, inject } from '@angular/core';
import { RouterLink } from '@angular/router';
import { TerapiaService } from '../../core/services/terapia.service';
import { Especialidad } from '../../models/interfaces';

@Component({
  selector: 'app-especialidades',
  standalone: true,
  imports: [RouterLink, UpperCasePipe],
  templateUrl: './especialidades.component.html',
  styleUrl: './especialidades.component.scss',
})
export class EspecialidadesComponent {
  private readonly terapiaService = inject(TerapiaService);
  readonly especialidades: Especialidad[] =
    this.terapiaService.getEspecialidades();
}
