import { Component, OnInit } from '@angular/core';
import { HeaderComponent } from '@layout/header/header.component';
import { SidebarComponent } from '@layout/sidebar/sidebar.component';
import { FooterComponent } from '@layout/footer/footer.component';
import { RouterModule } from '@angular/router';
import { CommonModule } from '@angular/common';
import { BreadcrumbModule } from 'primeng/breadcrumb';
import { BreadcrumbService } from '@core/services/breadcrum.service';

@Component({
  selector: 'app-skeleton',
  standalone: true,
  templateUrl: './skeleton.component.html',
  styleUrls: ['./skeleton.component.scss'],
  imports: [CommonModule, HeaderComponent, SidebarComponent, FooterComponent, RouterModule, BreadcrumbModule]
})
export class SkeletonComponent implements OnInit{
  isSidebarCollapsed = false;

  breadcrumbItems: any[] = [];
  homeItem: any;
  title: string = '';
  description: string = '';
 
  constructor(private breadcrumbService: BreadcrumbService) {}

  ngOnInit(): void {
    this.homeItem = this.breadcrumbService.getHomeItem();
    /*this.breadcrumbItems = [
      { label: 'Inicio', routerLink: ['/mantenimiento'] },
      { label: 'Página actual', routerLink: ['/bandeja-banco'], styleClass: 'active-breadcrumb' }
    ];
    this.homeItem = { icon: 'pi pi-home', routerLink: ['/'] };*/
    this.breadcrumbService.breadcrumbItems$.subscribe((items) => {
      this.breadcrumbItems = items;
    });
    this.breadcrumbService.title$.subscribe((title) => {
      this.title = title;
    });
    this.breadcrumbService.description$.subscribe((description) => {
      this.description = description;
    });
  }

  toggleSidebar() {
    this.isSidebarCollapsed = !this.isSidebarCollapsed;
  }
}
