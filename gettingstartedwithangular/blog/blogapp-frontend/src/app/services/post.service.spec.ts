import { TestBed } from '@angular/core/testing';
import { provideHttpClient } from '@angular/common/http';
import { provideHttpClientTesting, HttpTestingController } from '@angular/common/http/testing';

import { PostService } from './post.service';

describe('PostService', () => {
  let service: PostService;
  let httpMock: HttpTestingController;

  beforeEach(() => {
    localStorage.removeItem('currentUser');
    TestBed.configureTestingModule({
      providers: [provideHttpClient(), provideHttpClientTesting()],
    });
    service = TestBed.inject(PostService);
    httpMock = TestBed.inject(HttpTestingController);
  });

  afterEach(() => {
    httpMock.verify();
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });

  it('should request the posts of the logged-in author', () => {
    localStorage.setItem('currentUser', JSON.stringify({ id: 7, username: 'tester' }));

    let result: unknown;
    service.getPostsByAuthor().subscribe((res) => (result = res));

    const req = httpMock.expectOne('/api/post/getPostsByAuthor');
    expect(req.request.method).toBe('POST');
    expect(req.request.body).toEqual({ author_id: 7 });
    req.flush({ data: [{ id: 1, name: 'City' }] });

    expect(result).toEqual({ data: [{ id: 1, name: 'City' }] });
  });

  it('should return an empty list without calling the API when no user is logged in', () => {
    let result: unknown;
    service.getPostsByAuthor().subscribe((res) => (result = res));

    expect(result).toEqual({ data: [] });
    httpMock.expectNone('/api/post/getPostsByAuthor');
  });
});