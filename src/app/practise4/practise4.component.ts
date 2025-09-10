import { Component } from '@angular/core';
import { MatButtonModule } from '@angular/material/button';
import {MatTabsModule} from '@angular/material/tabs';
import { RouterLink, RouterOutlet } from '@angular/router';

@Component({
  selector: 'app-practise4',
  imports: [
    MatTabsModule,
    MatButtonModule,
    RouterLink,
    RouterOutlet
  ],
  templateUrl: './practise4.component.html',
  styleUrl: './practise4.component.css'
})
export class Practise4Component {
  links = ['First', 'Second', 'Third'];
  activeLink = this.links[0];

  addLink() {
    this.links.push(`Link ${this.links.length + 1}`);
  }
}
