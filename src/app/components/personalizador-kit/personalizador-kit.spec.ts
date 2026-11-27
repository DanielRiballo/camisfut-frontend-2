import { ComponentFixture, TestBed } from '@angular/core/testing';
import { PersonalizadorKit } from './personalizador-kit';

describe('PersonalizadorKit', () => {
  let component: PersonalizadorKit;
  let fixture: ComponentFixture<PersonalizadorKit>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [PersonalizadorKit],
    }).compileComponents();

    fixture = TestBed.createComponent(PersonalizadorKit);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
