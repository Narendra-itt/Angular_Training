import { Component, OnInit, ViewEncapsulation } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ApiServiceService } from '../../Services/api-service.service';
import { ActivatedRoute } from '@angular/router';

@Component({
  selector: 'app-homepage',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './homepage.component.html',
  styleUrl: './homepage.component.css',
   encapsulation: ViewEncapsulation.Emulated 
})
export class HomepageComponent implements OnInit {

  weatherData: any;
  forecastDays: any[] = [];
  hourlyForecast: any[] = [];
  selectedDayIndex: number = 0;
  isLoading: boolean = true;
 


  constructor(
    private apiService: ApiServiceService,
    private route: ActivatedRoute
  ) {}

  ngOnInit() {
    this.route.paramMap.subscribe(params => {
      const city = params.get('city') || 'Jaipur';
      this.fetchWeatherData(city);
      debugger;
    });
  }

  fetchWeatherData(city: string) {
    this.isLoading = true;

    this.apiService.getForecast(city, 7).subscribe({
      next: (data) => {
        this.weatherData = data;
        this.forecastDays = data.forecast?.forecastday || [];
        debugger;
        this.selectDay(0);

        this.isLoading = false;
        console.log("Current city loaded:", data.location?.name);
      },
      error: (err) => {
        console.error("Failed to fetch weather data:", err);
        this.isLoading = false;
      }
    });
  }


  selectDay(index: number): void {
    this.selectedDayIndex = index;
    if (this.forecastDays[index]) {
      this.hourlyForecast = this.forecastDays[index].hour;
    }
  }
}