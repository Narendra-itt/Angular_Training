import { Injectable } from '@angular/core';
import { BehaviorSubject } from 'rxjs';
import { User } from '../../models/user/users';


@Injectable({
  providedIn:'root'
})
export class UserService {


  currentUser: User | null = null;


  private userSubject = new BehaviorSubject<User | null>(null);

  user$ = this.userSubject.asObservable();



  constructor(){

    const savedUser = localStorage.getItem('currentUser');

    if(savedUser){

      this.currentUser = JSON.parse(savedUser);

    }

    // Send initial user state
    this.userSubject.next(this.currentUser);

  }



  setUser(user: User | null){

    this.currentUser = user;


    if(user){

      localStorage.setItem(
        'currentUser',
        JSON.stringify(user)
      );

    }
    else{

      localStorage.removeItem('currentUser');

    }


    this.userSubject.next(this.currentUser);

  }



  getUser(){

    return this.currentUser;

  }

}
