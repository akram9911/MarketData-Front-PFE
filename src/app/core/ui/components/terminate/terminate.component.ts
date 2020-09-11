import { Component, OnInit, OnDestroy } from '@angular/core';
import { Subject } from 'rxjs';

@Component({
  selector: 'app-terminate',
  template: 'NO UI'
})
export class TerminateComponent implements OnDestroy {

  protected _destroyed$ = new Subject();

  constructor() { }

  public ngOnDestroy(): void {
    console.log("Destroy Mechanism Called");
    this._destroyed$.next();
    this._destroyed$.complete();
  }

}
