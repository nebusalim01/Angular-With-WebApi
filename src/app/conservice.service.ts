import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
export interface student_table{
  Id:number;
  Name:string;
  Age:number;
  Mark:number;
}
const endpoint="http://localhost:63809/api/API/"
@Injectable({
  providedIn: 'root'
})
export class ConserviceService {

  constructor(private http: HttpClient) { }

  postStudent_table(student:any):Observable<any>{
    return this.http.post(endpoint+"post_studenttable",student);
  }

  getAllStudent_table():Observable<any>{
    return this.http.get(endpoint+"getAllDetails")
  }

  getDetailsById(id:number):Observable<any>{
    return this.http.get(endpoint+"getid_studenttable/"+id);
  }

  deleteStudent_table(id:number):Observable<any>{
    return this.http.delete(endpoint+"delete_studenttable/"+id);
  }

  updateStudent_table(id:number,student:student_table):Observable<any>{
    return this.http.put<student_table>(endpoint+"put_studenttable/"+id,student);
  }
}
