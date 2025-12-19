import { Component } from '@angular/core';//import component decorator  
import {ConserviceService, student_table} from"../conservice.service"//import service and interface
import {FormsModule} from"@angular/forms"//for ngModel
import {Router} from"@angular/router"//for navigation
import { CommonModule } from '@angular/common';//for ngFor
import {RouterModule} from"@angular/router" //for routerLink


@Component({
  selector: 'app-select-all',
  imports: [FormsModule,CommonModule,RouterModule],
  templateUrl: './select-all.component.html',
  styleUrl: './select-all.component.css'
})
export class SelectAllComponent {
  Getdata: student_table[]=[];

  constructor(public details:ConserviceService,private router:Router){}
  
  ngOnInit():void{
    this.getAllDetails();
  }
  getAllDetails():void{
    this.details.getAllStudent_table().subscribe((resp:any)=>{
      this.Getdata=resp; 
    });
  }

  delete(id:number):void{
    this.details.deleteStudent_table(id).subscribe(()=>{
      this.getAllDetails();
    }, (error)=>{
      console.log(error);
    });
  }
}
