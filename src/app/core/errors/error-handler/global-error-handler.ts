import { ErrorHandler, Injectable, Injector } from "@angular/core";
import { HttpErrorResponse } from "@angular/common/http";

@Injectable()
export class GlobalErrorHandler implements ErrorHandler {
  constructor(private injector: Injector) {}

  errors = [];

  handleError(error: Error | HttpErrorResponse) {
    this.errors.push(error);
    //console.log(this.errors)
  }
}
