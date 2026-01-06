import { Component } from '@angular/core';
import { Router } from '@angular/router';
import { Api } from '../../services/api';
import * as Highcharts from 'highcharts';

@Component({
  selector: 'app-dashboard',
  standalone: false,
  templateUrl: './dashboard.html',
  styleUrl: './dashboard.css',
})
export class Dashboard {

  HighCharts:typeof Highcharts = Highcharts;
  chartoptions ={}
  selected = new Date()
  isSidebarOpen :boolean =true
  columnWidth:string ="col-lg-10"
  userCount:number = 0
  recipeCount:number = 0
  downloadCount:number = 0
  requestCount:number = 0



  constructor(private route:Router,private api:Api){
    if(localStorage.getItem("chart")){
      let chartData = JSON.parse(localStorage.getItem("chart")||"")
      console.log(chartData);
      
      this.chartoptions ={
      chart: {
        type: 'bar'
     },
      title: {
          text: 'Analysis of download Recipe Based on Cusine',
          align:"left"
      },
      xAxis: {
        type: "category",
      },
      yAxis:{
         title: {
            text: "Total Download Recipe Count"
        }
      },
      legend: {
        enabled:false
      },
      credits:{
        enabled:false
      },
      series:[{
        name:"Cuisine",
        colorByPoint:true,
        type:"bar",
        data:chartData
      }]
      
    }
  }
}

  ngOnInit(){
    this.getUsercount()
    this.getDownloadcount()
    this.getRecipecount()
    this.getRequestcount()
  }

  getUsercount(){
    this.api.getAllUsersAPI().subscribe((res:any)=>{
      this.userCount = res.length
    })
  }
  getRecipecount(){
    this.api.getAllRecipeAPI().subscribe((res:any)=>{
      this.recipeCount = res.length
    })
  }

  getDownloadcount(){
    this.api.getAllDownloadsAPI().subscribe((res:any)=>{
      this.downloadCount = res.map((item:any)=>item.count).reduce((a:any,b:any)=>a+b)
    })
  }

  getRequestcount(){
    this.api.getAllTestimonyAPI().subscribe((res:any)=>{
      this.requestCount = res.filter((item:any)=>item.status =="Pending").length
    })
  }

  menuBtnClick(){
    this.isSidebarOpen = !this.isSidebarOpen
    this.columnWidth ="col"
  }

  logout(){
    sessionStorage.clear()
    localStorage.clear()
    this.route.navigateByUrl('/')
  }
}
