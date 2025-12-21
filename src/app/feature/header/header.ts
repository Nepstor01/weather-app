import { Component } from '@angular/core';
import { Units } from '../units/units';

@Component({
  selector: 'app-header',
  imports: [Units],
  templateUrl: './header.html',
  styleUrl: './header.scss',
})
export class Header {
  public getLocal = () => {
    return localStorage.getItem('local');
  };

  ngOnInit() {}
}
