import { TestBed } from '@angular/core/testing';
import { provideHttpClient } from '@angular/common/http';
import { provideHttpClientTesting, HttpTestingController } from '@angular/common/http/testing';

import { AddPostService } from './add-post.service';
import { Post } from '../models/post.model';

describe('AddPostService', () => {
  let service: AddPostService;
  let httpMock: HttpTestingController;

  beforeEach(() => {
    localStorage.removeItem('currentUser');
    TestBed.configureTestingModule({
      providers: [provideHttpClient(), provideHttpClientTesting()],
    });
    service = TestBed.inject(AddPostService);
    httpMock = TestBed.inject(HttpTestingController);
  });

  afterEach(() => {
    httpMock.verify();
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });

  it('should create the post for the logged-in author', () => {
    localStorage.setItem('currentUser', JSON.stringify({ id: 7, username: 'tester' }));

    let result: unknown;
    service.addPost(new Post('Title', 'Text')).subscribe((res) => (result = res));

    const req = httpMock.expectOne('/api/post/createPost');
    expect(req.request.method).toBe('POST');
    expect(req.request.body).toEqual({ title: 'Title', text: 'Text', author_id: 7 });
    req.flush({ status: 'success' });

    expect(result).toEqual({ status: 'success' });
  });

  it('should update the post for the logged-in author', () => {
    localStorage.setItem('currentUser', JSON.stringify({ id: 7, username: 'tester' }));
    const post = new Post('Title', 'Text');
    post.setId('42');

    let result: unknown;
    service.updatePost(post).subscribe((res) => (result = res));

    const req = httpMock.expectOne('/api/post/updatePost');
    expect(req.request.method).toBe('PUT');
    expect(req.request.body).toEqual({ id: '42', title: 'Title', text: 'Text', author_id: 7 });
    req.flush({ status: 'success' });

    expect(result).toEqual({ status: 'success' });
  });

  it('should not call the API when no user is logged in', () => {
    const post = new Post('Title', 'Text');
    post.setId('42');

    let addResult: unknown;
    let updateResult: unknown;
    service.addPost(post).subscribe((res) => (addResult = res));
    service.updatePost(post).subscribe((res) => (updateResult = res));

    expect(addResult).toEqual({ status: 'error' });
    expect(updateResult).toEqual({ status: 'error' });
    httpMock.expectNone('/api/post/createPost');
    httpMock.expectNone('/api/post/updatePost');
  });
});