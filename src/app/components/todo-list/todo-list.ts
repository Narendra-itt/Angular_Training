import { Component, Input, Output, EventEmitter } from '@angular/core';

@Component({
  selector: 'app-todo-list',
  standalone: true,
  templateUrl: './todo-list.html',
  styleUrl: './todo-list.css'
})
export class TodoListComponent {


  @Input() list: any[] = [];
  

  filterstatus: any = 'all';

  @Output() statusChanged = new EventEmitter<any>();

 @Output() taskDeleted = new EventEmitter<number>();



  filterTask() {

    if(this.filterstatus === 'all') {
      return this.list;
    }

    return this.list.filter(
      task => task.status == this.filterstatus
    );

  }



  completedTasks(){

    return this.list.filter(
      task => task.status == 0
    ).length;

  }



  remainingTasks(){

    return this.list.filter(
      task => task.status == 1
    ).length;

  }



  cancelledTasks(){

    return this.list.filter(
      task => task.status == 2
    ).length;

  }



  changestatus(status:number,id:number){

    this.statusChanged.emit({
      status,
      id
    });

  }



  delete(id:number){

    this.taskDeleted.emit(id);

  }

}