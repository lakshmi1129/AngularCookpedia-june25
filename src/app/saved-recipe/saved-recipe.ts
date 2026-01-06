import { Component } from '@angular/core';
import { Api } from '../services/api';
import { Header } from '../header/header';
import { Footer } from '../footer/footer';
import { RouterLink } from '@angular/router';

@Component({
  selector: 'app-saved-recipe',
  imports: [Header,Footer,RouterLink],
  templateUrl: './saved-recipe.html',
  styleUrl: './saved-recipe.css',
})
export class SavedRecipe {
  // create a property to store array of saved recipes
  allRecipes:any =[]
  // apiservice dependency inject
  constructor(private api:Api){}
    // call the function inside ngOnInit()
    ngOnInit(){
      this.getAllSavedRecipes()
    }
  // define a function for call saverecipes api using service
  getAllSavedRecipes(){
    this.api.getSavedRecipeAPI().subscribe((res:any)=>{
      this.allRecipes = res
      console.log(this.allRecipes);
    })
  }

  removeSaveRecipe(id:string){
    this.api.deleteSavedRecipeAPI(id).subscribe((res:any)=>{
      this.getAllSavedRecipes()
    })
  }



}
