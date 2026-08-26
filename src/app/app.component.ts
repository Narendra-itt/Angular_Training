import { Component, OnInit } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { NavbarComponent } from './Components/navbar/navbar.component';
import { HomepageComponent } from './Components/homepage/homepage.component';
import { UserService } from './Services/userservice/user.service';
import { CommonModule } from '@angular/common';


@Component({
  selector: 'app-root',
  imports: [RouterOutlet  , NavbarComponent , HomepageComponent , CommonModule ],
  templateUrl: './app.component.html',
  styleUrl: './app.component.css'
})
export class AppComponent implements OnInit{

  searchedWeather:any;

  currentUser:any;


  constructor(
    private userservice:UserService
  ){}


  ngOnInit(){

    this.userservice.user$
      .subscribe(user=>{

        this.currentUser = user;

        console.log(
          "User changed:",
          this.currentUser
        );

      });

  }



  updateWeather(data:any){

    this.searchedWeather = data;
    console.log(this.searchedWeather);

  }
}
