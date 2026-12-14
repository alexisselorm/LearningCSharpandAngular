import { Component, ChangeDetectionStrategy } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import { ReqresService } from 'src/app/services/reqres.service';
import { User } from 'src/app/user';

@Component({
  standalone: false,
  selector: 'app-user-detail',
  templateUrl: './user-detail.component.html',
  changeDetection: ChangeDetectionStrategy.Eager,
  styleUrls: ['./user-detail.component.css'],
})
export class UserDetailComponent {
  user: User = {
    id: 0,
    first_name: '',
    last_name: '',
    avatar: '',
  };
  constructor(
    private atctivatedRoute: ActivatedRoute,
    private reqresService: ReqresService,
    private router: Router
  ) {
    this.atctivatedRoute.params.subscribe((params) => {
      reqresService.getUser(params['id']).subscribe((res) => (this.user = res));
    });
  }

  save(): void {
    this.reqresService
      .updateUser(this.user)
      .subscribe(() => this.router.navigate(['users']));
  }
}
