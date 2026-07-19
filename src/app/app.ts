import { Component } from '@angular/core';
import { TodoInputComponent } from './components/todo-input/todo-input';
import { TodoListComponent } from './components/todo-list/todo-list';



@Component({
  selector:'app-root',
  standalone:true,
  templateUrl:'./app.html',
  imports: [TodoInputComponent ,TodoListComponent],
  styleUrl: './app.css'

})
export class AppComponent {


list:any[] = [];

filterstatus:any = 'all';



addtask(data:any){

  console.log("Child emitted:", data);

  const newTask = {
    id: Date.now(),
    name:data.name,
    dueDate:data.dueDate,
    status:1
  };


  this.list = [
    ...this.list,
    newTask
  ];


  console.log("Updated list:", this.list);

}



changestatus(data:any){

 const task = this.list.find(
   x => x.id === data.id
 );


 if(task){

   task.status = data.status;

 }

}



delete(id:number){

 this.list = this.list.filter(
   x => x.id !== id
 );

}


}