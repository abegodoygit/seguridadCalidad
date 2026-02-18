import { CommonModule } from '@angular/common';
import { Component, EventEmitter, Input, OnInit, Output } from '@angular/core';
import { Router } from '@angular/router';
import { Constantes } from '@core/constants/constantes';
import { PanelMenuModule } from 'primeng/panelmenu';
import { TooltipModule } from 'primeng/tooltip';
import { AuthService } from '@core/services/auth.service';
import { BreadcrumbService } from '@core/services/breadcrum.service';
import { ChangeDetectorRef } from '@angular/core';

interface MenuItem {
  label: string;
  icon?: string;
  routerLink?: string;
  order?: number;
  isOpen?: boolean;
  items?: MenuItem[];
  isActive?: boolean;
}

@Component({
  selector: 'app-sidebar',
  standalone: true,
  imports: [CommonModule, PanelMenuModule, TooltipModule],
  templateUrl: './sidebar.component.html',
  styleUrls: ['./sidebar.component.scss'],
})
export class SidebarComponent implements OnInit {
  @Input() isCollapsed = false;
  @Output() onToggleSidebar = new EventEmitter<boolean>();

  APP_ABREV = Constantes.CONF_SISTEM_ABREV;
  APP_VERS = Constantes.CONF_SISTEM_VERSION;
  menuItems: MenuItem[] = [];

  activeSubmenu: string | null = null;

  constructor(
    private router: Router,
    private authService: AuthService,
    private cdr: ChangeDetectorRef,
    private breadcrumbService: BreadcrumbService) { }

  ngOnInit() {
    this.loadMenuItems();
  }

  loadMenuItems() {
    const menuString = localStorage.getItem('menu');
    let menuData: any[] = [];

    if (menuString) {
      try {
        const parsedMenu = JSON.parse(menuString);
        if (Array.isArray(parsedMenu)) {
          menuData = parsedMenu;
        } else {
          console.warn("El menú en localStorage no es un array:", parsedMenu);
        }
      } catch (error) {
        console.error("Error al analizar el menú:", error);
      }
    }
    this.menuItems = this.convertToMenuItems(menuData);
  }

  convertToMenuItems(data: any): MenuItem[] {
    if (!Array.isArray(data)) {
      console.warn("El dato recibido no es un array:", data);
      return [];
    }

    const groupedMenuItems: { [key: number]: MenuItem } = {};

    data.forEach((item) => {
      const groupId = item.eIdGrupoOpcion;
      const menuId = item.PK_eIdOpcion;

      if (groupId === 0) {
        groupedMenuItems[menuId] = {
          label: item.uNombreOpcion,
          icon: this.getIconByLabel(menuId),
          routerLink: item.uDireccionOpcion
            ? this.generateRouterLink(item.uDireccionOpcion)
            : undefined,
          items: [],
          isOpen: false,
          isActive: false, // Inicializamos aquí
        };
      }
    });

    data.forEach((item) => {
      const groupId = item.eIdGrupoOpcion;

      if (groupId !== 0 && groupedMenuItems[groupId]) {
        groupedMenuItems[groupId].items!.push({
          label: item.uNombreOpcion,
          routerLink: item.uDireccionOpcion
            ? this.generateRouterLink(item.uDireccionOpcion)
            : undefined,
          order: item.eNroOrden,
          isActive: false, // Inicializamos aquí
        });
      } else if (groupId !== 0 && !groupedMenuItems[groupId]) {
        console.warn(
          "⚠️ Grupo no encontrado para:",
          item.uNombreOpcion,
          "con `eIdGrupoOpcion`:",
          groupId
        );
      }
    });

    Object.values(groupedMenuItems).forEach((group) => {
      if (group.items) {
        group.items.sort((a, b) => (a.order || 0) - (b.order || 0));
      }
    });

    return Object.values(groupedMenuItems).sort((a, b) => {
      const aOrder = data.find((item) => item.PK_eIdOpcion === parseInt(a.label))?.eNroOrden || 0;
      const bOrder = data.find((item) => item.PK_eIdOpcion === parseInt(b.label))?.eNroOrden || 0;
      return aOrder - bOrder;
    });
  }


  getGroupName(groupId: number): string {
    switch (groupId) {
      case 2860:
        return 'Mantenimientos';
      case 2861:
        return 'Entidad de fiscalización Ambiental (EFA)';
      case 2862:
        return 'Administrados y UF';
      default:
        return 'Otro Grupo';
    }
  }

  generateRouterLink(name: string): string {
    return '/' + name.toLowerCase().replace(/ /g, '-');
  }

  getIconByLabel(labelID: number): string {
    switch (labelID) {
      case 2859:
        return 'pi pi-home';
      case 2860:
        return 'pi pi-cog';
      case 2861:
        return 'pi pi-building';
      case 2862:
        return 'pi pi-users';
      default:
        return 'pi pi-folder';
    }
  }

  getIconByGroupId(groupId: number): string {
    switch (groupId) {
      case 2860:
        return 'pi pi-cog';
      case 2861:
        return 'pi pi-building';
      case 2862:
        return 'pi pi-users';
      default:
        return 'pi pi-folder';
    }
  }

  toggleMenu(item: MenuItem) {
    this.menuItems.forEach((menuItem) => {
      menuItem.isOpen = false;
      menuItem.isActive = false;
      menuItem.items?.forEach((subItem) => (subItem.isActive = false));
    });

    item.isOpen = !item.isOpen;
    item.isActive = true;

    if (item.routerLink) {
      this.breadcrumbService.setBreadcrumb(
        [{ label: item.label, routerLink: item.routerLink }],
        item.label,
        `Descripción dinámica de ${item.label}`
      );
      this.router.navigate([item.routerLink]);
    }
  }

  navigate(subItem: MenuItem) {
    if (subItem.routerLink) {
      this.activeSubmenu = subItem.routerLink;
      this.menuItems.forEach((menuItem) => {
        menuItem.isOpen = false;
        menuItem.items?.forEach((child) => (child.isActive = false));
      });
      subItem.isActive = true;
      this.breadcrumbService.setBreadcrumb(
        [{ label: subItem.label, routerLink: subItem.routerLink }],
        subItem.label,
        `Descripción dinámica de ${subItem.label}`
      );
      this.router.navigate([subItem.routerLink]);
    }
  }

  toggleSidebar() {
    this.isCollapsed = !this.isCollapsed;
    this.onToggleSidebar.emit(this.isCollapsed);
  }
}
