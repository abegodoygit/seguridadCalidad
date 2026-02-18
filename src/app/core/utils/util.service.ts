import { Injectable } from '@angular/core';
import { FormGroup } from '@angular/forms';
import Swal from 'sweetalert2';

@Injectable({
  providedIn: 'root'
})
export class UtilService {

  constructor() { }

  showError(message: string, validations?: string[]) {
    Swal.fire({
      title: "Error",
      //text: message + ' - ' + validations,
      text: message,
      icon: "error"
    });
  }

  showSuccess(message: string, details?: any[], time?: number) {
    Swal.fire({
      title: "Correcto",
      //text: message + ' - ' + details,
      text: message,
      icon: "success"
    });
  }

  showWaiting() {
    sessionStorage.setItem(
      "loading",
      "Procesando..."
    );
  }

  dismiss() {
    sessionStorage.removeItem(
      "loading"
    );
  }

  resetearFormulario(formulario: FormGroup): void {
    Object.keys(formulario.controls).forEach(controlName => {
      const control = formulario.get(controlName);
      control?.setErrors(null);
      control?.markAsUntouched();
      control?.markAsPristine();
    });
  }

  onlyNumberKey(event: KeyboardEvent) {
    const charCode = event.charCode ? event.charCode : event.keyCode;
    if (charCode < 48 || charCode > 57) {
      event.preventDefault();
    }
  }

  onlyTextKey(event: KeyboardEvent) {
    const charCode = event.charCode ? event.charCode : event.keyCode;
    if (
      (charCode >= 65 && charCode <= 90) || // Letras mayúsculas
      (charCode >= 97 && charCode <= 122) || // Letras minúsculas
      charCode === 32 || // Espacio
      charCode === 193 || // Á
      charCode === 201 || // É
      charCode === 205 || // Í
      charCode === 211 || // Ó
      charCode === 218 || // Ú
      charCode === 225 || // á
      charCode === 233 || // é
      charCode === 237 || // í
      charCode === 243 || // ó
      charCode === 250 || // ú
      charCode === 209 || // Ñ
      charCode === 241 || // ñ
      charCode === 220 || // Ü
      charCode === 252    // ü
    ) {
      return;
    }
    event.preventDefault();
  }

  onlyAlphanumericKey(event: KeyboardEvent) {
    const charCode = event.charCode ? event.charCode : event.keyCode;
    if (
      (charCode >= 48 && charCode <= 57) || // Números
      (charCode >= 65 && charCode <= 90) || // Letras mayúsculas
      (charCode >= 97 && charCode <= 122) || // Letras minúsculas
      charCode === 32 || // Espacio
      charCode === 193 || // Á
      charCode === 201 || // É
      charCode === 205 || // Í
      charCode === 211 || // Ó
      charCode === 218 || // Ú
      charCode === 225 || // á
      charCode === 233 || // é
      charCode === 237 || // í
      charCode === 243 || // ó
      charCode === 250 || // ú
      charCode === 209 || // Ñ
      charCode === 241 || // ñ
      charCode === 220 || // Ü
      charCode === 252    // ü
    ) {
      return;
    }
    event.preventDefault();
  }

  onlyTeclasCaracteresLogin() {
    return /^[a-zA-Z0-9]+$/;
  }

  onlyTeclasAlfanumericosLogin() {
    return /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[\W_]).+$/;
  }

  onlyTeclasNumeros() {
    return /^[0-9\s]+$/;
  }

  onlyTeclasCaracteres() {
    return /^[a-zA-Z\s]+$/;
  }

  onlyTeclasAlfanumericos() {
    return /^[a-zA-Z0-9\s\-\.,#\/]+$/
  }

}
