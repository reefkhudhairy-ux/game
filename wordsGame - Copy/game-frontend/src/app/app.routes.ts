import { Routes } from '@angular/router';
import { PlayerComponent } from './components/player/player.component';
import { GameComponent } from './components/game/game.component';
import { EndComponent } from './components/end/end.component';
import { endWith } from 'rxjs';

export const routes: Routes = [
  { path: '', component: PlayerComponent },
  {
    path: 'game',
    component: GameComponent,
  },
  {
    path: 'end',
    component: EndComponent,
  },
  {
    path: '**',
    redirectTo: '',
  },
];
