import { Component, Input } from '@angular/core';
import { TimelineEvent } from '../../Models/timelineEvent';
import { formatDate } from '@angular/common';

@Component({
  selector: 'app-timeline',
  imports: [],
  templateUrl: './timeline.html',
  styleUrl: './timeline.css'
})
export class Timeline {
  @Input() timelineList: TimelineEvent[] = [new TimelineEvent()];

  longDate(date: Date | undefined): string{
    if(date !== undefined)
      return formatDate(date, 'longDate', 'en-US')
    return "" 
  }
}
