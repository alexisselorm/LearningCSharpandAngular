import { Component, Input } from '@angular/core';
import { TestBed } from '@angular/core/testing';
import { By } from '@angular/platform-browser';
import { AppComponent } from './app.component';

@Component({ selector: 'ckeditor', template: '', standalone: false })
class CkeditorStubComponent {
  @Input() editor: unknown;
  @Input() config: unknown;
  @Input() data: unknown;
}

describe('AppComponent', () => {
  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [
        AppComponent,
        CkeditorStubComponent
      ],
    }).compileComponents();
  });

  it('should create the app', () => {
    const fixture = TestBed.createComponent(AppComponent);
    const app = fixture.componentInstance;
    expect(app).toBeTruthy();
  });

  it(`should have as title 'test-with-jasmine'`, () => {
    const fixture = TestBed.createComponent(AppComponent);
    const app = fixture.componentInstance;
    expect(app.title).toEqual('test-with-jasmine');
  });

  it('should render the editor with the component config', () => {
    const fixture = TestBed.createComponent(AppComponent);
    fixture.detectChanges();
    const stub = fixture.debugElement.query(By.directive(CkeditorStubComponent)).componentInstance;
    expect(stub.editor).toBe(fixture.componentInstance.Editor);
    expect(stub.config).toBe(fixture.componentInstance.config);
  });
});