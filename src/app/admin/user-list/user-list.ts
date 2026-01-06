import { Component } from '@angular/core';
import { Api } from '../../services/api';

@Component({
  selector: 'app-user-list',
  standalone: false,
  templateUrl: './user-list.html',
  styleUrl: './user-list.css',
})
export class UserList {

  allusers:any =[]

  constructor(private api:Api){}

  ngOnInit(){
    this.getAllUsers()
  }

  getAllUsers(){
    this.api.getAllUsersAPI().subscribe((res:any)=>{
      this.allusers = res
      console.log(this.allusers);
      
    })
  }

}
