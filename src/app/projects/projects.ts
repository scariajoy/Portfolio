import { Component } from '@angular/core';
import { BlogCards } from '../components/blog-cards/blog-card';
import { BlogCard } from '../Models/blogCard';


@Component({
  selector: 'app-projects',
  imports: [BlogCards],
  templateUrl: './projects.html',
  styleUrl: './projects.css'
})
export class Projects {
  lorem = 'Lorem ipsum dolor sit amet, consectetur adipiscing elit. Fusce aliquam dictum tellus, sit amet sodales metus bibendum in. Morbi finibus nisl vitae ultrices rhoncus. Vivamus eget quam non nisi interdum posuere. Vestibulum suscipit lacus eu massa mollis, nec semper orci vehicula. Fusce ullamcorper interdum malesuada. Mauris at tellus scelerisque, laoreet ligula at, faucibus enim. Nunc ullamcorper malesuada odio, non molestie mi. Fusce blandit massa at lacus euismod eleifend.'
  imgSrc = 'https://images.unsplash.com/photo-1524758631624-e2822e304c36?ixlib=rb-1.2.1&ixid=MnwxMjA3fDF8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=2070&q=80'
    blogCardList: BlogCard[] = [new BlogCard('Build a portfolio', new Date('2025-09-18'), this.lorem, this.imgSrc),
      new BlogCard('Build a portfolio1', new Date('2025-09-18'), this.lorem,this.imgSrc),
      new BlogCard('Build a portfolio2', new Date('2025-09-18'), this. lorem,this.imgSrc),
      new BlogCard('Build a portfolio3', new Date('2025-09-18'), this.lorem,this.imgSrc),
      new BlogCard('Build a portfolio4', new Date('2025-09-18'), this.lorem,this.imgSrc),
      new BlogCard('Build a portfolio5', new Date('2025-09-18'), this.lorem,this.imgSrc),
      new BlogCard('Build a portfolio6', new Date('2025-09-18'), this.lorem,this.imgSrc),
      new BlogCard('Build a portfolio7', new Date('2025-09-18'), this.lorem,this.imgSrc)
    ]
}
