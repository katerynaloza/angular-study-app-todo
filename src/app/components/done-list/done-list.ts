import { Component, Input, Output, EventEmitter, ChangeDetectionStrategy } from '@angular/core';
import { Todo } from '../../core/models/todo.model';
import { CommonModule } from '@angular/common';
import { TodoItem } from '../todo-item/todo-item';

@Component({
  selector: 'app-done-list',
  imports: [CommonModule, TodoItem],
  templateUrl: './done-list.html',
  styleUrl: './done-list.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class DoneList {
  @Input({ required: true }) todos: Todo[] = [];
  @Output() toggleTodo = new EventEmitter<any>();
  @Output() deleteTodo = new EventEmitter<any>();
  @Output() clearTodo = new EventEmitter<any>();
  @Output() clearAll = new EventEmitter<any>();
}
