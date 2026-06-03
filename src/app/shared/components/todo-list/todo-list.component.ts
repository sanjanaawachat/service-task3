import { Component, OnInit } from '@angular/core';
import { TodoService } from '../../services/todo.service';
import { Itodo } from '../../models/Itodo';

@Component({
  selector: 'app-todo-list',
  templateUrl: './todo-list.component.html',
  styleUrls: ['./todo-list.component.scss']
})
export class TodoListComponent implements OnInit {
  todoArray: Itodo[] = [];
constructor(private _todoService:TodoService) { }

  ngOnInit(): void {
  this.getalltodos();
  }
  getalltodos(){
    this._todoService.fetchAllTodos()
    .subscribe({
      next:data=>{
        this.todoArray=data;
      }
    })
  }

onremovetodo(id:string){
this._todoService.removetodo(id);
}

onedittodo(todo:Itodo){
console.log(todo);
this._todoService.edittodoobj$.next(todo);


}
}
