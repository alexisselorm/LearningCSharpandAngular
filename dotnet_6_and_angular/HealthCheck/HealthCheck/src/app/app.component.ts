import { HttpClient } from '@angular/common/http';
import { Component, ChangeDetectionStrategy } from '@angular/core';
import  {ConnectionService} from "angular-connection-service"
@Component({
  standalone: false,
  selector: 'app-root',
  templateUrl: './app.component.html',
  changeDetection: ChangeDetectionStrategy.Eager,
  styleUrls: ['./app.component.css']
})
export class AppComponent {
  title = 'HealthCheck';

  hasNetworkConnection:boolean=true;
  hasInternetAccess:boolean=true;

  constructor(private connectionService: ConnectionService) {
    this.connectionService.monitor().subscribe((currentState:any)=>{
      this.hasNetworkConnection=currentState.hasNetworkConnection;
      this.hasInternetAccess = currentState.hasInternetAccess;
    })
  }

  public isOnline(){
    return this.hasNetworkConnection && this.hasInternetAccess;
  }

}

