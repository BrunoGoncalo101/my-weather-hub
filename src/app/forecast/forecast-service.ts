import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';


@Injectable({
  providedIn: 'root',
})
export class ForecastService {
  apiKey = "ae209d6f2887646b8efb7f2c05f39b50";
  constructor(private http: HttpClient){}
  
  getCurrentForecast(cityName:string,countryCode:string){
    return this.http.get("http://api.openweathermap.org/data/2.5/forecast?q=" + 
      cityName + "," + countryCode + "&units=metric&appid=" + this.apiKey
    )
  }
}
