import { Component, OnInit, Input } from "@angular/core";
import { MenuNode } from "src/app/core/ui/models/tree.model";
import { Router } from "@angular/router";

@Component({
  selector: "app-psw-sidebar",
  templateUrl: "./psw-sidebar.component.html",
  styleUrls: ["./psw-sidebar.component.scss"],
})
export class PswSidebarComponent implements OnInit {
  @Input() dataSource: MenuNode[] = [];
  @Input() title = "";
  @Input() backButton = true;
  @Input() fa = false;

  constructor(private router: Router) {}

  ngOnInit() {
    /*
    this.dataSource.map(x => {
      x.children = x.children.filter(c => c.active);
    });
    this.dataSource = this.dataSource.filter(x => x.active); */
  }

  navigateHome() {
    this.router.navigateByUrl("data/home(sidebar:data-sidebar)");
  }
}
