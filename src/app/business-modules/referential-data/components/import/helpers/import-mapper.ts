import { EquityDto } from "../../../actions/models/search/equity-dto.model";
import { CorporateActionDto } from "../../../corporate-action/models/corporate-action-dto.model";
import {
  BasicServiceFactory,
  BasicTypes,
} from "../../../basic/services/basic-factory";
import { ImportEntity } from "../models/entity-import.enum";
import { Bond } from "../../../bonds/models/bond.model";
import { BondDto } from "../../../bonds/models/bond-dto.model";
import { Observable, concat, forkJoin, zip } from "rxjs";
import { BasicModel } from "../../../common/models/basic-model.model";
import { map, concatMap } from "rxjs/operators";

export class ImportMapper {
  constructor(private _commonFactory: BasicServiceFactory) {}

  Map(obj: any, importEntity: ImportEntity) {
    const obs: Observable<any>[] = [];
    switch (importEntity) {
      case ImportEntity.Bond:
        const dto = new BondDto();
        Object.keys(new BondDto())
          .filter((x) => x.endsWith("ID"))
          .map((key) => {
            const slicedKey = key.slice(0, key.length - 2);
            const service = this._commonFactory.Get(
              BasicTypes[MappingRules.get(slicedKey)]
            );
            if (service != null) {
              obs.push(
                service.GetByShortName(obj[slicedKey]).pipe(
                  map((x) => {
                    Object.defineProperty(obj, key, {
                      value: x.ID,
                      writable: true,
                      enumerable: true,
                    });
                  })
                )
              );
            }
          });
      /*  forkJoin(obs).subscribe(res => {

            if(idx == obs.length -1 ){
              console.log("Return statements")
              return obj
            }
          }) */
    }
  }
}

export const MappingRules = new Map<string, string>([
  ["Currency", "Currencies"],
]);
