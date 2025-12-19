import { Component,Input } from '@angular/core';//import component decorator 
import{ConserviceService,student_table}from"../conservice.service"//import service and interface
import{Router, ActivatedRoute}from"@angular/router"//for navigation and getting route params
import{FormsModule}from"@angular/forms"//for ngModel
import{CommonModule}from"@angular/common"//for ngIf
import{RouterModule}from"@angular/router"//for routerLink


@Component({
  selector: 'app-editdetails',
  imports: [FormsModule,CommonModule,RouterModule],
  templateUrl: './editdetails.component.html',
  styleUrl: './editdetails.component.css'
})
export class EditdetailsComponent {
  @Input() studentData:any={Id:0,Name:'',Age:0,Mark:0};
  id:number=0;
  constructor(private rest:ConserviceService,private route:ActivatedRoute,private router:Router){}

  ngOnInit():void{
    var paramId=this.route.snapshot.paramMap.get('id');//id get from querystring or url
    if(paramId!=null && paramId!=undefined){
      this.id=+paramId;
    }

    this.rest.getDetailsById(this.id).subscribe((data:{})=>{
      this.studentData=data;
    });
  }
  updateStudentData():void{
    this.rest.updateStudent_table(this.id,this.studentData).subscribe((result)=>{
      this.router.navigate(['/displaydb']);
    }, (error)=>{
      console.log(error);
    });
  }

}
