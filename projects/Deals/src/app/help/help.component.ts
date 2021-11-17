import { Component, OnInit } from "@angular/core";
import { FAQ } from "src/app/core/models/faq/faq.model";

@Component({
  selector: "app-help",
  template: '<app-psw-faq [faqs]="faqs" [title]="title"></app-psw-faq>',
})
export class HelpComponent {
  constructor() {}

  title: string = "Deals";
  faqs: FAQ[] = [];
}
