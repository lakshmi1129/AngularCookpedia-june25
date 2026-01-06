import { Component } from '@angular/core';
import { Header } from '../header/header';
import { Footer } from '../footer/footer';
import { Api } from '../services/api';
import { SearchPipe } from '../pipes/search-pipe';
import { FormsModule } from '@angular/forms';
import { NgxPaginationModule } from 'ngx-pagination';
import { Router } from '@angular/router';

@Component({
  selector: 'app-recipes',
  imports: [Header,Footer,SearchPipe,FormsModule,NgxPaginationModule],
  templateUrl: './recipes.html',
  styleUrl: './recipes.css',
})
export class Recipes {

  showCuisine = false;
  showMeal = false;

   p: number = 1;
   searchKey:string =""
   allRecipes:any =[]
   dummyAllRecipes:any =[]
   cuisineArray:any =[]
   mealArray:any =[]
  
    constructor(private api:Api,private router:Router){}
  
    ngOnInit(){
      this.getAllRecipes() 
    }
  
    getAllRecipes(){
      this.api.getAllRecipeAPI().subscribe((res:any)=>{
        this.allRecipes = res
        this.dummyAllRecipes =this.allRecipes
        console.log(this.allRecipes);
        this.allRecipes.forEach((item:any)=>{
          !this.cuisineArray.includes(item.cuisine) && this.cuisineArray.push(item.cuisine)
        })
        console.log(this.cuisineArray);
        const dummyMeal = this.allRecipes.map((item:any)=>item.mealType)
        // console.log(dummyMeal);
        const flatDummyMealArray = dummyMeal.flat(Infinity)
        // console.log(flatDummyMealArray);
        flatDummyMealArray.forEach((item:any)=>{
            !this.mealArray.includes(item) && this.mealArray.push(item)
        })
        console.log(this.mealArray);
        
      })
    }

    filterRecipe(key:string,value:string){
      this.allRecipes = this.dummyAllRecipes.filter((item:any)=>item[key].includes(value))
    }

    viewRecipe(recipeId:string){
      if(sessionStorage.getItem("token")){
        // recipe/:id/view
        this.router.navigateByUrl(`recipe/${recipeId}/view`)
      }else{
        alert("Please Login For Data....")
      }
    }

}
