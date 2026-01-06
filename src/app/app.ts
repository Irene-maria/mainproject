import { Component, signal } from '@angular/core';
import { RouterOutlet, RouterLinkWithHref, RouterLink } from '@angular/router';

@Component({
  selector: 'app-root',
  imports: [RouterOutlet, RouterLink],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {
  collegename="Amal Jyothi College"

  person={name :'Irene',
    email:'irenemariabiju7@Gmail.com',
    contact:'8547154261'
  }
  protected readonly title = signal('thirdproject');
  
}

