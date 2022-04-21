import { Component } from '@angular/core';
import { CounterService } from "../../services/counter.service";
import { Observable } from "rxjs";

@Component({
  selector: 'app-counter-component',
  templateUrl: './counter.component.html'
})
export class CounterComponent {
  public count$: Observable<number> = this._counterService.count$;

  public constructor(private _counterService: CounterService) {
  }

  public incrementCounter(): void {
    this._counterService.increment();
  }
}
