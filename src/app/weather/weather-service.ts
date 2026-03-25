import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';


@Injectable({
  providedIn: 'root',
})
export class WeatherService {
  apiKey = "ae209d6f2887646b8efb7f2c05f39b50";
  constructor(private http: HttpClient){}
  
  getCurrentWeather(cityName:string,countryCode:string){
    return this.http.get("http://api.openweathermap.org/data/2.5/weather?q=" + 
      cityName + "," + countryCode + "&units=metric&appid=" + this.apiKey
    )
  }
}
