import { Component } from '@angular/core';
import { Router, RouterLink } from '@angular/router';
import { routes } from '../app.routes';

@Component({
  selector: 'app-header',
  imports: [RouterLink],
  templateUrl: './header.html',
  styleUrl: './header.css',
})
export class Header {

  isLoggedIn:boolean =false
  loginUsername:string =""

  constructor (private router:Router){}

  ngOnInit(){
    if(sessionStorage.getItem("token") && sessionStorage.getItem("user")){
      this.isLoggedIn =true
      this.loginUsername = JSON.parse(sessionStorage.getItem("user") || "").username
    }else{
      this.isLoggedIn = false
      this.loginUsername =""
    }
  }

  logout(){
    sessionStorage.clear()
    localStorage.clear()
    this.isLoggedIn=false
    this.loginUsername=""
    this.router.navigateByUrl("/")
  }
}
