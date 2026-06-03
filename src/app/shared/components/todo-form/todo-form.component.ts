import { Component, OnInit, ViewChild } from '@angular/core';
import { Itodo } from '../../models/Itodo';
import { NgForm } from '@angular/forms';
import { TodoService } from '../../services/todo.service';

@Component({
  selector: 'app-todo-form',
  templateUrl: './todo-form.component.html',
  styleUrls: ['./todo-form.component.scss']
})
export class TodoFormComponent implements OnInit {
  @ViewChild('todoForm') todoForm!: NgForm;
  edittodo!:Itodo;
  isInEditmode: boolean = false;
  constructor(private _todoservice: TodoService) { }

  ngOnInit(): void {
 this.onedittodo();  
}
  onAddTodo() {
    let addobj: Itodo = {
      ...this.todoForm.value,
      id: Date.now().toString()
    }
    console.log(addobj);
    this._todoservice.addTodo(addobj);
    this.todoForm.reset();
  }

  onedittodo(){
this._todoservice.edittodoobj$.subscribe({
  next:data=>{
this.todoForm.form.patchValue(data);
this.isInEditmode=true;
  },
  error:err=>{
console.log(err);

  }
})
  }
  onupdatetodo() {
    let updatedObj:Itodo={
    ...this.todoForm.value,
     
    }
   console.log(updatedObj);
   this._todoservice.updatedTodo(updatedObj);
   this.todoForm.reset();

  }

}
