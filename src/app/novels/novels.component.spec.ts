import { ComponentFixture, TestBed } from '@angular/core/testing';
import { NovelsComponent } from './novels.component';
import { NovelsService } from './novels.service';
import { ActivatedRoute } from '@angular/router';
import { of } from 'rxjs';

describe('NovelsComponent', () => {
  let component: NovelsComponent;
  let fixture: ComponentFixture<NovelsComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [NovelsComponent],
      providers: [
        NovelsService,
        {
          provide: ActivatedRoute,
          useValue: {
            queryParams: of({ page: 1 })
          }
        }
      ]
    }).compileComponents();

    fixture = TestBed.createComponent(NovelsComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });

  it('should load novels', () => {
    expect(component.paginatedResult).toBeDefined();
  });
});
