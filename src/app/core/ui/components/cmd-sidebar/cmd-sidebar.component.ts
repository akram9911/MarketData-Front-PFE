import { Component, OnInit, Input } from "@angular/core";
import { MenuNode } from "src/app/core/ui/models/tree.model";
import { Router } from "@angular/router";

@Component({
  selector: "app-cmd-sidebar",
  templateUrl: "./cmd-sidebar.component.html",
  styleUrls: ["./cmd-sidebar.component.scss"],
})
export class CMDSidebarComponent implements OnInit {
  @Input() dataSource: MenuNode[] = [];
  @Input() title: string = "";
  @Input() backButton: boolean = true;
  @Input() fa: boolean = false;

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
