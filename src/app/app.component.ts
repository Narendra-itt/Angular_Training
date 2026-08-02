import { Component } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { NavbarComponent } from './Components/navbar/navbar.component';
import { HomepageComponent } from './Components/homepage/homepage.component';

@Component({
  selector: 'app-root',
  imports: [RouterOutlet  , NavbarComponent , HomepageComponent],
  templateUrl: './app.component.html',
  styleUrl: './app.component.css'
})
export class AppComponent {

  searchedWeather:any;


  updateWeather(data:any){

    this.searchedWeather = data;
    console.log(this.searchedWeather);

  }
}
