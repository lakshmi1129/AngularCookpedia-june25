import { Component } from '@angular/core';
import { Api } from '../../services/api';

@Component({
  selector: 'app-request-list',
  standalone: false,
  templateUrl: './request-list.html',
  styleUrl: './request-list.css',
})
export class RequestList {

   allTestimony:any =[]
  
    constructor(private api:Api){}
  
    ngOnInit(){
      this.getAllTestimony()
    }
  
    getAllTestimony(){
      this.api.getAllTestimonyAPI().subscribe((res:any)=>{
        this.allTestimony = res
        console.log(this.allTestimony);
        
      })
    }

    updateStatus(id:string,status:string){
      this.api.updateTestimonyAPI(id,status).subscribe((res:any)=>{
        this.getAllTestimony()
      })
    }

}
