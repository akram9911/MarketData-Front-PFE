import { IModel } from "src/app/core/models/model";
import { Indice } from "./indice.model";
import { Equity } from "../../../actions/models/equity.model";

export class CompoIndice implements IModel {
    ID: number;
    IndiceID: number;
    Indice:Indice;
    IndiceLinked: Indice;
    EquityLinked: Equity;
    IndiceLinkedID: Number;
    EquityLinkedID: Number;
    Poids: number;
    NombreTitre: number;
    Cours: number;
    FacteurFlottant: number;
    Capitalisation: number;
    CapitalisationFlotante: number;
    IntegrationDate: Date;
    Status: string;

}
