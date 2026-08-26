import { Component, EventEmitter, Output, ViewEncapsulation } from '@angular/core';
import { Router, RouterLink, RouterOutlet } from '@angular/router';
import { FormsModule } from '@angular/forms';
import { ApiServiceService } from '../../Services/api-service.service';
import { CommonModule } from '@angular/common';
import { indianCities } from '../../assets/indian-cities';
import { UserService } from '../../Services/userservice/user.service';
import { User } from '../../models/user/users';
import { AuthService } from '../../Services/Auth/auth.service';

@Component({
  selector: 'app-navbar',
  imports: [RouterLink , RouterOutlet ,FormsModule ,CommonModule],
  templateUrl: './navbar.component.html',
  styleUrl: './navbar.component.css',
   encapsulation: ViewEncapsulation.Emulated 
})
export class NavbarComponent  {

  city = "";
  errorMessage = "";

user: User | null = null;
filteredCities:any[] = [];

showSuggestions = false;
selectedIndex = -1;


constructor(
  private router: Router,
  private userService: UserService,
  private auth: AuthService
){}
ngOnInit() {
  
    this.user = this.userService.getUser();
    console.log("logged user",this.user);

}

handleKeyDown(event: KeyboardEvent) {

  if (!this.showSuggestions) {
    return;
  }

  switch (event.key) {

    case 'ArrowDown':

      event.preventDefault();

      if (this.selectedIndex < this.filteredCities.length - 1) {
        this.selectedIndex++;
      }

      break;


    case 'ArrowUp':

      event.preventDefault();

      if (this.selectedIndex > 0) {
        this.selectedIndex--;
      }

      break;


    case 'Enter':

      event.preventDefault();

      if (this.selectedIndex >= 0) {

        this.selectCity(this.filteredCities[this.selectedIndex]);

        this.searchWeather();

      } else {

        this.searchWeather();

      }

      break;


    case 'Escape':

      this.showSuggestions = false;
      this.selectedIndex = -1;

      break;
  }

}
searchCity(event:any){

  this.city = event.target.value;

  this.errorMessage = "";


  if(this.city.length > 0){

    this.filteredCities = indianCities.filter(place =>

      place.name
      .toLowerCase()
      .startsWith(this.city.toLowerCase())

    );

    this.showSuggestions = true;

  }
  else{

    this.filteredCities = [];
    this.showSuggestions = false;

  }

}

selectCity(place:any){

  this.city = place.name;

  this.filteredCities = [];

  this.showSuggestions = false;
  this.selectedIndex = -1;
  debugger;

}

searchWeather(){

  if(this.city.trim()){

    this.router.navigate([
      '/home',
      this.city
    ]);
    debugger;
    this.city = "";
  }

}

showProfile=false;

toggleProfile(){

   this.showProfile=!this.showProfile;
}

logout(){
   this.auth.signout().then(()=>{

      this.userService.setUser(null);

      this.router.navigate(['/login']);

   });
}
}
