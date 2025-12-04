import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Router } from '@angular/router';
import { FormsModule } from '@angular/forms';

@Component({
  standalone: true,
  selector: 'app-end',
  imports: [CommonModule],
  templateUrl: './end.component.html',
  styleUrl: './end.component.css',
})
export class EndComponent implements OnInit {
  userName: string | null = '';

  constructor(private router: Router) {}

  ngOnInit(): void {
    this.userName = localStorage.getItem('userName');
  }
// محتاجه تعديل 
  startNewGame() {
    localStorage.removeItem('userId');
    localStorage.removeItem('userName');

    this.router.navigate(['/']);
  }
}
