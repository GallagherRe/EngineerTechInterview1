import { Component } from '@angular/core';
import { SanctionedEntity } from '../../models/sanctioned-entity';
import { SanctionedEntitiesService } from '../../services/sanctioned-entities.service';
import { FormBuilder, FormGroup, Validators } from "@angular/forms";
import { map, take, tap } from "rxjs/operators";

@Component({
  selector: 'app-sanctioned-entities',
  templateUrl: './sanctioned-entities.component.html'
})
export class SanctionedEntitiesComponent {
  public serverError: string | null = null;

  public form: FormGroup = this.formBuilder.group({
    name: ['', Validators.required],
    domicile: ['', Validators.required],
    accepted: [false]
  });

  public entities: SanctionedEntity[] = [];

  public constructor(private formBuilder: FormBuilder, private entitiesService: SanctionedEntitiesService) {
    entitiesService.getSanctionedEntities().subscribe(entities => {
      this.entities = entities;
    });
  }

  public submit(): void {
    if (this.form.invalid) {
      return;
    }

    const formValue: Omit<SanctionedEntity, 'id'> = {
      name: this.form.value.name.trim(),
      domicile: this.form.value.domicile.trim(),
      accepted: !!this.form.value.accepted
    };

    const isDuplicate: boolean = this.entities.some((e: SanctionedEntity) =>
        e.name.toLowerCase() === formValue.name.toLowerCase() && e.domicile.toLowerCase() === formValue.domicile.toLowerCase()
    );
    if (isDuplicate) {
      this.serverError = 'Duplicate: name and domicile already exists.';
      return;
    }

    // Used this block for testing as I could not get the backend running on machine
    // const createdNorm: SanctionedEntity = {
    //   ...formValue,
    //   id: (this.entities.length + 1).toString(),
    //   name: (formValue.name || '').trim(),
    //   domicile: (formValue.domicile || '').trim()
    // };
    // this.entities = [...this.entities, createdNorm];

    this.entitiesService.addSanctionedEntity(formValue).pipe(
        take(1),
        map((created: SanctionedEntity) => {
          const createdNorm: SanctionedEntity = {
            ...created,
            name: (created.name || '').trim(),
            domicile: (created.domicile || '').trim()
          };
          this.entities = [...this.entities, createdNorm];
        }),
        tap(() => this.form.reset({ name: '', domicile: '', accepted: false }))
    ).subscribe();
  }
}
