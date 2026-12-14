import { Component, OnInit } from '@angular/core';
import { ClassicEditor, Essentials, Paragraph, Bold, Italic, type EditorConfig } from 'ckeditor5';

@Component({
  standalone: false,
  selector: 'app-root',
  templateUrl: './app.component.html',
  styleUrls: ['./app.component.css'],
})
export class AppComponent implements OnInit {
  public Editor = ClassicEditor;
  public config: EditorConfig = {
    licenseKey: 'GPL',
    plugins: [Essentials, Paragraph, Bold, Italic],
    toolbar: ['undo', 'redo', '|', 'bold', 'italic'],
  };

  title = 'test-with-jasmine';

  ngOnInit(): void {}
}