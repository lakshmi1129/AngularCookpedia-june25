import { Routes } from '@angular/router';
import { Home } from './home/home';
import { About } from './about/about';
import { Contact } from './contact/contact';
import { Login } from './login/login';
import { Register } from './register/register';
import { Recipes } from './recipes/recipes';
import { Profile } from './profile/profile';
import { SavedRecipe } from './saved-recipe/saved-recipe';
import { ViewRecipe } from './view-recipe/view-recipe';
import { Pnf } from './pnf/pnf';
import { authGuard } from './guards/auth-guard';

export const routes: Routes = [
    // lazy loading- admin module , authorized
    {
        path:"admin",canActivate:[authGuard],loadChildren:()=>import("./admin/admin-module").then(m=>m.AdminModule)
    },

    // http://localhost:4200/
    {
        path:"",component:Home,title:"Home"
    },
    // http://localhost:4200/about
    {
        path:"about",component:About,title:"About"
    },
    // http://localhost:4200/contact
    {
        path:"contact",component:Contact,title:"Contact"
    },
    // http://localhost:4200/login
    {
        path:"login",component:Login,title:"Login"
    },
    // http://localhost:4200/register
    {
        path:"register",component:Register,title:"Register"
    },
    // http://localhost:4200/all-recipes
    {
        path:"all-recipes",component:Recipes,title:"All Recipes"
    },
    // http://localhost:4200/profile , authorized
    {
        path:"profile",canActivate:[authGuard],component:Profile,title:"Profile"
    },
    // http://localhost:4200/save-recipe , authorized
    {
        path:"save-recipe", canActivate:[authGuard],component:SavedRecipe,title:"Save Recipe"
    },
    // http://localhost:4200/recipe/id/view, authorized
    {
        path:"recipe/:id/view", canActivate:[authGuard],component:ViewRecipe,title:"View Recipe"
    },
    // http://localhost:4200/hsgdjsgdf
    {
        path:"**",component:Pnf,title:"Page not found"
    },
];
