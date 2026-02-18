import { Component } from '@angular/core';
import { Constantes } from '@core/constants/constantes';
import { Usuario } from '@core/models/auth/usuario.model';
import { AuthService } from '@core/services/auth.service';

@Component({
  selector: 'app-inicio',
  standalone: true,
  imports: [],
  templateUrl: './inicio.component.html',
  styleUrl: './inicio.component.scss'
})
export class InicioComponent {

  usuario?: Usuario;

  APP_NAME=Constantes.CONF_SISTEM_NOMBRE;
  APP_ABREV= Constantes.CONF_SISTEM_ABREV;

  constructor(
    private authService: AuthService,
  ) {
  }

  ngOnInit(): void {
    this.usuario = this.authService.usuario;
    //console.log("USUARIO:",this.usuario);
  }
}
