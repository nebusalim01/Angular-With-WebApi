import { Component } from '@angular/core';//import component decorator
import { ConserviceService ,student_table} from '../conservice.service';//import service and interface
import {Router, ActivatedRoute} from '@angular/router';//for navigation and getting route params
import{FormsModule} from"@angular/forms";//for ngModel
import{CommonModule} from"@angular/common";//for ngIf

@Component({
  selector: 'app-selectdetails',
  imports: [FormsModule,CommonModule],
  templateUrl: './selectdetails.component.html',
  styleUrl: './selectdetails.component.css'
})
export class SelectdetailsComponent {
  student:student_table | undefined; //pipe operator for null or undefined
  id:number=0;
  constructor(private rest:ConserviceService,private route:ActivatedRoute,private router:Router){}
  ngOnInit(){
    var paramId=this.route.snapshot.paramMap.get('id');//id get from querystring or url
    if(paramId!=null && paramId!=undefined){
      this.id=+paramId;
    }
    this.rest.getDetailsById(this.id).subscribe(
      (data:student_table)=>
      this.student={...data}
    );
}
}