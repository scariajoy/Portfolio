import { Component } from '@angular/core';
import { Timeline } from "../components/timeline/timeline";
import { TimelineEvent } from '../Models/timelineEvent';

@Component({
  selector: 'app-history',
  imports: [Timeline],
  templateUrl: './history.html',
  styleUrl: './history.css'
})
export class History {
 lorem = 'Lorem ipsum dolor sit amet consectetur adipisicing elit. Fuga officiis tempora ipsum adipisci tenetur sunt quae exercitationem sed pariatur porro!'
  experienceList: TimelineEvent[] = [
                new TimelineEvent('Experience 1', new Date('2022-09-16'), new Date('2022-09-16'), this.lorem+this.lorem),
                new TimelineEvent('Experience 2', new Date('2023-09-17'), new Date('2022-09-16'), this.lorem),
                new TimelineEvent('Experience 3', new Date('2024-09-18'), new Date('2022-09-16'), this.lorem+this.lorem),
                new TimelineEvent('Experience 4', new Date('2025-09-19'), new Date('2022-09-16'), this.lorem)
  ]
}
