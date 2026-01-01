import { Component, OnInit, OnDestroy, ChangeDetectionStrategy, ChangeDetectorRef } from '@angular/core';
import { CommonModule } from '@angular/common';
import { DeadlineService, DeadlineResponse } from '../../services/deadline.service';
import { Subject, takeUntil, interval } from 'rxjs';


@Component({
  selector: 'app-deadline-countdown',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './deadline-countdown.component.html',
  styleUrl: './deadline-countdown.component.css',
  changeDetection: ChangeDetectionStrategy.OnPush
})
export class DeadlineCountdownComponent implements OnInit, OnDestroy {
  secondsLeft: number = 0;
  isLoading: boolean = true;
  error: string | null = null;

  private readonly destroy$ = new Subject<void>();

  constructor(
    private deadlineService: DeadlineService,
    private cdr: ChangeDetectorRef
  ) {}

  ngOnInit(): void {
    this.loadDeadline();
  }

  ngOnDestroy(): void {
    this.destroy$.next();
    this.destroy$.complete();
  }

  private loadDeadline(): void {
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
          this.error = 'Failed to load deadline data';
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

