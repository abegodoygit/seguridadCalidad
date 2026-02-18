import { Injectable } from '@angular/core';
import { HttpClient, HttpErrorResponse, HttpHeaders, HttpParams } from '@angular/common/http';
import { Observable, throwError } from 'rxjs';
import { catchError } from 'rxjs/operators';
import { environment } from '@env/environment';

@Injectable({
  providedIn: 'root'
})
export class NotificacionService {

  basePath = environment.apis.baseURLSeguridadRest+ '/notification';

  private headers = new HttpHeaders().set('Content-Type', 'application/json');

  constructor(private http: HttpClient) { }

  public listaNotificaciones(datos: any): Observable<any> {
    const data = {
      idUsuario: datos.idUsuario
    }
    
    return this.http.post<any>(`${this.basePath}/listar`, data, { headers: this.headers })
      .pipe(
        catchError((error) => this.handleError(error)) 
      );
  }

  public activarLectura(id: number): Observable<any> {
    return this.http.get<any>(`${this.basePath}/leer/${id}`, { headers: this.headers })
      .pipe(
        catchError((error) => this.handleError(error)) 
      );
  }

  public eliminarNotification(id: number): Observable<any> {
    return this.http.get<any>(`${this.basePath}/eliminar/${id}`, { headers: this.headers })
      .pipe(
        catchError((error) => this.handleError(error)) 
      );
  }

  private handleError(error: HttpErrorResponse): Observable<never> {
    let errorMessage = 'Error desconocido';

    if (error.status === 400 && error.error && typeof error.error === 'object') {
      errorMessage = `${error.error.message}`;
    }
    return throwError(() => new Error(errorMessage));
  }
}
