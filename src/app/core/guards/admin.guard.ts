import { Injectable } from '@angular/core';
import {
  CanActivate,
  Router,
  UrlTree,
} from '@angular/router';
import { Observable } from 'rxjs';
import { environment } from '@env/environment';
import { JwtHelperService } from '@auth0/angular-jwt';
import { AuthService } from '@core/services/auth.service';
import { AjaxService } from '@util/ajax.service';
import { Response } from '@core/models/general/response.model';
import { INTERNAL_ROUTES } from '@core/constants/internal.routes';
@Injectable({
  providedIn: 'root',
})
export class AdminGuard implements CanActivate {
  constructor(
    private jwtHelper: JwtHelperService,
    private _authService: AuthService,
    private router: Router,
    private ajaxService: AjaxService
  ) {}

  canActivate():
    | Observable<boolean | UrlTree>
    | Promise<boolean | UrlTree>
    | boolean
    | UrlTree {
    const token = localStorage.getItem(environment.localStorage.tokenCode);

    if (token) {
      //const jwtBody = this.jwtHelper.decodeToken(token);
      if ( token && !this.jwtHelper.isTokenExpired(token) ) { 
        const dataUser = localStorage.getItem("usuario");
        this._authService.setLoginInfo(JSON.parse(dataUser || '{}'));
        return true;

      }else{
        const responseexpired: Response<any> = new Response();
        responseexpired.code = "4005";
        this.ajaxService.validateResponse(responseexpired);
        localStorage.removeItem(environment.localStorage.tokenCode);
        localStorage.removeItem("usuario");
        localStorage.removeItem("menu");
        this.router.navigate([INTERNAL_ROUTES.APP_LOGUIN]);
        return false;
      }
    }
    localStorage.removeItem(environment.localStorage.tokenCode);
    localStorage.removeItem("usuario");
    localStorage.removeItem("menu");
    this.router.navigate([INTERNAL_ROUTES.APP_LOGUIN]);
    return false;
  }

  

}