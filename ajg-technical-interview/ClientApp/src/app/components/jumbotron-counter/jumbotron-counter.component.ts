import { Component } from "@angular/core";
import { CounterService } from "src/app/services/counter.service";
import { Observable } from "rxjs";

@Component({
  selector: "app-jumbotron-counter",
  templateUrl: "./jumbotron-counter.component.html",
})
export class JumbotronCounterComponent {
  count$: Observable<number>;
  constructor(private counter: CounterService) {
    this.count$ = this.counter.value$;
  }
}
