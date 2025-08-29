import { Component, ChangeDetectionStrategy } from "@angular/core";
import { FormBuilder, FormGroup, Validators } from "@angular/forms";
import { Observable } from "rxjs";
import { catchError, switchMap, tap } from "rxjs/operators";
import { SanctionedEntity } from "../../models/sanctioned-entity";
import { SanctionedEntitiesService } from "../../services/sanctioned-entities.service";

@Component({
  selector: "app-sanctioned-entities",
  templateUrl: "./sanctioned-entities.component.html",
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class SanctionedEntitiesComponent {
  entityForm: FormGroup;
  entities$!: Observable<SanctionedEntity[]>;

  errorMessage: string | null = null;
  successMessage: string | null = null;

  constructor(
    private fb: FormBuilder,
    private entitiesService: SanctionedEntitiesService
  ) {
    this.entityForm = this.fb.group({
      name: ["", Validators.required],
      domicile: ["", Validators.required],
      accepted: [true, Validators.required],
    });

    this.loadEntities();
  }

  loadEntities() {
    this.entities$ = this.entitiesService.getSanctionedEntities();
  }

  onSubmit() {
    if (this.entityForm.invalid) {
      this.showError("All fields are required.");
      return;
    }

    const formValue = this.entityForm.value;

    this.entities$ = this.entitiesService.addSanctionedEntity(formValue).pipe(
      tap(() => {
        this.showSuccess("Entity added successfully!");
        this.entityForm.reset({ accepted: true });
      }),
      switchMap(() => this.entitiesService.getSanctionedEntities()),

      catchError((err) => {
        this.showError(err.error);

        return this.entitiesService.getSanctionedEntities();
      })
    );
  }

  trackByEntityId(index: number, entity: SanctionedEntity): string | number {
    return entity.id || index;
  }

  private showError(message: string) {
    this.errorMessage = message;
    this.successMessage = null;
  }

  private showSuccess(message: string) {
    this.successMessage = message;
    this.errorMessage = null;
  }
}
