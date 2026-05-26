import { Component, inject } from '@angular/core';
import {
  FormBuilder,
  FormGroup,
  ReactiveFormsModule,
  Validators,
} from '@angular/forms';

const SOLO_LETRAS_ESPACIOS = /^[a-zA-ZáéíóúÁÉÍÓÚñÑüÜ\s]+$/;

@Component({
  selector: 'app-home',
  standalone: true,
  imports: [ReactiveFormsModule],
  templateUrl: './home.component.html',
  styleUrl: './home.component.scss',
})
export class HomeComponent {
  private readonly fb = inject(FormBuilder);

  readonly serviciosForm: FormGroup = this.fb.group({
    nombre: [
      '',
      [Validators.required, Validators.pattern(SOLO_LETRAS_ESPACIOS)],
    ],
    email: ['', [Validators.required, Validators.email]],
    tipo: ['', Validators.required],
    mensaje: ['', Validators.required],
  });

  readonly voluntariosForm: FormGroup = this.fb.group({
    nombre: [
      '',
      [Validators.required, Validators.pattern(SOLO_LETRAS_ESPACIOS)],
    ],
    email: ['', [Validators.required, Validators.email]],
    telefono: ['', Validators.required],
    motivacion: ['', Validators.required],
  });

  onSolicitarServicios(): void {
    if (this.serviciosForm.invalid) {
      this.serviciosForm.markAllAsTouched();
      return;
    }
    this.serviciosForm.reset({ tipo: '' });
  }

  onGuiaVoluntarios(): void {
    if (this.voluntariosForm.invalid) {
      this.voluntariosForm.markAllAsTouched();
      return;
    }
    this.voluntariosForm.reset();
  }

  isInvalid(form: FormGroup, controlName: string): boolean {
    const control = form.get(controlName);
    return !!control && control.invalid && control.touched;
  }
}
