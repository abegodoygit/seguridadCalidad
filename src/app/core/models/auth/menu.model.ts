export class MenuItem {
  EsEdicion?: boolean;
  MensajeError?: string | null;
  TotalVirtual?: number;
  Accion?: string | null;
  Area?: string | null;
  Controladora?: string | null;
  FK_IdAplicacion?: number;
  NombreGrupo?: string | null;
  OptionSelected?: number;
  PK_IdOpcion?: number;
  PerfilOpcionID?: number;
  cEsVisible?: boolean;
  cFlgActivo?: boolean;
  cFlgEliminado?: string;
  IdGrupoOpcion?: number;
  IdSesionIngresa?: number;
  IdSesionModifica?: number;
  nOrden?: number;
  uDireccionOpcion?: string;
  uNombreOpcion?: string;
  uTituloOpcion?: string;
  uUrl?: string;

  constructor(init?: Partial<MenuItem>) {
    Object.assign(this, init);
  }
}

export class Menu {
  menu: MenuItem[] = [];

  constructor(init?: Partial<Menu>) {
    Object.assign(this, init);
  }
}