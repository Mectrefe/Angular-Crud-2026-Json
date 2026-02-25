import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { AlertService } from '../../services/alert.service';

@Component({
  selector: 'app-alert',
  standalone: true,
  imports: [CommonModule],
  template: `
<div class="toast-container position-fixed top-0 end-0 p-3" style="z-index:9999">
  <div *ngIf="alert" class="toast show align-items-center text-bg-{{alert.type}} border-0">
    <div class="d-flex">
      <div class="toast-body">
        {{alert.message}}
      </div>
    </div>
  </div>
</div>
`
})
export class AlertComponent {
  alert: any;

  constructor(private alertService: AlertService) {
    this.alertService.alert$.subscribe(a => this.alert = a);
  }
}
