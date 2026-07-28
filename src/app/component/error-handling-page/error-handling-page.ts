import { Component } from '@angular/core';
import { ErrorService } from '../../services/errorservices/error';

@Component({
  selector: 'app-error-handling',
  standalone: true,
  templateUrl: './error-handling-page.html',
  styleUrl: './error-handling-page.css'
})
export class ErrorHandlingComponent {

  users: any[] = [];
  errorMessage = '';

  constructor(private errorService: ErrorService) {}

 

  test404() {
    this.clear();

    this.errorService.getNotFoundError().subscribe({
      error: (err) => {
        this.errorMessage = err;
      }
    });
  }


  test500() {
    this.clear();

    this.errorService.getServerError().subscribe({
      error: (err) => {
        this.errorMessage = err;
      }
    });
  }


  test401() {
    this.clear();

    this.errorService.getUnauthorizedError().subscribe({
      error: (err) => {
        this.errorMessage = err;
      }
    });
  }


  test400() {
    this.clear();

    this.errorService.getBadRequestError().subscribe({
      error: (err) => {
        this.errorMessage = err;
      }
    });
  }


  testNetwork() {
    this.clear();

    this.errorService.getNetworkError().subscribe({
      error: (err) => {
        this.errorMessage = err;
      }
    });
  }


  private clear() {
    this.users = [];
    this.errorMessage = '';
  }
}