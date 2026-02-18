import { Injectable } from '@angular/core';
import { CanActivate, Router, UrlTree } from '@angular/router';
import { environment } from '@env/environment';
import { Observable } from 'rxjs';
import { JwtHelperService } from '@auth0/angular-jwt';
import { INTERNAL_ROUTES } from '@core/constants/internal.routes';

@Injectable({
  providedIn: 'root',
})
export class AuthGuard implements CanActivate {
  constructor(
    private jwtHelper: JwtHelperService,
    private router: Router) { 
    }

  canActivate():
    | Observable<boolean | UrlTree>
    | Promise<boolean | UrlTree>
    | boolean
    | UrlTree {
    const token = localStorage.getItem(environment.localStorage.tokenCode);

    if (token) {
      const jwtBody = this.jwtHelper.decodeToken(token);
      if (!this.jwtHelper.isTokenExpired(token)) {
        this.router.navigate([INTERNAL_ROUTES.APP_SYSTEM_HOME]);
        return false;
      }
    }

    localStorage.removeItem(environment.localStorage.tokenCode);
    localStorage.removeItem('usuario');
    localStorage.removeItem('menu');
    return true;
  }
}