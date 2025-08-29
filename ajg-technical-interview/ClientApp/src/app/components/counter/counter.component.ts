import { Component, OnInit } from "@angular/core";
import { CounterService } from "../../services/counter.service";
import { Observable } from "rxjs";

@Component({
  selector: "app-counter-component",
  templateUrl: "./counter.component.html",
})
export class CounterComponent {
  count$: Observable<number>;
  constructor(private counter: CounterService) {
    this.count$ = this.counter.value$;
  }

  public incrementCounter() {
    this.counter.increment();
  }
}
