import { Component, signal } from '@angular/core';
import { TodoPage } from "./pages/todo-page/todo-page";

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [TodoPage],
  templateUrl: './app.html',
  styleUrl: './app.scss'
})
export class App {
  protected readonly title = signal('todo-project');
}
