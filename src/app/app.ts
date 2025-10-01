import { Component, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { TodoPage } from "./pages/todo-page/todo-page";

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [RouterOutlet, TodoPage],
  templateUrl: './app.html',
  styleUrl: './app.scss'
})
export class App {
  protected readonly title = signal('todo-project');
}
