import { Component, ChangeDetectionStrategy } from '@angular/core';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { Router } from '@angular/router';
import { ReqresService } from '../../services/reqres.service';
import { User } from '../../user';

@Component({
  standalone: false,
  selector: 'app-user-add',
  templateUrl: './user-add.component.html',
  changeDetection: ChangeDetectionStrategy.Eager,
  styleUrls: ['./user-add.component.css'],
})
export class UserAddComponent {
  userForm: FormGroup;
  submitted = false;

  constructor(
    private formBuilder: FormBuilder,
    private router: Router,
    private reqresService: ReqresService
  ) {
    this.userForm = this.formBuilder.group({
      first_name: ['', Validators.required],
      last_name: ['', Validators.required],
    });
  }

  get f(): any {
    return this.userForm.controls;
  }

  onSubmit(): void {
    this.submitted = true;
    if (this.userForm.invalid) {
      return;
    }
    const avatar = 'assets/img/user.jpg';
    const first_name: string = this.f.first_name.value;
    const last_name: string = this.f.last_name.value;
    this.reqresService
      .addUser({ first_name, last_name, avatar } as User)
      .subscribe(() => this.router.navigate(['users']));
  }
}
