import { Inject, Injectable } from "@angular/core";
import { HttpClient, HttpErrorResponse } from "@angular/common/http";
import { SanctionedEntity } from "../models/sanctioned-entity";
import { Observable, throwError } from "rxjs";
import { catchError } from "rxjs/operators";

@Injectable({
  providedIn: "root",
})
export class SanctionedEntitiesService {
  private readonly apiUrl: string = "/api/sanctioned-entities";

  constructor(private http: HttpClient) {}

  public getSanctionedEntities(): Observable<SanctionedEntity[]> {
    return this.http.get<SanctionedEntity[]>(this.apiUrl);
  }

  public addSanctionedEntity(
    entity: SanctionedEntity
  ): Observable<SanctionedEntity> {
    return this.http
      .post<SanctionedEntity>(this.apiUrl, entity)
      .pipe(catchError(this.handleError));
  }

  private handleError(error: HttpErrorResponse): Observable<never> {
    return throwError(error);
  }
}
