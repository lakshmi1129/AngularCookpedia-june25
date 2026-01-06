import { Component } from '@angular/core';
import { ActivatedRoute, RouterLink } from '@angular/router';
import { Api } from '../services/api';
import { Header } from '../header/header';
import { Footer } from '../footer/footer';
import { jsPDF } from 'jspdf'
import { autoTable } from 'jspdf-autotable'

@Component({
  selector: 'app-view-recipe',
  imports: [Header, Footer, RouterLink],
  templateUrl: './view-recipe.html',
  styleUrl: './view-recipe.css',
})
export class ViewRecipe {

  recipeId:string =""
  recipe:any =[]
  relatedRecipes:any=[]

  constructor(private route :ActivatedRoute,private api:Api){}

  ngOnInit(){
    this.route.params.subscribe((res:any)=>{
      console.log(res);
      this.recipeId =res.id
      console.log(this.recipeId); 
      this.getRecipeDetails(this.recipeId)
         
    })
  }

  getRecipeDetails(recipeId:string){
    this.api.viewRecipeAPI(recipeId).subscribe((res:any)=>{
  
      this.recipe = res
      console.log(this.recipe);
      this.getAllRelatedRecipe(res.cuisine)
      
    })
  }

  getAllRelatedRecipe(cuisine:string){
    this.api.relatedRecipeAPI(cuisine).subscribe((res:any)=>{
      if(res.length>1){
        this.relatedRecipes = res.filter((item:any)=>item.name !=this.recipe.name)
         console.log(this.relatedRecipes);
      }else{
        this.relatedRecipes=[]
      }      
    })
  }

  downloadRecipe(){
    this.api.downloadRecipeAPI(this.recipeId,this.recipe).subscribe((res:any)=>{
      // call chart data
      this.api.getChartData()
      this.generatePDF()
    })
  }

  // generate pdf
  generatePDF(){
    const pdf = new jsPDF()
    pdf.setFontSize(16)
    pdf.setTextColor("red")
    pdf.text(this.recipe.name,10,10)
    pdf.setFontSize(12)
    pdf.setTextColor("black")
    pdf.text(`Cuisine: ${this.recipe.cuisine}`,10,20)
    pdf.text(`Serving: ${this.recipe.servings}`,10,25)
    pdf.text(`Mode of Cooking: ${this.recipe.difficulty}`,10,30)
    pdf.text(`Total Prepration Time: ${this.recipe.prepTimeMinutes} Minutes`,10,35)
    pdf.text(`Total Cooking Time: ${this.recipe.cookTimeMinutes}`,10,40)
    pdf.text(`Total Calorie per Serving: ${this.recipe.caloriesPerServing}`,10,45)
    let head =[['Ingredients Needed','Cooking Instructions']]
    let body=[]
    body.push([this.recipe.ingredients,this.recipe.instructions])
    autoTable(pdf,{head,body,startY:50})
    pdf.output("dataurlnewwindow")
    pdf.save('download-recipe.pdf')
  }

  // save recipe
  saveRecipe(){
    this.api.saveRecipeAPI(this.recipeId,this.recipe).subscribe({
      next:(res:any)=>{
        alert("Recipe Added to your collection")
      },
      error:(reason:any)=>{
        alert(reason.error)
      }
    })
  }
  

}
