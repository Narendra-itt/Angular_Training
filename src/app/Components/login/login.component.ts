import { Component } from '@angular/core';
import { Router, RouterLink } from '@angular/router';
import { AuthService } from '../../Services/Auth/auth.service';
import { FormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';

import {User} from '../../models/user/users'
import { UserService } from '../../Services/userservice/user.service';

@Component({
  selector: 'app-login',
  imports: [RouterLink, FormsModule , CommonModule],
  standalone: true,
  templateUrl: './login.component.html',
  styleUrl: './login.component.css'
})
export class LoginComponent {

  constructor(private authservice:AuthService ,
    private router:Router,
     private userService: UserService
  ){
    
  }
  email: string = ''
   password: string = '';
   loading: boolean = false;
   sucessMessage = '';
   errorMessage = '';
  //  termsAccepted: boolean = false;

  login(){
    this.loading = true;

    if(!this.email || !this.password){
      this.errorMessage = "Password and Email Cannot be empty";
      this.loading = false;
    }else{
    this.authservice.login(this.email, this.password)
.then((user: User) => {
  this.userService.setUser(user);

  this.sucessMessage = "Login successful";

  this.loading = false;

  this.router.navigate([
    '/home',
    user.city
  ]);
  console.log("User Loged in " , user);
  

})
.catch(error => {

  this.loading = false;
  console.log(error.code)
 if (error.code === 'auth/network-request-failed') {

          this.errorMessage =
            'Network error. Please check your internet connection and try again.';

        }
        else if (error.code === 'auth/user-not-found') {

          this.errorMessage =
            'User does not exist. Please check your email or create an account.';

        }
        else if (error.code === 'auth/wrong-password') {

          this.errorMessage =
            'Incorrect password. Please try again.';

        }
        else if (error.code === 'auth/invalid-credential') {

          this.errorMessage =
            'Invalid email or password. Please check your credentials.';

        }
        else if (error.code === 'auth/invalid-email') {

          this.errorMessage =
            'Please enter a valid email address.';

        }else if (error.code === 'auth/email-not-verified') {
  this.errorMessage =
    'Please verify your email before logging in. Check your inbox for the verification link.';
}
        else {

          this.errorMessage =
            'Login failed. Please try again.';
        }

      });
  }
}
}
