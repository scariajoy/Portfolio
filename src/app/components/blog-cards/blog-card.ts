import { Component, Input, input, ɵDEFER_BLOCK_CONFIG } from '@angular/core';
import { BlogCard } from '../../Models/blogCard';
import { formatDate } from '@angular/common';

@Component({
  selector: 'app-blog-cards',
  imports: [],
  templateUrl: './blog-card.html',
  styleUrl: './blog-card.css'
})
export class BlogCards {

  @Input() blogCard: BlogCard = new BlogCard();
  longDate(date: Date | undefined): string{
    if(date !== undefined)
      return formatDate(date, 'longDate', 'en-US')
    return "" 
  }

}
