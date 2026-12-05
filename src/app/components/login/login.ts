
import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { AuthService } from '../../services/auth.service';

@Component({
  selector: 'app-login',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './login.html',
  styleUrl: './login.css'
})
export class Login {

  nombre = '';
  email = '';
  password = '';
  esRegistro = false;
  mensaje = '';

  constructor(private authService: AuthService) {}

  iniciarSesion(): void {
    this.mensaje = '';

    this.authService.iniciarSesion(this.email, this.password).subscribe({
      next: () => {
        window.location.href = '/';
      },
      error: () => {
        this.mensaje = 'Correo o contraseña incorrectos';
      }
    });
  }

  registrar(): void {
    this.mensaje = '';

    this.authService.registrar(this.nombre, this.email, this.password).subscribe({
      next: () => {
        this.esRegistro = false;
        this.nombre = '';
        this.email = '';
        this.password = '';
        this.mensaje = 'Cuenta creada correctamente. Ya puedes iniciar sesión.';
      },
      error: (error) => {
        this.mensaje = error.status === 400
          ? 'Ese correo ya está registrado'
          : 'Error al crear la cuenta';
      }
    });
  }
}
