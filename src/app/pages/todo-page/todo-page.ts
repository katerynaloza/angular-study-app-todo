import { ChangeDetectionStrategy, Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { TodoForm } from '../../components/todo-form/todo-form';
import { TodoList } from '../../components/todo-list/todo-list';
import { DoneList } from '../../components/done-list/done-list';

@Component({
  selector: 'app-todo-page',
  standalone: true,
  imports: [CommonModule, TodoForm, TodoList, DoneList],
  templateUrl: './todo-page.html',
  styleUrl: './todo-page.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class TodoPage {
  activeTodos = [
    {id: '1', title: 'Купити молоко', done: false},
    {id: '2', title: 'Купити хліб', done: false},
  ];
  completedTodos = [
    {id: '3', title: 'Вивчити Angular', done: true},
    {id: '4', title: 'Вивчити TypeScript', done: true},
  ];

  handleCreate(title: string) {}
  handleToggle(todoId: string) {}
  handleEdit(todoId: string) {}
  handleDelete(todoId: string) {}
  handleClearCompleted() {}
}
