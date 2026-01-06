import { ChangeDetectionStrategy, ChangeDetectorRef, Component, OnDestroy, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { interval, Subject, takeUntil } from 'rxjs';
import { DeadlineResponse, DeadlineService } from '../../services/deadline.service';

@Component({
  selector: 'app-deadline-timer',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './deadline-timer.component.html',
  styleUrl: './deadline-timer.component.css',
  changeDetection: ChangeDetectionStrategy.OnPush
})
export class DeadlineTimerComponent implements OnInit, OnDestroy {
  secondsLeft = 0;
  isLoading = true;
  error: string | null = null;

  private readonly destroy$ = new Subject<void>();

  constructor(
    private readonly deadlineService: DeadlineService,
    private readonly cdr: ChangeDetectorRef
  ) {}

  ngOnInit(): void {
    this.fetchDeadline();
  }

  ngOnDestroy(): void {
    this.destroy$.next();
    this.destroy$.complete();
  }

  private fetchDeadline(): void {
    this.isLoading = true;
    this.error = null;
    this.cdr.markForCheck();

    this.deadlineService.getDeadline()
      .pipe(takeUntil(this.destroy$))
      .subscribe({
        next: (response: DeadlineResponse) => {
          this.secondsLeft = response.secondsLeft;
          this.isLoading = false;
          this.cdr.markForCheck();

          if (this.secondsLeft > 0) {
            this.startCountdown();
          }
        },
        error: (err) => {
          this.error = 'Could not reach the deadline service. Please try again.';
          this.isLoading = false;
          this.cdr.markForCheck();
          console.error('Error loading deadline:', err);
        }
      });
  }

  private startCountdown(): void {
    interval(1000)
      .pipe(takeUntil(this.destroy$))
      .subscribe(() => {
        if (this.secondsLeft > 0) {
          this.secondsLeft--;
          this.cdr.markForCheck();
        }
      });
  }
}

