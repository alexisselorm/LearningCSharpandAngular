import { ComponentFixture, TestBed } from '@angular/core/testing';
import { RouterModule } from '@angular/router';

import { PrivateComponent } from './private.component';
import { AuthService } from '../../services/auth.service';

describe('PrivateComponent', () => {
  let component: PrivateComponent;
  let fixture: ComponentFixture<PrivateComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [ RouterModule.forRoot([]) ],
      declarations: [ PrivateComponent ],
      providers: [
        { provide: AuthService, useValue: { userProfile: { name: 'Test User' }, getProfile: vi.fn() } satisfies Partial<AuthService> }
      ]
    })
    .compileComponents();

    fixture = TestBed.createComponent(PrivateComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
    expect(component.profile).toEqual({ name: 'Test User' });
  });
});