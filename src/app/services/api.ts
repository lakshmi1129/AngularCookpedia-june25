import { HttpClient, HttpHeaders } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { RecipeModel } from '../admin/model/recipeModel';

@Injectable({
  providedIn: 'root',
})
export class Api {

  server_url = "http://localhost:3000"

  constructor(private http:HttpClient){}

  getAllRecipeAPI(){
    return this.http.get(`${this.server_url}/all-recipes`)
  }

  // add testimony
  addTestimonyAPI(reqBody:any){
    return this.http.post(`${this.server_url}/add-testimony`,reqBody)
  }

  //add-user
  addUserAPI(reqBody:any){
    return this.http.post(`${this.server_url}/add-user`,reqBody)
  }

  //login
  loginAPI(reqBody:any){
    return this.http.post(`${this.server_url}/login`,reqBody)
  }

  // appendToken in header
  appendToken(){
    let headers = new HttpHeaders()
    const token = sessionStorage.getItem("token")
    if(token){
      headers = headers.append("Authorization",`Bearer ${token}`)
    }
    return {headers}
  }

  // recipe/:id/view
  viewRecipeAPI(recipeId:any){
    return this.http.get(`${this.server_url}/recipe/${recipeId}/view`,this.appendToken())
  }

   // recipe/:id/view
  relatedRecipeAPI(cuisine:any){
    return this.http.get(`${this.server_url}/related-recipes?cuisine=${cuisine}`,this.appendToken())
  }

   // download recipe- /recipe/:id/download
  downloadRecipeAPI(recipeId:string,reqBody:any){
    return this.http.post(`${this.server_url}/recipe/${recipeId}/download`,reqBody,this.appendToken())
  }

  // save recipe- recipe/:id/save
  saveRecipeAPI(recipeId:string,reqBody:any){
    return this.http.post(`${this.server_url}/recipe/${recipeId}/save`,reqBody,this.appendToken())
  }

  // get save recipes- get-saved-recipes
  getSavedRecipeAPI(){
    return this.http.get(`${this.server_url}/get-saved-recipes`,this.appendToken())
  }

  // delete save recipes- /remove-saved-/:id/recipes
  deleteSavedRecipeAPI(id:string){
    return this.http.delete(`${this.server_url}/remove-saved-/${id}/recipes`,this.appendToken())
  }

  // get download recipes- get-saved-recipes
  getDownloadRecipeAPI(){
    return this.http.get(`${this.server_url}/user-downloads`,this.appendToken())
  }

  // user/edit
  editUserAPI(reqBody:any){
    return this.http.post(`${this.server_url}/user/edit`,reqBody,this.appendToken())
  }

  // all-users
  getAllUsersAPI(){
    return this.http.get(`${this.server_url}/all-users`,this.appendToken())
  }

  // all-downloads
   getAllDownloadsAPI(){
    return this.http.get(`${this.server_url}/all-downloads`,this.appendToken())
  }

  // all-testimony
   getAllTestimonyAPI(){
    return this.http.get(`${this.server_url}/all-testimony`,this.appendToken())
  }


  // /testimony/:id/update
   updateTestimonyAPI(id:string,status:string){
    return this.http.get(`${this.server_url}/testimony/${id}/update?status=${status}`,this.appendToken())
  }

  // /approved-testimony
   getApprovedTestimonyAPI(){
    return this.http.get(`${this.server_url}/approved-testimony`)
  }

  // /add-recipe
  addRecipeAPI(reqBody:any){
    return this.http.post(`${this.server_url}/add-recipe`,reqBody,this.appendToken())
  }

  // /recipe/:id/edit
  updateRecipeAPI(id:string,reqBody:RecipeModel){
    return this.http.put(`${this.server_url}/recipe/${id}/edit`,reqBody,this.appendToken())
  }

  // /recipe/:id/delete
  deleteRecipeAPI(id:string){
    return this.http.delete(`${this.server_url}/recipe/${id}/delete`,this.appendToken())
  }


   getChartData(){
    this.getAllDownloadsAPI().subscribe((res:any)=>{

      console.log(res);
      // input: [recipeCuisine,count]
      // 
      // [{cusine:count}]

      // create an empty array for output, object for storing each array item
      let downloadArrayList:any =[]
      let output:any ={}
      // get each array item of res and store its recipeCuisine  & count to a variable.
      res.forEach((item:any)=>{
        let cuisine = item.recipeCuisine
        let currentCount = item.count
        if(output.hasOwnProperty(cuisine)){
          output[cuisine] += currentCount
        }else{
          output[cuisine] = currentCount
        }
      })
      console.log(output);
      for(let cuisine in output){
        downloadArrayList.push({name:cuisine,y:output[cuisine]})
      }
      console.log(downloadArrayList);
      localStorage.setItem("chart",JSON.stringify(downloadArrayList))
    })
  }
}
