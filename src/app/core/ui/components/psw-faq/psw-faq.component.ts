import { Component, OnInit, Input } from "@angular/core";
import { SidebarStateService } from "src/app/core/services/singelton/sidebar-state.service";
import { FAQ } from "src/app/core/models/faq/faq.model";

@Component({
  selector: "app-psw-faq",
  templateUrl: "./psw-faq.component.html",
  styleUrls: ["./psw-faq.component.scss"],
})
export class PswFaqComponent implements OnInit {
  constructor(private _sss: SidebarStateService) {}

  ngOnInit() {
    this._sss.setIsNavDisabled(false);
    this.displayedFAQs = this.faqs;
  }

  @Input() faqs: FAQ[] = [];
  @Input() title: string = "";

  displayedFAQs: FAQ[] = [];

  search(v: string) {
    this.displayedFAQs = this.faqs.filter(
      (x) => x.Answer.includes(v) || x.Title.includes(v)
    );
    if (v != "") {
      this.displayedFAQs.map((x) => {
        x.Title = x.Title.replace(v, `<span class="searched-flag">${v}</span>`);
        x.Answer = x.Answer.replace(
          v,
          `<span class="searched-flag">${v}</span>`
        );
      });
    }
  }
}
