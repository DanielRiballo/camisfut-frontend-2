import { ComponentFixture, TestBed } from '@angular/core/testing';
import { ArchivoHistorico } from './archivo-historico';

describe('ArchivoHistorico', () => {
  let component: ArchivoHistorico;
  let fixture: ComponentFixture<ArchivoHistorico>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [ArchivoHistorico],
    }).compileComponents();

    fixture = TestBed.createComponent(ArchivoHistorico);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
