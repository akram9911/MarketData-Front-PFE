import { BehaviorSubject, Observable } from "rxjs";
import { Injectable } from "@angular/core";
import { Subject } from "rxjs";

@Injectable({
  providedIn: "root",
})
export class SidebarStateService {
  public isNavDisabled$ = new Subject();
  public NavToogle$ = new Subject<boolean>();

  isNavDisabled() {
    return this.isNavDisabled$;
  }

  setIsNavDisabled(val: boolean) {
    this.isNavDisabled$.next(val);
  }

  constructor() {}
}
