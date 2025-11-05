import { Component, OnInit } from '@angular/core';
import { Itodo } from '../model/todo';

@Component({
  selector: 'app-todos',
  templateUrl: './todos.component.html',
  styleUrls: ['./todos.component.scss']
})
export class TodosComponent implements OnInit {

  constructor() { }

  ngOnInit(): void {
  }
  todosArr:Array<Itodo>=[
    {
      todoItem:"HTML"
    },
    {
      todoItem:"CSS"
    },
    {
      todoItem:"ANGULAR"
    }
  ]
}
