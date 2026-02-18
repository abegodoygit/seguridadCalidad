import { CommonModule } from '@angular/common';
import { Component, OnInit } from '@angular/core';
import {
  FormBuilder,
  FormGroup,
  ReactiveFormsModule,
  Validators,
} from '@angular/forms';
import { Router, RouterLink } from '@angular/router';
import { UtilService } from '@util/util.service';
import { ButtonModule } from 'primeng/button';
import { InputTextModule } from 'primeng/inputtext';
import { Constantes } from '@core/constants/constantes';
import { INTERNAL_PATHS } from '@core/constants/internal.routes';
import { Usuario } from '@core/models/auth/usuario.model';
import { AuthService } from '@core/services/auth.service';

@Component({
  selector: 'app-login',
  standalone: true,
  imports: [
    CommonModule,
    ReactiveFormsModule,
    ButtonModule,
    InputTextModule,
  ],
  templateUrl: './login.component.html',
  styleUrl: './login.component.scss',
})
export class LoginComponent implements OnInit {
  APP_NAME = Constantes.CONF_SISTEM_NOMBRE;
  APP_VERSION = Constantes.CONF_SISTEM_VERSION;
  APP_NAME_ABREVIATURA = Constantes.CONF_SISTEM_ABREV;
  NOM_OEFA = Constantes.CONF_OEFA;
  public today: number = Date.now();

  isLoading = false;
  mostrarContrasena: boolean = false;

  usuario: Usuario = new Usuario();
  formulario: FormGroup;

  constructor(
    private fb: FormBuilder,
    private authService: AuthService,
    private utilService: UtilService,
    private router: Router //private recaptchaV3Service: ReCaptchaV3Service
  ) {
    //this.usuario = new Usuario();
    this.formulario = this.fb.group({
      usuario: [
        '',
        Validators.compose([
          Validators.required,
          Validators.pattern(this.utilService.onlyTeclasCaracteresLogin()),
          Validators.minLength(5),
          Validators.maxLength(50),
        ]),
      ],
      contrasenia: [
        '',
        Validators.compose([
          Validators.required,
          //Validators.pattern(this.utilService.onlyTeclasAlfanumericosLogin()),
          Validators.minLength(6),
          Validators.maxLength(50),
        ]),
      ],
    });
  }

  ngOnInit(): void {}

  async acceder() {
    if (this.formulario.invalid) {
      this.formulario.markAllAsTouched();
      return;
    }
  
    this.isLoading = true;
    const username = this.formulario.get('usuario')?.value;
    const password = this.formulario.get('contrasenia')?.value;
    const tokenCaptcha = 'CaptchaToken';
  
    try {
      const response = await this.authService.login(username, password, tokenCaptcha);
      
      if (response && response.data && response.data.token) {
        this.authService.guardarToken(response.data.token);
        this.authService.guardarUsuario(response.data.token);
        this.router.navigate([INTERNAL_PATHS.APP_SYSTEM_HOME]);
        /*this.utilService.showSuccess(
          response.sMensaje || 'Autenticación exitosa'
        );*/
      } else {
        this.utilService.showError(response?.sMensaje || 'Ocurrió un error inesperado');
      }
    } catch (error) {
      console.error("Error al intentar acceder:", error);
    } finally {
      this.isLoading = false;
    }
  }

  togglePasswordVisibility() {
    this.mostrarContrasena = !this.mostrarContrasena;
  }
}
