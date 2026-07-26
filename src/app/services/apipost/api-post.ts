import { HttpClient } from '@angular/common/http';
import { Injectable, Service } from '@angular/core';
import { firstValueFrom } from 'rxjs';
import { environment } from '../../../environments/environment';


@Injectable({
    providedIn: 'root'
})
export class ApiPost {

    constructor (private http:HttpClient){}

  
  async getPosts() {
    return await firstValueFrom(
      this.http.get(`${environment.apiUrl}/recipes`)
    );
  }
}
