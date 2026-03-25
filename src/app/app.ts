import { Component, inject } from '@angular/core';
import { RouterOutlet, RouterLinkWithHref, RouterLinkActive, RouterLink, Router } from '@angular/router';
import { Weather } from './weather/weather';


@Component({
  selector: 'app-root',
  imports: [RouterOutlet, RouterLink, RouterLinkWithHref, RouterLinkActive],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {
  title = 'my-weather-hub'

  //Usar o inject resolve o erro do construtor
  private router = inject(Router);

  navegarCidade(nomeCidade : string){
    // Vê se a URL atual tem 'forecast' ou 'weather'
    const url = this.router.url;
    const destino = url.includes('forecast') ? 'forecast' : 'weather';

    //Navega: ex: /weather/Porto

    this.router.navigate([destino, nomeCidade])
  }
}
