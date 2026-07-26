import { Service } from '@angular/core';

@Service()
export class Productservice {

    constructor(){
        console.log("Product services are being called");
    }
    getproduct(){
        return[
            {
      id: 1,
      name: 'Computer',
      company: "Hp",
      price: 25300,
         quantity: 10
    },
     {
      id: 2,
     name: 'Laptop',
      company: "Hp victus",
      price: 59778,
         quantity: 320
    },
     {
      id: 3,
       name: 'Mouse',
      company: "Dell",
      price: 1200,
         quantity: 200
    },
     {
      id: 4,
      name: 'data cable',
      company: "samsung",
      price: 549,
      quantity: 1300
    },
     {
      id: 5,
      name: 'Earphone',
      company: "Noise",
      price: 859,
      quantity: 1302
    },
     {
      id: 6,
      name: 'Watch',
      company: "samsung",
      price: 21200,
      quantity: 26
    }, {
      id: 7,
      name: 'Adaptor',
      company: "Hp",
      price: 1127,
      quantity: 243
    }
    , {
      id: 8,
      name: 'charger',
      company: "samsung",
      price: 245,
      quantity: 320
    }   
        ]
    }
}
