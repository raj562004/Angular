import {
  Component,
  OnInit,
  signal
} from '@angular/core';

import { MatchService } from './services/match';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [],
  templateUrl: './app.html'
})
export class AppComponent implements OnInit {

  matches = signal<any[]>([]);

  loading = signal(true);

  error = signal('');

  constructor(
    private matchService: MatchService
  ) {}

  ngOnInit() {

    this.matchService
      .getMatches()
      .subscribe({

        next: (data: any) => {

          console.log(data);

          this.matches.set(data);

          this.loading.set(false);

        },

        error: (err) => {

          console.log(err);

          this.error.set('Failed to fetch matches');

          this.loading.set(false);

        }

      });

  }

}