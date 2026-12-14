import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { of } from 'rxjs';
import { Post } from '../models/post.model';

@Injectable({
  providedIn: 'root',
})
export class AddPostService {
  constructor(private http: HttpClient) {}

  addPost(post: Post) {
    const user = JSON.parse(localStorage.getItem('currentUser') as string);
    if (!user) {
      return of({ status: 'error' });
    }

    return this.http.post('/api/post/createPost', {
      title: post.getTitle(),
      text: post.getText(),
      author_id: user.id,
    });
  }

  updatePost(post: Post) {
    console.log(post);
    const user = JSON.parse(localStorage.getItem('currentUser') as string);
    if (!user) {
      return of({ status: 'error' });
    }
    return this.http.put('/api/post/updatePost', {
      id: post.getId(),
      title: post.getTitle(),
      text: post.getText(),
      author_id: user.id,
    });
  }

  deletePost(post: Post) {
    return this.http.post(`/api/post/deletePost/`, {
      id: post.getId(),
    });
  }
}
