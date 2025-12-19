import { Component, Input } from '@angular/core';
import {ConserviceService} from"../conservice.service"
import{Router}from"@angular/router"
import{FormsModule} from"@angular/forms"

@Component({
  selector: 'app-insert-db',
  imports: [FormsModule],
  templateUrl: './insert-db.component.html',
  styleUrl: './insert-db.component.css'
})
export class InsertDBComponent {
  @Input() studentData={Name:'',Age:0,Mark:0};

  constructor(private rest:ConserviceService,private router:Router){}

  ngOnInit():void{
  }
addStudentData(): void {
  this.rest.postStudent_table(this.studentData).subscribe((result)=>{
    this.router.navigate(['/displaydb']);
  }, (error)=>{
    console.log(error);
  });
}

}
