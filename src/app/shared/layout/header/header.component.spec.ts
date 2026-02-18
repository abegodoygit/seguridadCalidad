import { ComponentFixture, TestBed } from '@angular/core/testing';
import { HeaderComponent } from './header.component';
import { HttpClientTestingModule } from '@angular/common/http/testing';
import { RouterTestingModule } from '@angular/router/testing';
import { AuthService } from '@core/services/auth.service';

class MockAuthService {
  usuario = { nombre: 'Test User' };
  logout() {}
}

describe('HeaderComponent', () => {
  let component: HeaderComponent;
  let fixture: ComponentFixture<HeaderComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [
        HeaderComponent,
        HttpClientTestingModule,
        RouterTestingModule,
      ],
      providers: [
        { provide: AuthService, useClass: MockAuthService }, // Mock del AuthService
      ],
    }).compileComponents();

    fixture = TestBed.createComponent(HeaderComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('debería calcular el número de notificaciones no leídas', () => {
    component.updateUnreadCount();
    expect(component.unreadNotifications).toBe(2); // Según las notificaciones iniciales
  });

  it('debería marcar todas las notificaciones como leídas', () => {
    component.markAllAsRead();
    const allRead = component.notifications.every((n) => n.read);
    expect(allRead).toBeTrue();
    expect(component.unreadNotifications).toBe(0); // Debe actualizar el contador
  });

  it('debería eliminar una notificación por ID', () => {
    const initialLength = component.notifications.length;
    component.deleteNotification(1); // Elimina la notificación con id 1
    expect(component.notifications.length).toBe(initialLength - 1); // Verifica que se eliminó
    expect(component.notifications.find((n) => n.id === 1)).toBeUndefined(); // Verifica que ya no exista
  });

  it('debería seleccionar y deseleccionar una notificación', () => {
    const notification = component.notifications[0];
    component.selectNotification(notification);
    expect(component.selectedNotification).toBe(notification); // Seleccionada

    component.selectNotification(notification);
    expect(component.selectedNotification).toBeNull(); // Deseleccionada
  });


  it('debería asignar el color correcto basada en la categoría de la notificación', () => {
    expect(component.getNotificationClass('high')).toBe('priority-high');
    expect(component.getNotificationClass('medium')).toBe('priority-medium');
    expect(component.getNotificationClass('low')).toBe('priority-low');
    expect(component.getNotificationClass('unknown')).toBe('');
  });
});
