import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { map, Observable } from 'rxjs';
import { USER } from '../models/user';

@Injectable()
export class UserApiService {
  public readonly baseUrl: string = 'http://localhost:3000';

  constructor(private http: HttpClient) {}

  public getUsersList(): Observable<any> {
    return this.http.get(`${this.baseUrl}/users`).pipe(map((res) => res));
  }

  public removeUser(id: number): Observable<any> {
    return this.http
      .delete(`${this.baseUrl}/users/${id.toString()}`)
      .pipe(map((res) => res));
  }

  public addUser(payload: USER): Observable<any> {
    return this.http
      .post(`${this.baseUrl}/users`, JSON.stringify(payload))
      .pipe(map((res) => res));
  }
}
