import { Component } from '@angular/core';
import { Productservice } from '../../services/productservice';

@Component({
  selector: 'app-servicepage',
  imports: [],
  templateUrl: './servicepage.html',
  styleUrl: './servicepage.css',
})
export class Servicepage {
  data: any[] = [];
  constructor(private  Productservice:Productservice){
    this.data = this.Productservice.getproduct();
    console.log(this.data);

  }
}
