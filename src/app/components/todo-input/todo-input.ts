import { Component, EventEmitter, Output } from '@angular/core';

@Component({
  selector: 'app-todo-input',
  standalone: true,
  templateUrl: './todo-input.html',
  styleUrl: './todo-input.css'
})
export class TodoInputComponent {

  @Output() taskAdded = new EventEmitter<any>();

  addtask(name: string, dueDate: string) {

    if (!name.trim()) return;

    this.taskAdded.emit({
      name: name,
      dueDate: dueDate
    });

  }

}