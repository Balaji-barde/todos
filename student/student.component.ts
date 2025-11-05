import { Component } from '@angular/core';
import { Istudent } from '../model/student';

@Component({
  selector: 'app-student',
  templateUrl: './student.component.html',
  styleUrls: ['./student.component.scss'],
})
export class StudentComponent {
  stdArr: Array<Istudent> = [
    {
      fname: 'Tony',
      lname: 'Stark',
      isActive: true,
      email: 'tonystark@gmail.com',
      contact: 88888889900,
    },
    {
      fname: 'jhon',
      lname: 'Stark',
      isActive: false,
      email: 'jhonstark@gmail.com',
      contact: 88888899900,
    },
    {
      fname: 'may',
      lname: 'doe',
      isActive: true,
      email: 'maydoe@gmail.com',
      contact: 77888889900,
    },
    {
      fname: 'june',
      lname: 'doe',
      isActive: false,
      email: 'junedoek@gmail.com',
      contact: 99888889900,
    },
  ];
}
