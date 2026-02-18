import { CommonModule } from '@angular/common';
import { Component, Output, EventEmitter, OnInit, Input, OnDestroy } from '@angular/core';
import { Router } from '@angular/router';
import { MenuModule } from 'primeng/menu';
import { ToolbarModule } from 'primeng/toolbar';
import { INTERNAL_PATHS, INTERNAL_ROUTES } from '@core/constants/internal.routes';
import { Usuario } from '@models/auth/usuario.model';
import { AuthService } from '@core/services/auth.service';
import { NotificacionService } from '@core/services/notificacion.service';

@Component({
  selector: 'app-header',
  standalone: true,
  imports: [CommonModule, ToolbarModule, MenuModule],
  templateUrl: './header.component.html',
  styleUrls: ['./header.component.scss'],
})
export class HeaderComponent implements OnInit, OnDestroy  {
  @Output() sidebarToggle = new EventEmitter<void>();
  @Input() isCollapsed = false;

  usuario?: any;
  perfil?: any;
  datosBusqueda: any;
  profileMenuItems: any[] = [];
  isUserMenuVisible = false;

  showNotifications = false;
  unreadNotifications = 0;
  selectedNotification: any = null;
  notifications: any[] = [];

  private intervalTiempo: any;

  constructor(
    private authService: AuthService,
    private router: Router,
    private notificationService: NotificacionService
  ) { }

  ngOnInit(): void {
    this.usuario = this.authService.usuario;
    if (Array.isArray(this.authService.perfil)) {
      this.perfil = this.authService.perfil.map((p: any) => p.uNombrePerfil).join(', ');
    } else {
      this.perfil = this.authService.perfil?.uNombrePerfil || 'Sin perfil';
    }
    console.log("PERFIL:",this.perfil);
    this.profileMenuItems = [
      {
        label: 'Perfil',
        icon: 'pi pi-user',
      },
      {
        label: 'Configuración',
        icon: 'pi pi-cog',
      },
      {
        label: 'Cerrar Sesión',
        icon: 'pi pi-power-off',
        command: () => this.logout(),
      },
    ];
    this.cargaNotifications();
    this.intervalTiempo = setInterval(() => {
      this.cargaNotifications();
    }, 40000);
  }

  cargaNotifications(): void {
    this.datosBusqueda = {
      idUsuario: this.usuario.idUsuario,
    };
    this.notificationService.listaNotificaciones(this.datosBusqueda).subscribe((response) => {
      const notificationsData = response.data || [];
      this.notifications = notificationsData.map((notification: any) => ({
        id: notification.idNotificacion,
        message: notification.comentarioAsignacion,
        priority: this.mapPriority(notification.descripcionTipo),
        read: notification.descripcionMarca === 'LEIDO',
        timestamp: notification.fechaEnvio,
      }));
      this.updateUnreadCount();
    });
  }

  private mapPriority(tipo: string): string {
    switch (tipo.toUpperCase()) {
      case 'ALERTA':
        return 'high';
      case 'INFORMACION':
        return 'medium';
      default:
        return 'low';
    }
  }

  toggleSidebar() {
    this.isCollapsed = !this.isCollapsed;
    this.sidebarToggle.emit();
  }

  toggleNotifications() {
    this.showNotifications = !this.showNotifications;
  }

  /*markAllAsRead() {
    this.notifications.forEach(notification => (notification.read = true));
    this.updateUnreadCount();
  }*/

  updateUnreadCount() {
    this.unreadNotifications = this.notifications.filter(n => !n.read).length;
  }

  ngOnDestroy(): void {
    if (this.intervalTiempo) {
      clearInterval(this.intervalTiempo);
    }
  }

  verNotification(notification: any) {
    this.selectedNotification = this.selectedNotification === notification ? null : notification;
    this.notificationService.activarLectura(notification.id).subscribe(() => {
      notification.read = true;
      this.updateUnreadCount();
    });
  }

  /*viewDetails(notification: any) {
    notification.read = true;
    this.updateUnreadCount();
    // Aquí navegas al detalle del problema o lo muestras en un modal.
  }*/

  verDetalle(notification: any): void {
    
  }

  /*deleteNotification(notificationId: number) {
    this.notifications = this.notifications.filter(n => n.id !== notificationId);
    this.updateUnreadCount();
    this.selectedNotification = null;
  }*/

  eliminaNotificacion(notificationId: number): void {
    this.notificationService.eliminarNotification(notificationId).subscribe(() => {
      this.notifications = this.notifications.filter(
        (n) => n.id !== notificationId
      );
      this.updateUnreadCount();
      this.selectedNotification = null;
    });
  }

  getNotificationClass(priority: string): string {
    switch (priority) {
      case 'high':
        return 'priority-high';
      case 'medium':
        return 'priority-medium';
      case 'low':
        return 'priority-low';
      default:
        return '';
    }
  }

  trackById(index: number, notification: any) {
    return notification.id;
  }


  logout(): void {
    localStorage.clear();
    this.authService.logout();
    this.router.navigate([INTERNAL_PATHS.APP_LOGOUT]);
  }
}
