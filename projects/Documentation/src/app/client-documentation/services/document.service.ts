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
import { DocumentContent } from "../models/document-content.model";
import { VersionDto } from "../../documentation-version/models/version-dto.model";
import { Version } from "../../documentation-version/models/version.model";
import { DocumentContentDto } from "../models/document-content-dto.model";
import { EnvService } from "src/app/core/services/settings/env.service";
@Injectable({
  providedIn: "root",
})
export class DocumentService extends ApiService<Document> {
  constructor(
    private env: EnvService,
    protected http: HttpClient,
    protected datePipe: DatePipe
  ) {
    super(http, datePipe, env);
    super.loadApiUrlDynamically("platformdocs");
  }

  public GetAll(): Observable<Document[]> {
    return super.getAnyList<Document>(Routes.api_documents_prefix);
  }

  public GetById(id: number): Observable<Document> {
    return super.get(Routes.api_documents_prefix + id);
  }

  public GetByDocumentId(documentId: number): Observable<DocumentContent[]> {
    return super.getAnyList(
      Routes.api_documentContents_prefix + "?documentId=" + documentId
    );
  }

  public GetBy(
    documentId: number,
    versionId: number
  ): Observable<DocumentContent> {
    return super.get(
      Routes.api_documentContents_prefix +
        "?documentId=" +
        documentId +
        "&versionId=" +
        versionId
    );
  }

  public Add(model: DocumentDto): Observable<Document> {
    return super.post(Routes.api_documents_prefix, model);
  }

  public AddContent(model: DocumentContentDto): Observable<DocumentContent> {
    return super.post(Routes.api_documentContents_prefix + "/", model);
  }

  public UpdateContent(id: number, model: DocumentContentDto): Observable<any> {
    return super.put(Routes.api_documentContents_prefix + "/" + id, model);
  }

  public Update(id: number, model: DocumentDto): Observable<any> {
    return super.put(Routes.api_documents_prefix + id, model);
  }

  public Delete(id: number): Observable<any> {
    return super.delete(Routes.api_documents_prefix + id);
  }

  public Search(document: DocumentDto): Observable<Document[]> {
    return super.postAny<Document>(
      Routes.api_documents_prefix + CommonRoutes.api_search_suffix,
      document
    );
  }

  public SearchVersion(version: VersionDto): Observable<Version[]> {
    return super.postAny<Version>(
      Routes.api_versions_prefix + CommonRoutes.api_search_suffix,
      version
    );
  }

  public GetTree(docs: Document[]): GroupedDocument {
    const root = docs.find((x) => x.ParentID == null);
    if (root && root !== null) {
      return this.getDocsRecursive(root.Id, docs);
    } else {
      const parentId = docs.find((p) => p.ParentID != null).ParentID;
      const rootDraft = docs.find((x) => x.ParentID == parentId);
      return this.getDocsRecursive(rootDraft.Id, docs);
    }
  }

  private getDocsRecursive(root: number, docs: Document[]): GroupedDocument {
    const rootNode = docs.filter((d) => d.Id === root)[0];
    const children = docs.filter((d) => d.ParentID === rootNode.Id);

    if (children.length === 0) {
      // Leaf Return
      return new GroupedDocument(rootNode, []);
    }

    const subs: GroupedDocument[] = [];
    children.forEach((c) => subs.push(this.getDocsRecursive(c.Id, docs)));
    // ordering subs
    // subs.sort((a, b) => a.order > b.order ? -1 : 0)
    return new GroupedDocument(rootNode, subs);
  }

  public GetNewOrder(docs: Document[], parentId: number): number {
    return (
      docs
        .filter((x) => x.ParentID === parentId)
        .map((p) =>
          p.DocumentContents.sort((a, b) => (a.Order > b.Order ? -1 : 0))
        )[0]
        .map((u) => u.Order)[0] + 1 || 0
    );
  }
}

export class GroupedDocument {
  title: string;
  id: number;
  order: number;
  isDraft: boolean;
  children: GroupedDocument[];
  documentContent: DocumentContent[];
  parentId: number;

  constructor(doc: Document, children) {
    this.title = doc.DocumentContents.find(
      (d) => d.DocumentID === doc.Id
    ).Title;
    this.id = doc.Id;
    this.order = doc.DocumentContents.filter(
      (d) => d.DocumentID === doc.Id
    )[0].Order;
    this.isDraft = doc.IsDraft;
    this.children = children;
    this.documentContent = doc.DocumentContents;
    this.parentId = doc.ParentID;
  }
}
