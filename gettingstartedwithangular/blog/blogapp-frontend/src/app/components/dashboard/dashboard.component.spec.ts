import { ComponentFixture, TestBed } from '@angular/core/testing';
import { ReactiveFormsModule } from '@angular/forms';
import { RouterModule } from '@angular/router';
import { provideHttpClient } from '@angular/common/http';
import { provideHttpClientTesting } from '@angular/common/http/testing';
import { of } from 'rxjs';

import { DashboardComponent } from './dashboard.component';
import { AddPostComponent } from '../add-post/add-post.component';
import { PostComponent } from '../post/post.component';
import { PostService } from '../../services/post.service';

describe('DashboardComponent', () => {
  let component: DashboardComponent;
  let fixture: ComponentFixture<DashboardComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [ ReactiveFormsModule, RouterModule.forRoot([]) ],
      declarations: [ DashboardComponent, AddPostComponent, PostComponent ],
      providers: [
        provideHttpClient(),
        provideHttpClientTesting(),
        { provide: PostService, useValue: { getPostsByAuthor: vi.fn().mockReturnValue(of({ data: [] })) } satisfies Partial<PostService> }
      ]
    })
    .compileComponents();

    fixture = TestBed.createComponent(DashboardComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});