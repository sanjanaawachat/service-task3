import { NgModule, ɵɵclassMapInterpolate1 } from '@angular/core';
import { BrowserModule } from '@angular/platform-browser';
import { AppComponent } from './app.component';
import { TodoDashComponent } from './shared/components/todo-dash/todo-dash.component';
import { TodoListComponent } from './shared/components/todo-list/todo-list.component';
import { TodoFormComponent } from './shared/components/todo-form/todo-form.component';
import { FormsModule } from '@angular/forms';
import { BrowserAnimationsModule } from '@angular/platform-browser/animations';
import{ MatIconModule } from '@angular/material/icon'
import { MatSnackBarModule } from '@angular/material/snack-bar';
@NgModule({
  declarations: [
    AppComponent,
    TodoDashComponent,
    TodoListComponent,
    TodoFormComponent
  ],
  imports: [
    BrowserModule,
  FormsModule,
  BrowserAnimationsModule,
  MatIconModule,
MatSnackBarModule

  ],
  providers: [],
  bootstrap: [AppComponent]
})
export class AppModule { }
