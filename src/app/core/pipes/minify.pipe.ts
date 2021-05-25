import { Pipe, PipeTransform } from '@angular/core';

@Pipe({
  name: 'minify'
})
export class MinifyPipe implements PipeTransform {
  public transform(str: string, length : number = 131): string {
    return str.substr(0,length) + (str.length >= length ? ' ...' : '' );
  }
}
