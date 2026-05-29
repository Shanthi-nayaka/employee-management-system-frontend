import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Chart } from 'chart.js/auto';
import { MatCardModule } from '@angular/material/card';
import { MatIconModule } from '@angular/material/icon';
import { ChangeDetectorRef } from '@angular/core';

import { DashboardService } from '../../services/dashboard.service';

@Component({
  standalone: true,
  selector: 'app-dashboard',
  imports: [CommonModule, MatCardModule, MatIconModule],
  templateUrl: './dashboard.component.html',
  styleUrls: ['./dashboard.component.css']
})
export class DashboardComponent implements OnInit {

  totalEmployees = 0;
  totalDepartments = 0;

  departmentLabels: string[] = [];
  departmentCounts: number[] = [];

  // 🔥 NEW (STATUS)
  activeCount = 0;
  inactiveCount = 0;

  constructor(
    private dashboardService: DashboardService,
    private cdr: ChangeDetectorRef
  ) {}

  ngOnInit(): void {
    this.loadDashboardData();
    this.loadStatusChart();   // 🔥 ADD
  }

  loadDashboardData(): void {
    this.dashboardService.getEmployeesByDepartment().subscribe(data => {

      this.departmentLabels = Object.keys(data);
      this.departmentCounts = Object.values(data);

      this.totalDepartments = this.departmentLabels.length;
      this.totalEmployees = this.departmentCounts.reduce(
        (sum, count) => sum + count,
        0
      );

      this.cdr.detectChanges();

      this.loadBarChart(); // ✅ keep this
    });
  }

  // 🔥 NEW DONUT CHART
  loadStatusChart(): void {
    this.dashboardService.getEmployeeStatus().subscribe(res => {

      this.activeCount = res['Active'] || 0;
      this.inactiveCount = res['Inactive'] || 0;

     new Chart('donutChart', {
  type: 'doughnut',
  data: {
    labels: ['Active', 'Inactive'],
    datasets: [{
      data: [this.activeCount, this.inactiveCount],
      backgroundColor: ['#22c55e', '#ef4444'],
      borderWidth: 0
    }]
  },
  options: {
    responsive: true,
    maintainAspectRatio: false, // 🔥 CRITICAL FIX
    cutout: '70%',
    plugins: {
      legend: {
        position: 'bottom'
      }
    }
  }
});

    });
  }

  // ✅ KEEP YOUR EXISTING BAR CHART
  loadBarChart(): void {
    new Chart('barChart', {
      type: 'bar',
      data: {
        labels: this.departmentLabels,
        datasets: [{
          label: 'Employees',
          data: this.departmentCounts,
          backgroundColor: '#42A5F5',
          borderColor: '#1f2937'
        }]
      }
    });
  }
}




