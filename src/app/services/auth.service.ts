
import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable, tap } from 'rxjs';

export interface UsuarioLogin {
  id: number;
  nombre: string;
  email: string;
}

export interface RespuestaLogin {
  token: string;
  id: number;
  nombre: string;
  email: string;
}

@Injectable({
  providedIn: 'root'
})
export class AuthService {

  private apiUrl = 'http://localhost:8081/api/auth';
  private usuariosUrl = 'http://localhost:8081/api/usuarios';

  constructor(private http: HttpClient) {}

  iniciarSesion(email: string, password: string): Observable<RespuestaLogin> {
    return this.http.post<RespuestaLogin>(
      this.apiUrl + '/login',
      {
        email: email.trim().toLowerCase(),
        password
      }
    ).pipe(
      tap(respuesta => {
        localStorage.setItem('token', respuesta.token);
        localStorage.setItem('usuario', JSON.stringify({
          id: respuesta.id,
          nombre: respuesta.nombre,
          email: respuesta.email
        }));
      })
    );
  }

  registrar(nombre: string, email: string, password: string): Observable<any> {
    return this.http.post(this.usuariosUrl + '/registrar', {
      nombre: nombre.trim(),
      email: email.trim().toLowerCase(),
      password
    });
  }

  obtenerToken(): string | null {
    return localStorage.getItem('token');
  }

  obtenerUsuario(): UsuarioLogin | null {
    const usuario = localStorage.getItem('usuario');
    return usuario ? JSON.parse(usuario) : null;
  }

  cerrarSesion(): void {
    localStorage.removeItem('token');
    localStorage.removeItem('usuario');
  }
}
