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
  showPassword = false;
  user: User = {
    name: '',
    email: '',
    city: ''
  };

  filteredCities: any[] = [];
  showSuggestions = false;
  selectedIndex = -1;


  password: string = '';

passwordStrength: string = '';
passwordScore: number = 0;

passwordChecks = {
  minLength: false,
  uppercase: false,
  lowercase: false,
  number: false,
  special: false
};

checkPasswordStrength(): void {

  const password = this.password || '';

  this.passwordChecks = {
    minLength: password.length >= 8,
    uppercase: /[A-Z]/.test(password),
    lowercase: /[a-z]/.test(password),
    number: /[0-9]/.test(password),
    special: /[^A-Za-z0-9]/.test(password)
  };

  const checksPassed = Object.values(this.passwordChecks)
    .filter(Boolean).length;

  switch (checksPassed) {

    case 0:
    case 1:
      this.passwordStrength = 'Weak';
      this.passwordScore = 25;
      break;

    case 2:
    case 3:
      this.passwordStrength = 'Medium';
      this.passwordScore = 60;
      break;

    case 4:
      this.passwordStrength = 'Medium';
      this.passwordScore = 80;
      break;

    case 5:
      this.passwordStrength = 'Strong';
      this.passwordScore = 100;
      break;
  }
}
get passwordIsStrong(): boolean {
  return (
    this.passwordChecks.minLength &&
    this.passwordChecks.uppercase &&
    this.passwordChecks.lowercase &&
    this.passwordChecks.number &&
    this.passwordChecks.special
  );
}


  constructor(
    private authService: AuthService,
    private router: Router
  ) {}
togglePassword() {
  this.showPassword = !this.showPassword;
}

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
    this.authService.SignUp(this.user, this.password)
      .then(() => {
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
