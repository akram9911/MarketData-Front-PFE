import {
  HttpEvent,
  HttpHandler,
  HttpInterceptor,
  HttpRequest,
  HttpResponse,
} from "@angular/common/http";
import { Injectable } from "@angular/core";
import { Observable, of } from "rxjs";
import { map, tap } from "rxjs/operators";
import { CACHED_ROUTE } from "../services/api.service";

@Injectable()
export class CacheInterceptor implements HttpInterceptor {
  cache: Map<string, HttpResponse<any>> = new Map();

  intercept(
    req: HttpRequest<any>,
    next: HttpHandler
  ): Observable<HttpEvent<any>> {
    const cached = req.context.get(CACHED_ROUTE);
    if (cached) {
      const cachedResponse = this.cache.get(req.url);
      if (cachedResponse) {
        return of(cachedResponse.clone());
      } else {
        return next.handle(req).pipe(
          map((res) => {
            if (res instanceof HttpResponse) {
              this.cache.set(req.url, res.clone());
            }
            return res;
          })
        );
      }
    } else {
      return next.handle(req);
    }
  }
}
