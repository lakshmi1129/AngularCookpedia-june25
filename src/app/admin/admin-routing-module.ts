import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { Dashboard } from './dashboard/dashboard';
import { DownloadList } from './download-list/download-list';
import { RecipeList } from './recipe-list/recipe-list';
import { UserList } from './user-list/user-list';
import { RequestList } from './request-list/request-list';
import { ManageRecipe } from './manage-recipe/manage-recipe';

const routes: Routes = [
  // http://localhost:4200/admin
  {
    path:"",component:Dashboard,title:"Admin Dashboard"
  },
  // http://localhost:4200/admin/download-list
  {
    path:"download-list",component:DownloadList,title:"RecipeDownloadList"
  },
  // http://localhost:4200/admin/recipe-list
  {
    path:"recipe-list",component:RecipeList,title:"Recipe List"
  },
  // http://localhost:4200/admin/user-list
  {
    path:"user-list",component:UserList,title:"User List"
  },
  // http://localhost:4200/admin/request-list
  {
    path:"request-list",component:RequestList,title:"CLient Request List"
  },
  // http://localhost:4200/admin/recipe/add
  {
    path:"recipe/add",component:ManageRecipe,title:"Add Recipe"
  },
  // http://localhost:4200/admin/recipe/id/edit
  {
    path:"recipe/:id/edit",component:ManageRecipe,title:"Edit Recipe"
  },

];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule]
})
export class AdminRoutingModule { }
