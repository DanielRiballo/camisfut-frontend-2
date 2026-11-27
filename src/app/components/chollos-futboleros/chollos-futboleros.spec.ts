import { ComponentFixture, TestBed } from '@angular/core/testing';
import { ChollosFutboleros } from './chollos-futboleros';

describe('ChollosFutboleros', () => {
  let component: ChollosFutboleros;
  let fixture: ComponentFixture<ChollosFutboleros>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [ChollosFutboleros],
    }).compileComponents();

    fixture = TestBed.createComponent(ChollosFutboleros);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
