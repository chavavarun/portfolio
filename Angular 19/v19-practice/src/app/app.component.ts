import { Component } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { log } from 'node:console';
import { BootstrapOptions } from '@angular/core';

@Component({
  selector: 'app-root',
  imports: [RouterOutlet],
  templateUrl: './app.component.html',
  styleUrl: './app.component.css'
})
export class AppComponent {
  title = 'v19-practice';
  online : any = false;
  className = "status";

  keyup(event:any) {
    console.log('event is keyup',event);
    
  }
}
