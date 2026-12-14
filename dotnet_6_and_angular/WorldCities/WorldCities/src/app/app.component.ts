import { Component, OnInit, ChangeDetectionStrategy } from '@angular/core';
import { AuthService } from './auth/auth.service';
import {ConnectionService} from "angular-connection-service"

@Component({
  standalone: false,
  selector: 'app-root',
  templateUrl: './app.component.html',
  changeDetection: ChangeDetectionStrategy.Eager,
  styleUrls: ['./app.component.css'],
})
export class AppComponent implements OnInit {
  constructor(private authService: AuthService) {}

  ngOnInit(): void {
    this.authService.init();
  }

  title = 'WorldCities';
}
