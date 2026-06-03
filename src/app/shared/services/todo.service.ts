import { Injectable } from '@angular/core';
import { Itodo } from '../models/Itodo';
import { Observable, of, Subject } from 'rxjs';
import { MatSnackBar } from '@angular/material/snack-bar';

@Injectable({
  providedIn: 'root'
})
export class TodoService {
edittodoobj$:Subject<Itodo>=new Subject<Itodo>();
todoArray:Itodo[]= [
  {
    todoId: '1',
    todoItem: 'Learn Angular',
    isCompleted: false
  },
  {
    todoId: '2',
    todoItem: 'Create Todo App',
    isCompleted: true
  },
  {
    todoId: '3',
    todoItem: 'Practice TypeScript',
    isCompleted: false
  },
  {
    todoId: '4',
    todoItem: 'Complete Project',
    isCompleted: false
  },
  {
    todoId: '5',
    todoItem: 'Deploy Application',
    isCompleted: true
  }
];
  constructor(private _snackbar:MatSnackBar) { }
  fetchAllTodos():Observable<Itodo[]>{
    return of(this.todoArray);
  }

  addTodo(todoobj:Itodo){
   this.todoArray.unshift(todoobj);
   this._snackbar.open(`the todoItem is ${todoobj.todoId} is added succesfully!!!!!!`,'close');
   
  }

//   getremovetodo(id:string){
// let getIndex=this.todoArray.findIndex(t=>t.todoId===id);
// let removeID=this.todoArray.splice(getIndex,1);
//    this._snackbar.open(`the todoItem is ${removeID} is added succesfully!!!!!!`,'close');
//   }

  getedittodo(todo:Itodo){
    console.log(todo); 
  }

  removetodo(id:string){
let getIndex= this.todoArray.findIndex(t=>t.todoId===id);
let removeID=this.todoArray.splice(getIndex,1);
   this._snackbar.open(`the todoItem is ${removeID} is added succesfully!!!!!!`,'close');
  }


  updatedTodo(updatedObj:Itodo){
let getIndex= this.todoArray.findIndex(t=>t.todoId===updatedObj.todoId);
this.todoArray[getIndex]=updatedObj;
   this._snackbar.open(`the todoItem is ${updatedObj.todoId} is added succesfully!!!!!!`,'close');
}
}