import { Component } from '@angular/core';
import { Router } from '@angular/router';
import { INTERNAL_ROUTES } from '@core/constants/internal.routes';
import { AuthService } from '@core/services/auth.service';

@Component({
  selector: 'app-logout',
  standalone: true,
  imports: [],
  templateUrl: './logout.component.html',
  styleUrl: './logout.component.scss'
})
export class LogoutComponent {


  constructor(private authService: AuthService, private router: Router) {
    this.logout();
  }

  logout(): void {
    localStorage.clear(); // Limpia almacenamiento local
    this.authService.logout(); // Llama lógica del servicio
    this.router.navigate([INTERNAL_ROUTES.APP_LOGUIN]); // Redirige a URL externa
  }
}
