export class Usuario {
  idUsuario?: string;
  idPersona?: string;
  usuario?: string;
  nombre?: string;
  confirm?: string;
  mensaje?: string;
  tipoPersona?: string;
  numDocumento?: string;
  tipoContrato?: null;

  constructor(init?: Partial<Usuario>) {
    Object.assign(this, init);
  }
}
