import { Component, OnInit, signal } from '@angular/core';
import { WeatherService } from './weather-service';
import { CommonModule, JsonPipe } from '@angular/common';
import { ActivatedRoute } from '@angular/router';

@Component({
  selector: 'app-weather',
  standalone: true,
  imports: [
    // JsonPipe,
    CommonModule,
  ],
  templateUrl: './weather.html',
  styleUrl: './weather.css',
})
export class Weather implements OnInit {
  weather = signal<any>(null);
  city: string = 'Braga';
  country: string = 'PT';
  imagePath: string = 'http://openweathermap.org/img/wn/';

  constructor(
    private weatherServer: WeatherService,
    private route: ActivatedRoute,
  ) {
    console.log('Weather.constructor');
  }
  ngOnInit(): void {
    this.route.paramMap.subscribe((params) => {
      const cityParam = params.get('city');
      if (cityParam) {
        this.selectCity(cityParam);
      } else {
        this.getCurrentWeather();
      }
    });
  }

  getCurrentWeather() {
    this.weatherServer.getCurrentWeather(this.city, this.country).subscribe((response: any) => {
      this.weather.set(response);
    });
  }

  selectCity(city: string) {
    this.city = city;
    this.country = 'PT';
    this.getCurrentWeather();
  }
}
