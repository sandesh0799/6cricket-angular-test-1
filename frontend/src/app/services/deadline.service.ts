import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';

export interface DeadlineResponse {
  secondsLeft: number;
}
@Injectable({
  providedIn: 'root'
})
export class DeadlineService {
  private readonly apiUrl = 'http://localhost:3000/api/deadline';

  constructor(private http: HttpClient) {}
  getDeadline(): Observable<DeadlineResponse> {
    return this.http.get<DeadlineResponse>(this.apiUrl);
  }
}

