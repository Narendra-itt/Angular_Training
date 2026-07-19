import { Component } from '@angular/core';
import { AuthService } from '../../Services/Auth/auth.service';
import { User } from '../../models/user/users';
import { FormsModule } from '@angular/forms';
import { Router, RouterLink } from '@angular/router';
import { CommonModule } from '@angular/common';
import { indianCities } from '../../assets/indian-cities';

@Component({
  selector: 'app-signup',
  standalone: true,
  imports: [FormsModule, CommonModule, RouterLink],
  templateUrl: './signup.component.html',
  styleUrl: './signup.component.css'
})
export class SignupComponent {

  errorMessage: string = '';
  successMessage: string = '';
  loading: boolean = false;

  user: User = {
    name: '',
    email: '',
    city: ''
  };

  password = '';

  filteredCities: any[] = [];
  showSuggestions = false;
  selectedIndex = -1;


  constructor(
    private authService: AuthService,
    private router: Router
  ) {}


  searchCity(event: any) {

    this.user.city = event.target.value;

    this.errorMessage = '';

    if (this.user.city.length > 0) {

      this.filteredCities = indianCities.filter(place =>
        place.name
          .toLowerCase()
          .startsWith(this.user.city.toLowerCase())
      );

      this.showSuggestions = true;

    } else {

      this.filteredCities = [];
      this.showSuggestions = false;

    }

    this.selectedIndex = -1;
  }


  selectCity(place: any) {

    this.user.city = place.name;

    this.filteredCities = [];
    this.showSuggestions = false;
    this.selectedIndex = -1;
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
          this.selectCity(
            this.filteredCities[this.selectedIndex]
          );
        }

        break;


      case 'Escape':

        this.showSuggestions = false;
        this.selectedIndex = -1;

        break;
    }
  }


  signup() {

    this.errorMessage = '';
    this.successMessage = '';

    if (
      !this.user.name ||
      !this.user.email ||
      !this.password ||
      !this.user.city
    ) {
      this.errorMessage = "Please fill all fields";
      return;
    }

    this.loading = true;

    console.log('2. Calling AuthService');

    this.authService.SignUp(this.user, this.password)
      .then(() => {

        console.log('3. User created');

        this.loading = false;
        this.successMessage = "User Registered Successfully";

        setTimeout(() => {
          this.router.navigate(['/verify-email']);
        }, 1000);

      })
      .catch(error => {

        this.loading = false;
        console.log(error.code);

        if (error.code === 'auth/weak-password') {
          this.errorMessage = "Password must be at least 6 characters.";
        }
        else if (error.code === 'auth/email-already-in-use') {
          this.errorMessage = "This email is already registered.";
        }
        else if (error.code === 'auth/invalid-email') {
          this.errorMessage = "Please enter a valid email address.";
        }
        else {
          this.errorMessage = "Something went wrong. Please try again.";
        }

      });

  }

}
