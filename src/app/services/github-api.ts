import { HttpClient } from '@angular/common/http';
import { Injectable, inject, signal, type CreateSignalOptions } from '@angular/core';

@Injectable({
  providedIn: 'root',
})
export class GithubApi {
  http :HttpClient = inject(HttpClient);
  apiUrl :string = 'https://api.github.com/users/';
  usuario: string = 'depetrisnicolas';
  usuarioGithub = signal<any | null>(null);

  obtenerUsuarioGithub(){
    const peticion = this.http.get<any>(this.apiUrl + this.usuario);

    const suscripcion = peticion.subscribe((data) => {
      if (data){
        this.usuarioGithub.set(data);
      }

      suscripcion.unsubscribe();
    });
  }
}
