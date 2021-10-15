import { Component, OnInit } from "@angular/core";
import { Title } from "@angular/platform-browser";
import { FAQ } from "src/app/core/models/faq/faq.model";
import { SidebarStateService } from "src/app/core/services/singelton/sidebar-state.service";

@Component({
  selector: "app-help",
  template: `<app-cmd-faq [faqs]="faqs" [title]="title"></app-cmd-faq>`,
})
export class HelpComponent {
  constructor() {}
  title: string = "Support";
  faqs: FAQ[] = [];
}
