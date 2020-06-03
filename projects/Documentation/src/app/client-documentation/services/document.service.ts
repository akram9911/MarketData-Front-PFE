import { Injectable } from "@angular/core";
import { ApiService } from "src/app/core/services/api.service";
import { Document } from "../models/document.model";
import { DocumentDto } from "../models/document-dto.model";
import { HttpClient } from "@angular/common/http";
import { DatePipe } from "@angular/common";
import { environment } from "src/environments/environment";
import { Observable, of } from "rxjs";
import * as CommonRoutes from "src/app/core/common/routes";
import * as Routes from "../../helpers/routes";

@Injectable({
  providedIn: "root",
})
export class DocumentService extends ApiService<Document> {
  constructor(protected http: HttpClient, protected datePipe: DatePipe) {
    super(http, datePipe);
    this.api_url = environment.DOCUMENTATION_API_URL;
  }

  public GetAll(): Observable<Document[]> {
    return super.getAnyList<Document>(Routes.api_documents_prefix);
  }

  public GetById(id: number): Observable<Document> {
    return super.get(Routes.api_documents_prefix + id);
  }

  public Add(model: DocumentDto): Observable<Document> {
    return super.post(Routes.api_documents_prefix, model);
  }

  public Update(id: number, model: DocumentDto): Observable<any> {
    return super.put(Routes.api_documents_prefix + id, model);
  }

  public Delete(id: number): Observable<any> {
    return super.delete(Routes.api_documents_prefix + id);
  }

  public Search(document: DocumentDto): Observable<Document[]> {
    return super.postAny<Document>(
      Routes.api_documents_prefix + CommonRoutes.api_search_suffix, document
    );
  }

  public GetTree(docs: Document[]): GroupedDocument {
    const root = docs.find((x) => x.ParentID == null);
    console.log(root)
    if (root !== null) {
      return this.getDocsRecursive(root.Id, docs);
    }
    return null;
  }

  private getDocsRecursive(root: number, docs: Document[]): GroupedDocument {
    const rootNode = docs.filter((d) => d.Id === root)[0];
    //console.log("Root Node", rootNode);
    const children = docs.filter((d) => d.ParentID === rootNode.Id);
    //console.log("Chidlren");
    //console.log(children);
    if (children.length == 0) {
      //console.log("Leaf Return ");
      return new GroupedDocument(rootNode, []);
    }

    const subs: GroupedDocument[] = [];
    children.forEach((c) => subs.push(this.getDocsRecursive(c.Id, docs)));
    //console.log("Final Return ", new GroupedDocument(rootNode, subs), subs);
    return new GroupedDocument(rootNode, subs);
  }

  private getDocsRecursive2(root: number, docs: Document[]): GroupedDocument[] {
    const rootNode = docs.filter((d) => d.Id === root)[0];
    //console.log("Root Node", rootNode);
    const children = docs.filter((d) => d.ParentID === rootNode.Id);
    //console.log("Chidlren");
    //console.log(children);
    if (children.length == 0) {
      //console.log("Leaf Return ");
      return [new GroupedDocument(rootNode, [])];
    }

    const subs: GroupedDocument[] = [];
    children.forEach((c) => subs.push(this.getDocsRecursive(c.Id, docs)));
    //console.log("Final Return ", new GroupedDocument(rootNode, subs), subs);
    return [new GroupedDocument(rootNode, subs)];
  }
}

export class GroupedDocument {
  title: string;
  id: number;
  children: GroupedDocument[];

  constructor(doc : Document, children) {
    this.title = doc.Title;
    this.id = doc.Id;
    this.children = children;
  }
}
