import { Component } from '@angular/core';
import { AuthService } from '../../Services/Auth/auth.service';
import { Router } from '@angular/router';
import { Auth } from '@angular/fire/auth';
import { CommonModule } from '@angular/common';


@Component({
selector:'app-verify-email',
standalone:true,
imports:[CommonModule],
templateUrl:'./verify-email.component.html',
styleUrl:'./verify-email.component.css'
})
export class VerifyEmailComponent {


errorMessage = "";

loading = false;



constructor(
 private auth:Auth,
 private router:Router,
 private authService:AuthService
){}



async checkVerification(){


 this.loading=true;

 this.errorMessage="";


 try{


 const user = this.auth.currentUser;



 if(user){


   await user.reload();


   if(user.emailVerified){


      this.router.navigate([
        '/login'
      ]);


   }
   else{


     this.errorMessage =
     "Your email is not verified yet. Please click the verification link sent to your inbox.";

   }


 }
 else{


   this.errorMessage =
   "No account found. Please signup again.";

 }



 }
 catch(error){


   this.errorMessage =
   "Something went wrong. Please try again.";


 }
 finally{


   this.loading=false;


 }


}



resendEmail(){


 this.authService.resendVerification()
 .then(()=>{


   this.errorMessage =
   "Verification email sent successfully.";


 })
 .catch(()=>{


   this.errorMessage =
   "Unable to send email. Please try again.";

 });


}


}