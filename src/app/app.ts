import { Component, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { Header } from './header/header';
import { Banner } from "./banner/banner";
import { Projects } from "./projects/projects";
import { Skills } from "./skills/skills";
import { History } from "./history/history";
import { Footer } from "./footer/footer";

@Component({
  selector: 'app-root',
  imports: [Header, Banner, Projects, Skills, History, Footer],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {
  protected readonly title = signal('Portfolio');
}
