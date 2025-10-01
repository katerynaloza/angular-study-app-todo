import { Component, Input, Output, EventEmitter, ChangeDetectionStrategy } from '@angular/core';
import { NgIf } from '@angular/common';

@Component({
  selector: 'app-todo-item',
  imports: [
    NgIf
  ],
  templateUrl: './todo-item.html',
  styleUrl: './todo-item.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class TodoItem {
  @Input({ required: true }) todoId!: string;
  @Input({ required: true }) title!: string;
  @Input() done: boolean = false;
  @Input() isCompleted: any;

  @Output() toggle = new EventEmitter<string>();
  @Output() edit = new EventEmitter<string>();
  @Output() delete = new EventEmitter<string>();
}
