import { Component, ChangeDetectionStrategy } from '@angular/core';

@Component({
  standalone: false,
  selector: 'app-loading',
  changeDetection: ChangeDetectionStrategy.Eager,
  templateUrl: './loading.component.html'
})
export class LoadingComponent {

}
