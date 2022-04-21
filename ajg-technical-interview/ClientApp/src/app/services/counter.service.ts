import { Injectable } from '@angular/core';
import { BehaviorSubject, Observable } from 'rxjs';

@Injectable({ providedIn: 'root' })
export class CounterService {
  private _count$: BehaviorSubject<number> = new BehaviorSubject<number>(this.load());

  readonly count$: Observable<number> = this._count$.asObservable();

  public increment(): void {
    const newVal: number = this._count$.value + 1;
    this._count$.next(newVal);
    this.save(newVal);
  }

  private load(): number {
    const raw: string = localStorage.getItem('count');
    return raw ? parseInt(raw) : 0;
  }

  private save(value: number): void {
    localStorage.setItem('count', value.toString());
  }
}
