import { Injectable } from '@angular/core';
import { HttpClient, HttpParams } from '@angular/common/http';
import { Observable } from 'rxjs';
import { environment } from '../../environments/environment';

@Injectable({
  providedIn: 'root'
})
export class ApiServiceService {

  private apiKey = environment.weatherApiKey;
  private baseUrl = environment.weatherBaseUrl;

  constructor(private http: HttpClient) { }

  // Current Weather
  getCurrentWeather(city: string): Observable<any> {
    debugger;

    const params = new HttpParams()
      .set('key', this.apiKey)
      .set('q', city)
      .set('aqi', 'yes'); 
    return this.http.get(`${this.baseUrl}/current.json`, { params });
  }

  // 3 Day Forecast
  getForecast(city: string, days: number = 3): Observable<any> {
    debugger;

    const params = new HttpParams()
      .set('key', this.apiKey)
      .set('q', city)
      .set('days', days)
      .set('aqi', 'yes')
      .set('alerts', 'yes');

    return this.http.get(`${this.baseUrl}/forecast.json`, { params });
  }



}
