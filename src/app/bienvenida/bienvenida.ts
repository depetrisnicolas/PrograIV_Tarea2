import { Component } from '@angular/core';
import { Card } from '../components/card/card';
import { ICard } from '../interfaces/icard';
import { RouterLink } from '@angular/router';

@Component({
  selector: 'app-bienvenida',
  imports: [Card, RouterLink],
  templateUrl: './bienvenida.html',
  styleUrl: './bienvenida.css',
})
export class Bienvenida {
  cards: Array<ICard> = [
    {
      tituloOriginal: 'Documentación Oficial',
      subtituloOriginal: 'Explora las guías de Angular',
      imagenOriginal: 'https://angular.dev/assets/images/press-kit/angular_wordmark_gradient.png',
      textoLinkOriginal: 'Ir a docs',
      linkOriginal: 'https://angular.dev'
    },
    {
      tituloOriginal: 'Novedades de la V21',
      subtituloOriginal: 'Zoneless y Signals avanzados',
      imagenOriginal: 'https://miro.medium.com/v2/resize:fit:1400/1*F8sNADc6VwUEZKICMKUz5A.png',
      textoLinkOriginal: 'Ver novedades',
      linkOriginal: 'https://blog.angular.dev'
    },
    {
      tituloOriginal: 'Comunidad Angular',
      subtituloOriginal: 'Participa en eventos y foros',
      imagenOriginal: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQBT1DzXcTOlKbURqMq5ihVMz0RREwOxcXmZg&s',
      textoLinkOriginal: 'Unirse',
      linkOriginal: 'https://angular.dev/community'
    },
    {
      tituloOriginal: 'Tutorial de Signals',
      subtituloOriginal: 'Dominando la reactividad moderna',
      imagenOriginal: 'https://i.ytimg.com/vi/SiHdkVZpQKs/hq720.jpg?sqp=-oaymwEhCK4FEIIDSFryq4qpAxMIARUAAAAAGAElAADIQj0AgKJD&rs=AOn4CLDRtbXoxIhnXUrazSLykYTaaHGR4w',
      textoLinkOriginal: 'Empezar curso',
      linkOriginal: 'https://angular.dev/tutorials'
    }
  ];
}
        