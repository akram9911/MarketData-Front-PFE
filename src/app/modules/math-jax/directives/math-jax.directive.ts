import {
  Directive,
  Input,
  ElementRef,
  SimpleChanges,
  OnInit,
  OnChanges,
  OnDestroy,
} from "@angular/core";
import { Subject } from "rxjs";
import { MathContent } from "../models/math-content.model";
import { MathJaxService } from "../services/math-jax.service";
import { take, takeUntil } from "rxjs/operators";

@Directive({
  selector: "[appMath]",
})
export class MathJaxDirective implements OnInit, OnChanges, OnDestroy {
  private alive$ = new Subject<boolean>();

  @Input()
  private appMath: MathContent;
  private readonly _el: HTMLElement;

  constructor(private service: MathJaxService, private el: ElementRef) {
    this._el = el.nativeElement as HTMLElement;
  }

  ngOnInit(): void {
    this.service
      .ready()
      .pipe(take(1), takeUntil(this.alive$))
      .subscribe((res) => {
        console.log("rendering mathml");
        this.service.render(this._el, this.appMath);
      });
  }

  ngOnChanges(changes: SimpleChanges): void {
    console.log(changes);
    this.service
      .ready()
      .pipe(take(1), takeUntil(this.alive$))
      .subscribe((res) => {
        console.log("rendering mathml");
        this.service.render(this._el, this.appMath);
      });
  }

  ngOnDestroy(): void {
    this.alive$.next(false);
  }
}
