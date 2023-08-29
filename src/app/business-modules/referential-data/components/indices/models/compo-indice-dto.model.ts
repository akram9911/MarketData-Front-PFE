import { IModel } from "src/app/core/models/model";

export class CompoIndiceDto implements IModel {
    ID:number=null;
    IndiceID: number = null;
    IndiceLinkedID: number = null;
    EquityLinkedID: number = null;
    Poids: number = null;
    NombreTitre: number = null;
    Cours: number = null;
    FacteurFlottant: number = null;
    Capitalisation: number = null;
    CapitalisationFlotante: number = null;
    IntegrationDate: string = null;
    Status: string = null;

    public constructor(init?: Partial<CompoIndiceDto>) {
        Object.assign(this, init);
    }

}
