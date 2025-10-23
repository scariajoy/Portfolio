import { Component, Input } from '@angular/core';
import { Skill } from '../../Models/skill';

@Component({
  selector: 'app-skill-card',
  imports: [],
  templateUrl: './skill-card.html',
  styleUrl: './skill-card.css'
})
export class SkillCard {
@Input() skill: Skill = new Skill();

//skill = new Skill('C#','https://www.jetbrains.com/guide/assets/csharp-logo-265a149e.svg')
}
