import { IModel } from "src/app/core/models/model";
import { Indice } from "./indice.model";
import { Equity } from "../../actions/models/equity.model";

export class CompoIndice implements IModel {
    ID: number;
    IndiceID: number;
    IndiceCompo: Indice;
    ActionCompo: Equity;
    Poids: number;
    NombreTitres: number;
    Cours: number;
    FacteurFlottant: number;
    Capitalisation: number;
    CapitalisationFlotante: number;
    DateIntegration: Date;
    Statut: string;

}
