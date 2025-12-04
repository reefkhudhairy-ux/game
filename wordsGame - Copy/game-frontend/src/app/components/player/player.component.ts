import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { ApiService } from '../../services/api.service';
import { Router } from '@angular/router';

@Component({
  selector: 'app-player',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './player.component.html',
  styleUrl: './player.component.css'
})
export class PlayerComponent {
 playerData= {
  name: '',
  region: '',
  city: '',
 }

 constructor(private api: ApiService, private router: Router){}

 onSubmit(){
  if(this.playerData.name && this.playerData.region && this.playerData.city){
    this.api.registerPlayer(this.playerData).subscribe({
      next: (respons) => {
        localStorage.setItem('playerId', respons._id);
        localStorage.setItem('playerName', respons.name);

        this.router.navigate(["/game"]);
      },
      error: (error) => {
        console.error("error when tje player registers")}
    });
  }
 }

}