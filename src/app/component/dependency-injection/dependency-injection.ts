import { Component } from '@angular/core';
import { Productservice } from '../../services/productservice';

@Component({
  selector: 'app-dependency-injection',
  imports: [],
  templateUrl: './dependency-injection.html',
  styleUrl: './dependency-injection.css',
})
export class DependencyInjection {
  data: any[] = [];
  constructor(private  Productservice:Productservice){
    this.data = this.Productservice.getproduct();
    

  }
}
