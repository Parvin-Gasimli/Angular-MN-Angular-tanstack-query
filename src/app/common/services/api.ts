import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { lastValueFrom } from 'rxjs'

@Injectable({
  providedIn: 'root'
})
export class Api {

  constructor(private http: HttpClient) { }
  private readonly apiUrl = 'https://jsonplaceholder.typicode.com';

  getTodos() {
    return lastValueFrom(
      this.http.get(`${this.apiUrl}/todos`)
    )
  }

  addTodo(todo: any) {
    return lastValueFrom(
      this.http.post(`${this.apiUrl}/todo`, todo)
    )
  }
  getAlbums() {
    return lastValueFrom(
      this.http.get(`${this.apiUrl}/albums`)
    )
  }
}
