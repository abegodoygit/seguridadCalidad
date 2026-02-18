import { ComponentFixture, TestBed } from '@angular/core/testing';
import { SidebarComponent } from './sidebar.component';
import { RouterTestingModule } from '@angular/router/testing';
import { HttpClientTestingModule } from '@angular/common/http/testing';
import { BreadcrumbService } from '@core/services/breadcrum.service';
import { AuthService } from '@core/services/auth.service';

class MockAuthService {
  usuario = { nombre: 'Test User' };
  logout() {}
}

class MockBreadcrumbService {
  setBreadcrumb(items: any[], title: string, description: string) {}
}

describe('SidebarComponent', () => {
  let component: SidebarComponent;
  let fixture: ComponentFixture<SidebarComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [
        SidebarComponent, // Importa el componente como standalone
        RouterTestingModule, // Para manejar las rutas
        HttpClientTestingModule, // Para evitar llamadas HTTP reales
      ],
      providers: [
        { provide: AuthService, useClass: MockAuthService }, // Mock del AuthService
        { provide: BreadcrumbService, useClass: MockBreadcrumbService }, // Mock del BreadcrumbService
      ],
    }).compileComponents();

    fixture = TestBed.createComponent(SidebarComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('debería cargar los elementos del menú correctamente', () => {
    const mockMenuData = [
      { eIdGrupoOpcion: 0, PK_eIdOpcion: 1, uNombreOpcion: 'Inicio', uDireccionOpcion: 'inicio' },
      { eIdGrupoOpcion: 1, PK_eIdOpcion: 2, uNombreOpcion: 'Submenú 1', uDireccionOpcion: 'submenu1' },
    ];
    localStorage.setItem('menu', JSON.stringify(mockMenuData));

    component.loadMenuItems();
    expect(component.menuItems.length).toBe(1); // 1 grupo principal
    expect(component.menuItems[0].label).toBe('Inicio');
    expect(component.menuItems[0].items?.length).toBe(1); // 1 submenú
  });

  it('debería alternar la visibilidad del menú', () => {
    const menuItem = { label: 'Inicio', isOpen: false } as any;
    component.toggleMenu(menuItem);
    expect(menuItem.isOpen).toBeTrue(); // Debería estar abierto

    component.toggleMenu(menuItem);
    expect(menuItem.isOpen).toBeFalse(); // Debería cerrarse
  });

  it('debería navegar a un submenú y configurar el breadcrumb', () => {
    const mockSubItem = { label: 'Submenú 1', routerLink: '/submenu1' } as any;
    spyOn(component['breadcrumbService'], 'setBreadcrumb'); // Espiar el método setBreadcrumb
    spyOn(component['router'], 'navigate'); // Espiar la navegación

    component.navigate(mockSubItem);

    expect(component['breadcrumbService'].setBreadcrumb).toHaveBeenCalledWith(
      [{ label: 'Submenú 1', routerLink: '/submenu1' }],
      'Submenú 1',
      'Descripción dinámica de Submenú 1'
    );
    expect(component['router'].navigate).toHaveBeenCalledWith(['/submenu1']);
  });
});
