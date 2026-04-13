import { Component, inject } from '@angular/core';
import { GithubApi } from '../services/github-api';

@Component({
  selector: 'app-sobre-mi',
  imports: [],
  templateUrl: './sobre-mi.html',
  styleUrl: './sobre-mi.css',
})
export class SobreMi {
  githubService = inject(GithubApi);

  ngOnInit(){
    this.githubService.obtenerUsuarioGithub();
  }
}
