import { Routes } from '@angular/router';
import { InsertDBComponent } from './insert-db/insert-db.component';
import { SelectAllComponent } from './select-all/select-all.component';
import { SelectdetailsComponent } from './selectdetails/selectdetails.component';
import { EditdetailsComponent } from './editdetails/editdetails.component';


export const routes: Routes = [
    {path:'',component:SelectAllComponent},
    {path:'ins',component:InsertDBComponent},
    {path:'displaydb',component:SelectAllComponent},
    {path:'selectdetails/:id',component:SelectdetailsComponent},
    {path:'editdetails/:id',component:EditdetailsComponent}
];
