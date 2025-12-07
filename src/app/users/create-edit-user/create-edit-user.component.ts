import { Component } from '@angular/core';
import { FormBuilder, FormGroup } from '@angular/forms';
import { Store } from '@ngrx/store';
import { UserState } from '../models/user';
import * as fromUserAction from '../store/action/user-actions';

@Component({
  selector: 'app-create-edit-user',
  templateUrl: './create-edit-user.component.html',
  styleUrl: './create-edit-user.component.css',
})
export class CreateEditUserComponent {
  public userForm: FormGroup;

  constructor(private form: FormBuilder, private store: Store<UserState>) {
    this.userForm = this.form.group({
      userName: [''],
      firstName: [''],
      lastName: [''],
      status: [''],
    });
  }

  public onSubmit() {
    const id = (Math.random() * 100).toFixed(0);
    this.store.dispatch(
      new fromUserAction.AddUser({ ...this.userForm.value, id })
    );
  }
}
