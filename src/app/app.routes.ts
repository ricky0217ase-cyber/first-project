import { Routes } from '@angular/router';
import { Practise2Component } from './practise2/practise2.component';
import { Practise1Component } from './practise1/practise1.component';
import { Practise3Component } from './practise3/practise3.component';
import { Practise4Component } from './practise4/practise4.component';
import { Practise5Component } from './practise5/practise5.component';

export const routes: Routes = [
  { path: 'practise3', component:Practise3Component},
  { path: 'practise2', component:Practise2Component},
  { path: 'practise1', component:Practise1Component},
  { path: 'practise4', component:Practise4Component},
  { path: 'practise5', component:Practise5Component}
];
