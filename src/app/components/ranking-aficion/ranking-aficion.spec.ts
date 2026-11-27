import { ComponentFixture, TestBed } from '@angular/core/testing';
import { RankingAficion } from './ranking-aficion';

describe('RankingAficion', () => {
  let component: RankingAficion;
  let fixture: ComponentFixture<RankingAficion>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [RankingAficion],
    }).compileComponents();

    fixture = TestBed.createComponent(RankingAficion);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
