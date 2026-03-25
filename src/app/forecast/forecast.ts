import { CommonModule } from '@angular/common';
import { Component, signal } from '@angular/core';
import { ForecastService } from './forecast-service';
import { ActivatedRoute } from '@angular/router';




@Component({
  selector: 'app-forecast',
  imports: [CommonModule],
  templateUrl: './forecast.html',
  styleUrl: './forecast.css',
})
export class Forecast {
  forecast = signal<any>(null);
  // weather: any;
  city: string = 'Braga';
  country: string = 'PT';
  imagePath: string = "http://openweathermap.org/img/wn/";

  constructor(private forecastServer: ForecastService, private route: ActivatedRoute) {
    console.log('Forecast.constructor');
  }

    ngOnInit(): void {
    this.route.paramMap.subscribe(params => {
      const cityParam = params.get('city');
      if (cityParam) {
        this.selectCity(cityParam);
      } else {
        this.getCurrentForecast();
      }
    });
  }


  getCurrentForecast() {
    this.forecastServer.getCurrentForecast(this.city, this.country)
      .subscribe(
        (response: any) => {
          this.forecast.set(response);
        }
      );
  }

  selectCity(city: string) {
    this.city = city;
    this.country = "PT";
    this.getCurrentForecast();
  }

}
