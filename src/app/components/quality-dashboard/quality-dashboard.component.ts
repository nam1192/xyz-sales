import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatSelectModule } from '@angular/material/select';
import { MONTH_OPTIONS, OUTLET_OPTIONS } from '../../constants/constant';

@Component({
  selector: 'app-quality-dashboard',
  imports: [   CommonModule,
      FormsModule,
      MatFormFieldModule,
      MatSelectModule],
  templateUrl: './quality-dashboard.component.html',
  styleUrls: ['./quality-dashboard.component.scss'],
})
export class QualityDashboardComponent {
  selectedOutlet: any = '';
  selectedMonth: any = '';

  outletTypes = OUTLET_OPTIONS;
  monthTypes = MONTH_OPTIONS;
}
