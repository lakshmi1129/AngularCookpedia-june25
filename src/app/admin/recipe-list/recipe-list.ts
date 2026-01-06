import { Component } from '@angular/core';
import { Api } from '../../services/api';

@Component({
  selector: 'app-recipe-list',
  standalone: false,
  templateUrl: './recipe-list.html',
  styleUrl: './recipe-list.css',
})
export class RecipeList {
  searchRecipe:string =""
  allRecipes:any =[]

  constructor(private api:Api){}

  ngOnInit(){
    this.getAllRecipes()

  }

  getAllRecipes(){
    this.api.getAllRecipeAPI().subscribe((res:any)=>{
      this.allRecipes =res
      console.log(this.allRecipes);
      
    })
  }

   removeRecipe(id:string){
      this.api.deleteRecipeAPI(id).subscribe((res:any)=>{
        this.getAllRecipes()
      })
    }

}
