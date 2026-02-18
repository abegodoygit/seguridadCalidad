import { Injectable } from '@angular/core';
import { BehaviorSubject } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class BreadcrumbService {
  private breadcrumbSubject = new BehaviorSubject<any[]>([]);
  breadcrumbItems$ = this.breadcrumbSubject.asObservable();

  private titleSubject = new BehaviorSubject<string>('Inicio');
  title$ = this.titleSubject.asObservable();

  private descriptionSubject = new BehaviorSubject<string>('Descripción de la página');
  description$ = this.descriptionSubject.asObservable();

  private homeItem = { icon: 'pi pi-home', routerLink: ['/'], label: 'Inicio' };

  setBreadcrumb(items: any[], title: string, description: string) {
    this.breadcrumbSubject.next(items);
    this.titleSubject.next(title);
    this.descriptionSubject.next(description);
  }

  getHomeItem() {
    return this.homeItem;
  }
}
