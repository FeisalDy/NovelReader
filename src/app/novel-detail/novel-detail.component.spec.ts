import { ComponentFixture, TestBed } from '@angular/core/testing';
import { NovelDetailComponent } from './novel-detail.component';
import { ActivatedRoute } from '@angular/router';
import { of } from 'rxjs';

describe('NovelDetailComponent', () => {
  let component: NovelDetailComponent;
  let fixture: ComponentFixture<NovelDetailComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [NovelDetailComponent],
      providers: [
        {
          provide: ActivatedRoute,
          useValue: {
            params: of({ slug: 'shadow-of-the-ancients' }),
            queryParams: of({ page: 1 })
          }
        }
      ]
    }).compileComponents();

    fixture = TestBed.createComponent(NovelDetailComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
