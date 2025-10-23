import { Component } from '@angular/core';
import { SkillCard } from "../components/skill-card/skill-card";
import { Skill } from '../Models/skill';

@Component({
  selector: 'app-skills',
  imports: [SkillCard],
  templateUrl: './skills.html',
  styleUrl: './skills.css'
})
export class Skills {
  skillsList: Skill[] = [new Skill('C#', 'https://www.jetbrains.com/guide/assets/csharp-logo-265a149e.svg'),
    new Skill('Typescript', 'https://cdn-icons-png.flaticon.com/256/5968/5968381.png'),
  new Skill('C#', 'https://www.jetbrains.com/guide/assets/csharp-logo-265a149e.svg'),
    new Skill('Typescript', 'https://cdn-icons-png.flaticon.com/256/5968/5968381.png'),
  new Skill('C#', 'https://www.jetbrains.com/guide/assets/csharp-logo-265a149e.svg'),
    new Skill('Typescript', 'https://cdn-icons-png.flaticon.com/256/5968/5968381.png'),
    new Skill('C#', 'https://www.jetbrains.com/guide/assets/csharp-logo-265a149e.svg'),
    new Skill('Typescript', 'https://cdn-icons-png.flaticon.com/256/5968/5968381.png')]
  techstackList: Skill[] = [new Skill('.NET', 'https://upload.wikimedia.org/wikipedia/commons/thumb/7/7d/Microsoft_.NET_logo.svg/912px-Microsoft_.NET_logo.svg.png'),
    new Skill('Angular', 'https://angular.dev/assets/images/press-kit/angular_icon_gradient.gif'),new Skill('.NET', 'https://upload.wikimedia.org/wikipedia/commons/thumb/7/7d/Microsoft_.NET_logo.svg/912px-Microsoft_.NET_logo.svg.png'),
    new Skill('Angular', 'https://angular.dev/assets/images/press-kit/angular_icon_gradient.gif'),new Skill('.NET', 'https://upload.wikimedia.org/wikipedia/commons/thumb/7/7d/Microsoft_.NET_logo.svg/912px-Microsoft_.NET_logo.svg.png'),
    new Skill('Angular', 'https://angular.dev/assets/images/press-kit/angular_icon_gradient.gif'),new Skill('.NET', 'https://upload.wikimedia.org/wikipedia/commons/thumb/7/7d/Microsoft_.NET_logo.svg/912px-Microsoft_.NET_logo.svg.png'),
    new Skill('Angular', 'https://angular.dev/assets/images/press-kit/angular_icon_gradient.gif'),new Skill('.NET', 'https://upload.wikimedia.org/wikipedia/commons/thumb/7/7d/Microsoft_.NET_logo.svg/912px-Microsoft_.NET_logo.svg.png'),
    new Skill('Angular', 'https://angular.dev/assets/images/press-kit/angular_icon_gradient.gif')]
  
}
