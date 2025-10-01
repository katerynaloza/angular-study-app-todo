import { Component, Input, Output, EventEmitter, ChangeDetectionStrategy } from '@angular/core';
import { Todo } from '../../core/models/todo.model';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-done-list',
  imports: [CommonModule],
  templateUrl: './done-list.html',
  styleUrl: './done-list.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class DoneList {
  @Input({ required: true }) todos: Todo[] = [];
  @Output() toggleTodo = new EventEmitter<string>();
  @Output() deleteTodo = new EventEmitter<string>();
  @Output() clearTodo = new EventEmitter<string>();
}
