import { Pipe, PipeTransform } from '@angular/core';

@Pipe({
  name: 'minify'
})
export class MinifyPipe implements PipeTransform {
  public transform(str: string): string {
    return str.substr(0,130) + (str.length >= 131 ? '...' : '' );
  }
}
