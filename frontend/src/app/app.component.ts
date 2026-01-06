import { Component } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { DeadlineTimerComponent } from './components/deadline-timer/deadline-timer.component';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [RouterOutlet, DeadlineTimerComponent],
  templateUrl: './app.component.html',
  styleUrls: ['./app.component.css']
})
export class AppComponent {
  title = 'Deadline Tracker';
}
