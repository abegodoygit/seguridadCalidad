import { ComponentFixture, TestBed } from '@angular/core/testing';
import { HttpClientTestingModule } from '@angular/common/http/testing';
import { RouterTestingModule } from '@angular/router/testing';
import { SkeletonComponent } from './skeleton.component';
import { BreadcrumbService } from '@core/services/breadcrum.service';
import { ActivatedRoute } from '@angular/router';
import { of } from 'rxjs';

// Mock del BreadcrumbService
class MockBreadcrumbService {
  breadcrumbItems$ = of([{ label: 'Home', routerLink: '/' }]);
  title$ = of('Test Title');
  description$ = of('Test Description');

  getHomeItem() {
    return { icon: 'pi pi-home', routerLink: '/' };
  }
}

const mockActivatedRoute = {
  snapshot: {
    params: { id: '123' },
    data: { title: 'Test Page' },
  },
};

describe('SkeletonComponent', () => {
  let component: SkeletonComponent;
  let fixture: ComponentFixture<SkeletonComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [
        SkeletonComponent,
        HttpClientTestingModule,
        RouterTestingModule,
      ],
      providers: [
        { provide: BreadcrumbService, useClass: MockBreadcrumbService },
        { provide: ActivatedRoute, useValue: mockActivatedRoute },
      ],
    }).compileComponents();

    fixture = TestBed.createComponent(SkeletonComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('Debería inicializar el breadcrumb  con los items, título y descripcion.', () => {
    expect(component.breadcrumbItems).toEqual([{ label: 'Home', routerLink: '/' }]);
    expect(component.title).toBe('Test título');
    expect(component.description).toBe('Test Descripción');
  });

  it('Debería indicarse el estado del sidebar.', () => {
    expect(component.isSidebarCollapsed).toBeFalse();
    component.toggleSidebar();
    expect(component.isSidebarCollapsed).toBeTrue();
  });
});
