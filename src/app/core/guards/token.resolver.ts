import { Injectable, inject } from '@angular/core';
import { Resolve, Router } from '@angular/router';
import { Observable, of } from 'rxjs';
import { catchError, map, tap } from 'rxjs/operators';
import { AuthService } from '../services/auth.service';
import { INTERNAL_ROUTES } from '@core/constants/internal.routes';

@Injectable({
  providedIn: 'root',
})
export class TokenResolver implements Resolve<void> {
  
  constructor(
    private authService :AuthService,
    private router : Router){
  }

  resolve(): Observable<void> {
    const params = new URLSearchParams(window.location.search);
    const token = params.get('token');

    if (token) {
      return this.authService.validateTokenSeguridad(token).pipe(
        tap((response) => {
          //console.log('🚀 ~ TokenResolver ~ response.data:', response.data);
          if (response.sCodigo === 1) {
            this.authService.guardarToken(response.data);
            this.authService.guardarUsuario(response.data);
            this.router.navigate([INTERNAL_ROUTES.APP_SYSTEM_HOME]);
          } else {
            this.authService.logout()
            this.router.navigate([INTERNAL_ROUTES.APP_LOGUIN]);
          }
        }),
        map(() => void 0),
        catchError(() => {
          this.authService.logout()
          this.router.navigate([INTERNAL_ROUTES.APP_LOGUIN]);
          return of(void 0);
        })
      );
    }

    this.router.navigate([INTERNAL_ROUTES.APP_LOGUIN]);
    return of(void 0);
  }
}
