import { Component  } from '@angular/core';
import { FAQ } from 'src/app/core/models/faq/faq.model';

@Component({
  selector: 'app-help',
  template: '<app-cmd-faq [faqs]="faqs" [title]="title"></app-cmd-faq>',


})
export class HelpComponent  {

  constructor() { }




  faqs : FAQ[]= []
  title : string = "Market Data"





}
