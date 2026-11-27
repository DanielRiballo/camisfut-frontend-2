import { ComponentFixture, TestBed } from '@angular/core/testing';
import { MapaFutbolero } from './mapa-futbolero';

describe('MapaFutbolero', () => {
  let component: MapaFutbolero;
  let fixture: ComponentFixture<MapaFutbolero>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [MapaFutbolero],
    }).compileComponents();

    fixture = TestBed.createComponent(MapaFutbolero);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
