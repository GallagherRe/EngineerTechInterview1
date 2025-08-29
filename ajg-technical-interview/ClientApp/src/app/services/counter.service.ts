import { Injectable } from "@angular/core";
import { BehaviorSubject } from "rxjs";

@Injectable({
  providedIn: "root",
})
export class CounterService {
  private count$ = new BehaviorSubject<number>(0);
  get value$() {
    return this.count$.asObservable();
  }

  get value() {
    return this.count$.value;
  }

  increment() {
    this.count$.next(this.value + 1);
  }
}
