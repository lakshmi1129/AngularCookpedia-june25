import { Component, Input } from '@angular/core';
import { Api } from '../../services/api';
import { RecipeModel } from '../model/recipeModel';
import { Router } from '@angular/router';

@Component({
  selector: 'app-manage-recipe',
  standalone: false,
  templateUrl: './manage-recipe.html',
  styleUrl: './manage-recipe.css',
})
export class ManageRecipe {

  @Input() id !:string
  recipeDetails:RecipeModel ={}
  cuisineArray:any =[]
  mealArray:any =[]
  ingredients:any =[]
  instructions:any =[]
  mealTypeArray:any =[]


  

  constructor(private api:Api,private router:Router){}
  
    ngOnInit(){
      this.getAllRecipes() 
      console.log(this.id);
    }
  
    getAllRecipes(){
      this.api.getAllRecipeAPI().subscribe((res:any)=>{

        if(this.id){
          this.recipeDetails = res.find((item:any)=>item._id==this.id)
          this.ingredients = this.recipeDetails.ingredients
          this.instructions =this.recipeDetails.instructions
          this.mealTypeArray= this.recipeDetails.mealType
        }

        res.forEach((item:any)=>{
          !this.cuisineArray.includes(item.cuisine) && this.cuisineArray.push(item.cuisine)
        })
        console.log(this.cuisineArray);
        const dummyMeal = res.map((item:any)=>item.mealType)
        // console.log(dummyMeal);
        const flatDummyMealArray = dummyMeal.flat(Infinity)
        // console.log(flatDummyMealArray);
        flatDummyMealArray.forEach((item:any)=>{
            !this.mealArray.includes(item) && this.mealArray.push(item)
        })
        console.log(this.mealArray);
        
      })
    }
    addIngredients(ingredientsValue:any){
      console.log(ingredientsValue);
      if(ingredientsValue.value){
        this.ingredients.push(ingredientsValue.value)
        ingredientsValue.value=""
        console.log(this.ingredients);
      }  
    }

    removeIngredient(value:string){
      this.ingredients = this.ingredients.filter((item:string)=>item!=value)
    }

    addInstructions(instructionValue:any){
      console.log(instructionValue);
      if(instructionValue.value){
        this.instructions.push(instructionValue.value)
        instructionValue.value=""
        console.log(this.instructions);
      }  
    }

    removeInstructions(value:string){
      this.instructions = this.instructions.filter((item:string)=>item!=value)
    }

    mealTypeSelect(event:any){
      if(event.target.checked){
        !this.mealTypeArray.includes(event.target.name) && this.mealTypeArray.push(event.target.name)
      }else{
        this.mealTypeArray = this.mealTypeArray.filter((item:string)=>item!=event.target.name)
      }
      console.log(this.mealTypeArray);
      
    }

    removeMealType(meal:string){
      this.mealTypeArray = this.mealTypeArray.filter((item:string)=>item!=meal)
    }

    addRecipe(){
      console.log(this.recipeDetails);
      this.recipeDetails.ingredients = this.ingredients
      this.recipeDetails.instructions = this.instructions
      this.recipeDetails.mealType = this.mealTypeArray
      const {name,ingredients,instructions,prepTimeMinutes,cookTimeMinutes,servings,difficulty,cuisine,caloriesPerServing,image,mealType} = this.recipeDetails

      if(name && ingredients!.length>0 && instructions!.length>0 && prepTimeMinutes && cookTimeMinutes && servings && difficulty && cuisine && caloriesPerServing && image && mealType!.length>0){
        // alert("proceed")
        this.api.addRecipeAPI(this.recipeDetails).subscribe({
          next:(res:any)=>{
            alert("Recipe Added Successfully!!!!")
            this.recipeDetails={}
            this.ingredients =[]
            this.instructions =[]
            this.mealTypeArray=[]
            this.router.navigateByUrl("/admin/recipe-list")
          },
          error:(reason:any)=>{
            alert(reason.error)
            this.recipeDetails.name=""
          }
        })
      }else{
        alert("Please fill the Form")
      }
      
    }

    editRecipe(){
      this.recipeDetails.ingredients = this.ingredients
      this.recipeDetails.instructions = this.instructions
      this.recipeDetails.mealType = this.mealTypeArray
      const {name,ingredients,instructions,prepTimeMinutes,cookTimeMinutes,servings,difficulty,cuisine,caloriesPerServing,image,mealType} = this.recipeDetails

      if(name && ingredients!.length>0 && instructions!.length>0 && prepTimeMinutes && cookTimeMinutes && servings && difficulty && cuisine && caloriesPerServing && image && mealType!.length>0){
        //  alert("proceed")
        this.api.updateRecipeAPI(this.id,this.recipeDetails).subscribe({
          next:(res:any)=>{
            alert("Recipe Updated Successfully!!!!")
            this.recipeDetails={}
            this.ingredients =[]
            this.instructions =[]
            this.mealTypeArray=[]
            this.router.navigateByUrl("/admin/recipe-list")
          },
          error:(reason:any)=>{
            alert(reason.error)
            this.recipeDetails.name=""
          }
        })

       
      }else{
        alert("Please fill the Form")
      }

    }

   

}
