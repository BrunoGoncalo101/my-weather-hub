import { Routes } from '@angular/router';
import { Weather } from './weather/weather';
import { Forecast } from './forecast/forecast';



export const routes: Routes = [
    { path: 'weather/:city', component: Weather},
    { path: 'forecast/:city', component: Forecast},

    { path: 'weather', component: Weather},
    { path: 'forecast', component: Forecast},

    { path: '', redirectTo: '/weather', pathMatch: 'full'}
];
