import { Injectable } from '@angular/core';
import { Auth } from '@angular/fire/auth';

import { User } from '../../models/user/users';
import { createUserWithEmailAndPassword, getIdToken, signInWithEmailAndPassword  ,sendEmailVerification} from 'firebase/auth';

import { Firestore, doc, setDoc ,getDoc} from '@angular/fire/firestore';
@Injectable({
  providedIn: 'root'
})
export class AuthService {

  constructor(private auth:Auth ,
    private firestore:Firestore,
  ) { }


  SignUp(user: User , password : string){
    
    return createUserWithEmailAndPassword(
      this.auth,
      user.email,
      password
    ).then(result =>{
        const uid = result.user.uid;
        const data: User = {
        id: uid,
        name: user.name,

        email: user.email,

        city: user.city,
        
      };
         sendEmailVerification(
      result.user
    );
     alert(
    "Verification email sent. Please check your inbox."
   );
      return setDoc(doc(this.firestore , "users" ,uid),
      data)
    })  .catch((error) => {
    console.log(error);
    console.log(error.code);
    console.log(error.message);
    throw(error);
    
  })

  }

 login(email: string, password: string) {

  return signInWithEmailAndPassword(this.auth, email, password)

    .then(async (res) => {

      const token = await getIdToken(res.user);

      localStorage.setItem("token", token);

      const uid = res.user.uid;

      const userDoc = await getDoc(
        doc(this.firestore, "users", uid)
      );

      return userDoc.data() as User;

    }). catch((error) => {
    console.log(error);
    console.log(error.code);
    console.log(error.message);
    throw(error);
 })

}

  getUserData(uid: string) {

  const userRef = doc(this.firestore, "users", uid);

  return getDoc(userRef);

}


signout(){
  localStorage.removeItem('token');
  return this.auth.signOut();
}


resendVerification(){

 const user = this.auth.currentUser;


 if(user){

   return sendEmailVerification(user);

 }


 return Promise.reject(
   "No user found"
 );

}
}
