import { Injectable } from "@angular/core";
import { SecurityClaim } from "projects/Security/src/app/security-claims/models/security-claim.model";
import { AuthenticationService } from "../services/authentication.service";

@Injectable({
  providedIn: "root",
})
export class ClaimVerifier {
  currentUserClaims: SecurityClaim[] = [];
  projects: string[] = [];

  constructor(private authenticationService: AuthenticationService) {
    this.authenticationService.currentUser.subscribe((res) => {
      if (res != null) {
        this.currentUserClaims = res.claims;
        this.projects = this.extractProjects(this.currentUserClaims || []);
      } else {
        this.currentUserClaims = null;
        this.projects = [];
      }
    });
  }

  extractProjects(claims): string[] {
    if (claims != null) {
      return claims.map((x) => x.ClaimProject.Name);
    }
    return [];
  }

  extractAreas(project: string): string[] {
    return this.currentUserClaims
      .filter((x) => x.ClaimProject.Name == project)
      .map((x) => x.ClaimArea.Name);
  }

  Verifiy(projects: string[], claims = []): boolean {
    this.projects = [...new Set(this.extractProjects(this.currentUserClaims))];
    if (projects.length > 0) {
      return projects.some((p) => this.projects.includes(p));
    } else {
      return true;
    }
  }

  VerifiyWithArea(project: string, areas: string[], claims = []): boolean {
    this.projects = this.extractProjects(claims);
    if (project != null) {
      if (this.projects.includes(project)) {
        if (areas == null) {
          return true;
        } else {
          return claims
            .filter((c) => c.ClaimProject.Name === project)
            .some((p) =>
              areas.includes(p.ClaimArea != null ? p.ClaimArea.Name : "")
            );
        }
      } else {
        return false;
      }
    } else {
      return true;
    }
  }
}
