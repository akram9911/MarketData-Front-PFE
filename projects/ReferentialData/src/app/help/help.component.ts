import { Component, OnInit, ViewEncapsulation } from "@angular/core";
import { SidebarStateService } from "src/app/core/services/singelton/sidebar-state.service";
import { FAQ } from "src/app/core/models/faq/faq.model";

@Component({
  selector: "app-help",
  template: '<app-cmd-faq [faqs]="faqs" [title]="title"></app-cmd-faq>',
})
export class HelpComponent {
  constructor() {}

  faqs: FAQ[] = [
    {
      Title: "How to validate a bond ? ",
      Answer:
        'To validate a bond, you can click "Edit" and skip all the steps to the final one (Recap), there you will find in right bottom the button "Valider".',
    },
    {
      Title:
        "I try to generate cashflows for a bond, but i keep getting nothing ! ",
      Answer:
        "In this case you need to set a different <code>Maturity Date</code> ",
    },
  ];

  title = "Referential Data";
}
