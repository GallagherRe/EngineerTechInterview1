import { async, ComponentFixture, TestBed } from '@angular/core/testing';
import { By } from '@angular/platform-browser';
import { RouterTestingModule } from '@angular/router/testing';
import { NavMenuComponent } from './nav-menu.component';
import { CommonModule } from '@angular/common';

describe('NavMenuComponent', () => {
  let component: NavMenuComponent;
  let fixture: ComponentFixture<NavMenuComponent>;

  beforeEach(async(() => {
    TestBed.configureTestingModule({
      imports: [CommonModule, RouterTestingModule],
      declarations: [NavMenuComponent]
    }).compileComponents();
  }));

  beforeEach(() => {
    fixture = TestBed.createComponent(NavMenuComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create the component', () => {
    expect(component).toBeTruthy();
  });

  it('should initialize with isExpanded = false', () => {
    expect(component.isExpanded).toBe(false);
  });

  it('should toggle isExpanded when toggle() is called', () => {
    expect(component.isExpanded).toBe(false);
    component.toggle();
    expect(component.isExpanded).toBe(true);
    component.toggle();
    expect(component.isExpanded).toBe(false);
  });

  it('should collapse the menu when collapse() is called', () => {
    component.isExpanded = true;
    component.collapse();
    expect(component.isExpanded).toBe(false);
  });

  it('should update aria-expanded attribute when toggled', () => {
    const button = fixture.debugElement.query(By.css('button')).nativeElement;
    expect(button.getAttribute('aria-expanded')).toBe('false');

    component.toggle();
    fixture.detectChanges();

    expect(button.getAttribute('aria-expanded')).toBe('true');
  });

  it('should apply "show" class to navbar-collapse when expanded', () => {
    const collapseDiv = fixture.debugElement.query(By.css('.navbar-collapse')).nativeElement;

    // Initially collapsed
    expect(collapseDiv.classList).not.toContain('show');

    component.toggle();
    fixture.detectChanges();

    expect(collapseDiv.classList).toContain('show');
  });
});