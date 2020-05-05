import { IModel } from 'src/app/core/models/model';

export class Attachment implements IModel {
    ID?: number;
    Name: string;
    ContentType: string;
    File: any;
    Descriptive?: any;
    RequestID?: number;
    ResponseID?: number;

    constructor(name: string = "", type: string = "") {
    this.Name = name,
    this.ContentType = type
  }
}
