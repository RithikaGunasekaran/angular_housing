import { Component, signal } from '@angular/core';
import { RouterModule, RouterOutlet } from '@angular/router';
import { Home } from './home/home';

@Component({
  selector: 'app-root',
  imports: [RouterOutlet,RouterModule],
  templateUrl: './app.html',
  styleUrl: './app.css'
})

export class App {

}


//   //steps
//   1. ng serve
//   2. npm install -g json-server /
//   run json-server --watch db.json
  
// angular official doc
// https://v17.angular.io/tutorial/first-app/first-app-lesson-01

