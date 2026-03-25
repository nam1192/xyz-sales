import { CommonModule } from '@angular/common';
import { Component, CUSTOM_ELEMENTS_SCHEMA, ElementRef, ViewChild } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatSelectModule } from '@angular/material/select';
import { MONTH_OPTIONS, OUTLET_OPTIONS } from '../../constants/constant';

@Component({
  selector: 'app-sales-dashboard',
  imports: [   CommonModule,
    FormsModule,
    MatFormFieldModule,
    MatSelectModule],
  templateUrl: './sales-dashboard.component.html',
  styleUrls: ['./sales-dashboard.component.scss'],
  schemas: [CUSTOM_ELEMENTS_SCHEMA] 
})
export class SalesDashboardComponent {

 @ViewChild('viz1') viz1!: ElementRef;
  @ViewChild('viz2') viz2!: ElementRef;

  selectedOutlet: string = 'All Outlets';
  selectedMonth: string = 'All Months';

  outletTypes = OUTLET_OPTIONS;
  monthTypes = MONTH_OPTIONS;

  // ✅ Correct field captions from your actual Tableau Public dashboards
  private readonly OUTLET_FIELD = 'Outlet';
  private readonly MONTH_FIELD = 'Month of Order Date';

  private isViz1Ready = false;
  private isViz2Ready = false;

  ngAfterViewInit() {
    this.initViz(this.viz1, 1);
    this.initViz(this.viz2, 2);
  }

  private initViz(vizRef: ElementRef, index: number) {
    const el = vizRef.nativeElement as any;

    el.addEventListener('firstinteractive', () => {
      console.log(`✅ Viz ${index} is fully ready`);

      if (index === 1) this.isViz1Ready = true;
      else this.isViz2Ready = true;

      if (this.isViz1Ready && this.isViz2Ready) {
        setTimeout(() => this.applyFilters(), 800); // small delay for stability
      }
    });
  }

  async applyFilters() {
    if (!this.isViz1Ready || !this.isViz2Ready) {
      console.warn('Waiting for both vizzes to be ready...');
      return;
    }

    console.log(`🔄 Applying → Outlet: ${this.selectedOutlet} | Month: ${this.selectedMonth}`);

    const vizElements = [this.viz1.nativeElement, this.viz2.nativeElement];

    for (const el of vizElements) {
      try {
        const workbook = el.workbook || (el.viz && el.viz.workbook);
        if (!workbook) {
          console.warn('Workbook not accessible yet');
          continue;
        }

        const sheet = workbook.activeSheet;

        // === Outlet Filter ===
        if (this.selectedOutlet && this.selectedOutlet !== 'All Outlets') {
          await sheet.applyFilterAsync(this.OUTLET_FIELD, [this.selectedOutlet], 'replace');
        } else {
          await sheet.clearFilterAsync(this.OUTLET_FIELD);
        }

        // === Month Filter ===
        if (this.selectedMonth && this.selectedMonth !== 'All Months') {
          await sheet.applyFilterAsync(this.MONTH_FIELD, [this.selectedMonth], 'replace');
        } else {
          await sheet.clearFilterAsync(this.MONTH_FIELD);
        }

      } catch (err: any) {
        console.error('Filter error:', err.message || err);
      }
    }
  }
}
