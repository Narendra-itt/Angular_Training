import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { catchError, throwError } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class ErrorService {

  constructor(private http: HttpClient) {}


  getNotFoundError() {
    return this.http.get('https://jsonplaceholder.typicode.com/users/999999')
      .pipe(
        catchError(this.handleError)
      );
  }

 
  getServerError() {
    return throwError(() => ({
      status: 500,
      message: 'Internal Server Error'
    })).pipe(
      catchError(this.handleError)
    );
  }

  getUnauthorizedError() {
    return throwError(() => ({
      status: 401,
      message: 'Unauthorized access'
    })).pipe(
      catchError(this.handleError)
    );
  }

  getBadRequestError() {
    return throwError(() => ({
      status: 400,
      message: 'Invalid request data'
    })).pipe(
      catchError(this.handleError)
    );
  }

  getNetworkError() {
    return throwError(() => ({
      status: 0,
      message: 'Network connection failed'
    })).pipe(
      catchError(this.handleError)
    );
  }


  private handleError(error: any) {
    let errorMessage = 'Something went wrong!';

    switch (error.status) {
      case 400:
        errorMessage = 'Bad Request (400): Invalid data sent';
        break;

      case 401:
        errorMessage = 'Unauthorized (401): Please login again';
        break;

      case 500:
        errorMessage = 'Server Error (500): Try again later';
        break;

      case 0:
        errorMessage = 'Network Error: Check your internet connection';
        break;

      default:
        errorMessage = `Unknown Error (${error.status})`;
    }

    console.error('API Error:', error);

    return throwError(() => errorMessage);
  }
}