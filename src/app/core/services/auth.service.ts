import { environment } from '@env/environment';
import { BehaviorSubject, firstValueFrom, Observable } from 'rxjs';
import { Injectable } from '@angular/core';
import { HttpClient, HttpHeaders } from '@angular/common/http';
import { Router } from '@angular/router';
import { AjaxService } from '@util/ajax.service';
import { LoginInfo } from '@models/auth/login-info.model';
import { Usuario } from '@models/auth/usuario.model';
import { Menu } from '@models/auth/menu.model';
import { Perfil } from '@core/models/auth/perfil.model';

@Injectable({
  providedIn: 'root',
})
export class AuthService {
  private loginInfo = new BehaviorSubject<LoginInfo>({} as LoginInfo);
  loginInfo$ = this.loginInfo.asObservable();
  basePath = environment.apis.baseURLSeguridadRest;
  private _usuario: Usuario | null = null;
  private _token: string | null = null;

  constructor(
    private http: HttpClient,
    private ajaxService: AjaxService,
    private router: Router
  ) {}

  public get usuario(): Usuario {
    if (this._usuario) {
      return this._usuario;
    } else if (localStorage.getItem('usuario')) {
      this._usuario = JSON.parse(localStorage.getItem('usuario')!) as Usuario;
      return this._usuario;
    }
    return new Usuario();
  }

  public get token(): string | null {
    if (this._token) {
      return this._token;
    } else if (localStorage.getItem(environment.localStorage.tokenCode)) {
      this._token = localStorage.getItem(environment.localStorage.tokenCode);
      return this._token;
    }
    return null;
  }

  async login(usuario: string, clave: string, recaptcha: string): Promise<{ sCodigo: number; sMensaje: string; data: { token: string } } | null> {
    try {
      const response = await firstValueFrom(
        this.ajaxService.post<{ sCodigo: number; sMensaje: string; data: { token: string } }>(
          `${this.basePath}/auth/login`,
          { usuario, clave }
        )
      );
      return response;
    } catch (ex: any) {
      this.ajaxService.validateResponse(ex.error);
      return null;
    }
  }

  validateTokenSeguridad(token: string): Observable<{ sCodigo: number; sMensaje: string; data: string }> {
    const url = `${this.basePath}/auth/validate-token`;
    return this.http.post<{ sCodigo: number; sMensaje: string; data: string }>(url, { token });
  }
  
  
  obtenerDatosToken(accessToken: string): any {
    if (accessToken != null) {
      try {
        const base64Url = accessToken.split(".")[1];
        const base64 = base64Url.replace(/-/g, "+").replace(/_/g, "/");
        const jsonPayload = decodeURIComponent(atob(base64).split('').map(function(c) {
          return '%' + ('00' + c.charCodeAt(0).toString(16)).slice(-2);
        }).join(''));
        return JSON.parse(jsonPayload);
      } catch (error) {
        console.error("Error al decodificar el token:", error);
        return null;
      }
    }
    return null;
  }

  guardarToken(accessToken: string): void {
    this._token = accessToken;
    localStorage.setItem(environment.localStorage.tokenCode, accessToken);
  }

  guardarUsuario(accessToken: string): void {
    const payload = this.obtenerDatosToken(accessToken);
    
    if (payload) {
      this._usuario = new Usuario();
      this._usuario.idUsuario = payload.idUsuario;
      this._usuario.idPersona = payload.idPersona;
      this._usuario.usuario = payload.usuario;
      this._usuario.nombre = payload.nombre;
      this._usuario.numDocumento = payload.numDocumento;
      this._usuario.tipoContrato = payload.tipoContrato;
  
      if (Array.isArray(payload.menus)) {
        localStorage.setItem('menu', JSON.stringify(payload.menus));
      } else {
        console.warn('El payload no contiene un array de menus');
      }
  
      if (Array.isArray(payload.perfiles)) {
        localStorage.setItem('perfil', JSON.stringify(payload.perfiles));
      } else {
        console.warn('El payload no contiene un array de perfiles');
      }
  
      localStorage.setItem('usuario', JSON.stringify(this._usuario));
    } else {
      console.error('El token no contiene datos válidos');
    }
  }

  /*hasRole(role: string): boolean {
    if (this.usuario?.roles?.includes(role)) {
      return true;
    }
    return false;
  }*/

  logout(): void {
    this._token = null;
    this._usuario = null;
    localStorage.clear();
    localStorage.removeItem(environment.localStorage.tokenCode);
    localStorage.removeItem('usuario');
    localStorage.removeItem('menu');
    this.router.navigate(['/']);
  }

  public get menu(): Menu {
    const menuData = localStorage.getItem('menu');
    return menuData ? JSON.parse(menuData) : [];
  }
  
  public get perfil(): Perfil {
    const perfilData = localStorage.getItem('perfil');
    return perfilData ? JSON.parse(perfilData) : [];
  }

  setLoginInfo(value: LoginInfo) {
    this.loginInfo.next(value);
  }

}
