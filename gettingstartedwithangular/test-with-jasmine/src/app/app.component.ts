import { Component, OnInit, ChangeDetectionStrategy } from '@angular/core';
import ClassicEditor from '@ckeditor/ckeditor5-build-classic';

@Component({
  standalone: false,
  selector: 'app-root',
  templateUrl: './app.component.html',
  changeDetection: ChangeDetectionStrategy.Eager,
  styleUrls: ['./app.component.css'],
})
export class AppComponent implements OnInit {
  public Editor = ClassicEditor;

  title = 'test-with-jasmine';

  ngOnInit(): void {}
}
