import { Component, EventEmitter, Output } from '@angular/core';
import { FormsModule } from '@angular/forms';

@Component({
  standalone: true,
  selector: 'app-todo-form',
  imports: [FormsModule],
  templateUrl: './todo-form.html',
  styleUrl: './todo-form.scss'
})
export class TodoForm {
  @Output() createTodo = new EventEmitter<string>();

  title = '';

  submit() {
    if (this.title.trim()) {
      this.createTodo.emit(this.title.trim());
      this.title = '';
    }
  }
}
