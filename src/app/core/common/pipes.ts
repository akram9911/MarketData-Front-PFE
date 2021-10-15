import { Pipe, PipeTransform } from "@angular/core";
@Pipe({
  name: "eNumAsString",
})
export class ENumAsStringPipe implements PipeTransform {
  transform(value: number, enumType: any): any {
    return enumType[value];
  }
}

@Pipe({
  name: "enumToArray",
})
export class EnumToArrayPipe implements PipeTransform {
  transform(value): Object {
    return Object.keys(value)
      .filter((e) => !isNaN(+e))
      .map((o) => {
        return { index: +o, name: value[o] };
      });
  }
}
