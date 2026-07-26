import { ChangeDetectorRef, Component, OnInit, signal } from '@angular/core';
import { ApiPost } from '../../services/apipost/api-post';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-obserrvable',
  imports: [CommonModule],
  templateUrl: './obserrvable.html',
  styleUrl: './obserrvable.css',
})
export class Obserrvable implements OnInit {

  posts: any[] = [];
loading = true;
  constructor(private apipost: ApiPost, private cd: ChangeDetectorRef) {}

async ngOnInit() {
    const response: any = await this.apipost.getPosts();
    this.posts = response.recipes;
    this.loading = false;
    this.cd.detectChanges();
    console.log(this.posts);
     console.log(this.loading);
  }
}