import { ComponentFixture, TestBed } from '@angular/core/testing';
import { DueloEquipaciones } from './duelo-equipaciones';

describe('DueloEquipaciones', () => {
  let component: DueloEquipaciones;
  let fixture: ComponentFixture<DueloEquipaciones>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [DueloEquipaciones],
    }).compileComponents();

    fixture = TestBed.createComponent(DueloEquipaciones);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
