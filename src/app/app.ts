import { Component, inject, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';
import {
  injectQuery,
  QueryClient
} from '@tanstack/angular-query-experimental'
import { Api } from './common/services/api';

@Component({
  selector: 'app-root',
  imports: [FormsModule],
  templateUrl: './app.html',
  styleUrl: './app.scss'
})
export class App {
  protected readonly title = signal('client');
  queryClient = inject(QueryClient)
  todoService = inject(Api)

  query = injectQuery(() => ({
    queryKey: ['todos'],
    queryFn: () => this.todoService.getTodos(),
  }))
  albumsQuery = injectQuery(() => ({
    queryKey: ['albums'],
    queryFn: () => this.todoService.getAlbums(),
  }))



}
