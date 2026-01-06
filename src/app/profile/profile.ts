import { Component } from '@angular/core';
import { Header } from '../header/header';
import { Footer } from '../footer/footer';
import { Api } from '../services/api';

@Component({
  selector: 'app-profile',
  imports: [Header,Footer],
  templateUrl: './profile.html',
  styleUrl: './profile.css',
})
export class Profile {

  profileImage:string ="https://www.freeiconspng.com/thumbs/profile-icon-png/profile-icon-9.png"
   allRecipes:any =[]
  
    constructor(private api:Api){}

    ngOnInit(){
      this.getAllDownloadRecipes()
      const user = JSON.parse(sessionStorage.getItem("user") || "")
      if(user.profilePic){
        this.profileImage = user.profilePic
      }
    }
    // define a function for call saverecipes api using service
    getAllDownloadRecipes(){
      this.api.getDownloadRecipeAPI().subscribe((res:any)=>{
        this.allRecipes = res
        console.log(this.allRecipes);
      })
    }

    getFile(event:any){
      let uploadFile = event.target.files[0]
      // console.log(uploadFile);
      // convert file to URL
      let fr = new FileReader()
      fr.readAsDataURL(uploadFile)
      fr.onload = (event:any)=>{
        console.log(event.target.result);
        this.profileImage =event.target.result
        // console.log(this.profileImage);
        
      }
      
    }


    updateprofile(){
      this.api.editUserAPI({profilePic:this.profileImage}).subscribe((res:any)=>{
        sessionStorage.setItem("user",JSON.stringify(res))
        this.profileImage = res.profilePic
        alert("Profile Updated successFUlly")
      })
    }

}
