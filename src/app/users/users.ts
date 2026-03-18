import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { FilterPipe } from '../filter-pipe';

@Component({
  selector: 'app-users',
  standalone: true,
  imports: [CommonModule, FormsModule, FilterPipe],
  templateUrl: './users.html',
  styleUrl: './users.css'
})
export class UsersComponent {

  searchText = '';

  users = [
    { name: 'Rudrangi', age: 22, salary: 50000 },
    { name: 'Rahul', age: 25, salary: 60000 },
    { name: 'Priya', age: 23, salary: 55000 },
    { name: 'Amit', age: 27, salary: 70000 }
  ];

  today = new Date();

}