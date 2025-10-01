import { Component, Input, Output, EventEmitter, ChangeDetectionStrategy } from '@angular/core';
import { TodoItem } from '../todo-item/todo-item';
import { Todo } from '../../core/models/todo.model';
import { NgForOf, NgIf } from '@angular/common';

@Component({
  selector: 'app-todo-list',
  standalone: true,
  imports: [TodoItem, NgForOf, NgIf],
  templateUrl: './todo-list.html',
  styleUrl: './todo-list.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class TodoList {
  @Input({ required: true }) todos!: Todo[];

  @Output() toggleTodo = new EventEmitter<string>();
  @Output() editTodo = new EventEmitter<string>();
  @Output() deleteTodo = new EventEmitter<string>();

  onToggle(id: string) {
    this.toggleTodo.emit(id);
  }

  onEdit(id: string) {
    this.editTodo.emit(id);
  }

  onDelete(id: string) {
    this.deleteTodo.emit(id);
  }
}
