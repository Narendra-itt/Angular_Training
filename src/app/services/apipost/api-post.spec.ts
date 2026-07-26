import { TestBed } from '@angular/core/testing';

import { ApiPost } from './api-post';

describe('ApiPost', () => {
  let service: ApiPost;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(ApiPost);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
