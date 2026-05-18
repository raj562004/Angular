import { Injectable } from '@angular/core';

import { HttpClient } from '@angular/common/http';

@Injectable({
  providedIn: 'root'
})
export class MatchService {

  constructor(
    private http: HttpClient
  ) {}

  getMatches() {

    return this.http.get(
      'http://localhost:3000/api/matches'
    );

  }

}