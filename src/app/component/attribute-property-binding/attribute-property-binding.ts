import { Component } from '@angular/core';

@Component({
  selector: 'app-attribute-property-binding',
  imports: [],
  templateUrl: './attribute-property-binding.html',
  styleUrl: './attribute-property-binding.css',
})
export class AttributePropertyBinding {

  cols = '2';

  changeattribute(){
    if(this.cols == '2'){
    this.cols = '1'
  }else{
      this.cols = '2'
  }
  }

  imageUrl = 'https://sharlie.boisedev.com/wp-content/uploads/2024/09/in-time-tec-CMS-In-Time-Tec.png';
  newimageUrl  = 'https://images.crunchbase.com/image/upload/c_pad,h_256,w_256,f_auto,q_auto:eco,dpr_1/v1509745581/dnwpcowsz3ukhwcvy6sw.png';
  changeimage(){
    this.imageUrl = this.newimageUrl;
  }
}
