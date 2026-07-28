import { ChangeDetectorRef, Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ApiPost } from '../../services/apipost/api-post';

@Component({
  selector: 'app-obserrvable',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './obserrvable.html',
  styleUrl: './obserrvable.css',
})
export class Obserrvable implements OnInit {

  posts: any[] = [];
  loading = true;

  constructor(
    private apipost: ApiPost,
    private cd: ChangeDetectorRef
  ) {}

  ngOnInit(): void {
    this.apipost.getPosts().subscribe({
      next: (response: any) => {
        this.posts = response.recipes;
        this.loading = false;

        console.log(this.posts);
        console.log(this.loading);

        this.cd.detectChanges(); 
      },
      error: (err) => {
        console.error('Error fetching posts:', err);
        this.loading = false;
      },
      complete: () => {
        console.log('Request completed');
      }
    });
  }
}
