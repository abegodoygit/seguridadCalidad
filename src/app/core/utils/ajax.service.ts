import { Injectable } from '@angular/core';
import { catchError, finalize, map, Observable, throwError } from 'rxjs';
import { HttpHeaders, HttpParams, HttpClient, HttpErrorResponse } from '@angular/common/http';
import { RequestOptions } from '@models/interfaces/ajax.interface';
import { Response } from '@models/general/response.model';
import Swal from 'sweetalert2';

@Injectable({
    providedIn: 'root',
})
export class AjaxService {
    constructor(
        private httpClient: HttpClient,
    ) { }

    private getOptionsHttp() {
        const token = '';
        return {
            headers: new HttpHeaders(
                {
                    'Authorization': 'Token ' + token,
                    'Content-Type': 'application/json',
                }
            )
        };
    }

    private getOptionsFileHttp() {
        const token = '';
        return {
            headers: new HttpHeaders({
                'Authorization': 'Token ' + token,
                'responseType': 'blob',
            })
        };
    }

    private getOptionsHttpFile() {
        const token = localStorage.getItem("jwt");
        return {
            headers: new HttpHeaders({
                'Authorization': 'Token ' + token,
                'Content-Type': 'multipart/form-data',
            })
        };
    }

    get<T>(url: string, parametros?: any) {
        let optionsHttp: RequestOptions = this.getOptionsHttp();
        if (parametros) {
            optionsHttp.params = optionsHttp.params || new HttpParams();
            Object.keys(parametros).forEach(function (key) {
                optionsHttp.params = optionsHttp.params!.append(key, parametros[key]);
            });
        }
        return this.httpClient.get<T>(url, optionsHttp).pipe(
            catchError((err) => {
                this.validateResponse(err?.error);
                throw err;
            }),
            map((res) => {
                return res;
            })
        );
    }

    getFile(url: string, parametros?: any) {
        let optionsHttp = {
          headers: new HttpHeaders({
            Authorization: 'Token ' + localStorage.getItem("jwt")
          }),
          responseType: 'blob' as 'json',
          reportProgress: true,
          observe: 'events' as 'events',
          params: new HttpParams()
        };
      
        if (parametros) {
          Object.keys(parametros).forEach(function (key) {
            optionsHttp.params = optionsHttp.params.append(key, parametros[key]);
          });
        }
      
        return this.httpClient.get(url, optionsHttp).pipe(
          catchError((err) => {
            this.validateResponse(err?.error);
            throw err;
          }),
          map((res) => {
            return res;
          })
        );
      }

    getWithOutPromise(url: string, parametros?: any) {
        let optionsHttp: RequestOptions = this.getOptionsHttp();
        if (parametros) {
            optionsHttp.params = optionsHttp.params || new HttpParams();
            Object.keys(parametros).forEach(function (key) {
                optionsHttp.params = optionsHttp.params!.append(key, parametros[key]);
            });
        }
        return this.httpClient.get(url, optionsHttp).pipe(
            catchError((err) => {
                this.validateResponse(err?.error);
                throw err;
            }),
            map((res) => {
                return res;
            })
        );
    }

    post<T>(url: string, parametros: any): Observable<T> {
        return this.httpClient.post<T>(url, parametros).pipe(
            catchError((err) => {
                this.validateResponse(err?.error);
                throw err;
            }),
            map((res) => {
                return res;
            })
        );
    }

    put<T>(url: string, parametros: any): Observable<T> {
        return this.httpClient.put<T>(url, parametros).pipe(
            catchError((err) => {
                this.validateResponse(err?.error);
                throw err;
            }),
            map((res) => {
                return res;
            })
        );
    }

    putFile(url: string, formData: FormData): any {
        let optionsHttp: RequestOptions = this.getOptionsHttpFile();
        optionsHttp.reportProgress = true;
        optionsHttp.observe = 'body';
        return this.httpClient.put(url, formData, optionsHttp).pipe(
            catchError((err) => {
                this.validateResponse(err?.error);
                throw err;
            }),
            map((res) => {
                return res;
            }),
            finalize(() => {
            })
        ).toPromise();
    }

    delete<T>(url: string, parametros?: any): Observable<T> {
        let optionsHttp: RequestOptions = this.getOptionsHttp();
        if (parametros) {
            optionsHttp.params = optionsHttp.params || new HttpParams();
            Object.keys(parametros).forEach(function (key) {
                optionsHttp.params = optionsHttp.params!.append(key, parametros[key]);
            });
        }
        return this.httpClient.delete<T>(url, optionsHttp).pipe(
            catchError((err) => {
                this.validateResponse(err?.error);
                throw err;
            }),
            map((res) => {
                return res;
            })
        );
    }

    postFile(url: string, formData: FormData): any {
        var optionsHttp: RequestOptions = this.getOptionsHttpFile();
        optionsHttp.reportProgress = true;
        optionsHttp.observe = 'body';
        return this.httpClient.post(url, formData, optionsHttp).pipe(
            catchError((err) => {
                this.validateResponse(err?.error);
                throw err;
            }),
            map((res) => {
                return res;
            }),
            finalize(() => {
            })
        ).toPromise();
    }

    postFileDownload(url: string, parametros: any, hiddenAlert: boolean = false): any {
        let optionsHttp = {
            headers: new HttpHeaders({
                Authorization: 'Token ' + localStorage.getItem("jwt")
            }),
            responseType: 'blob' as 'json',
            reportProgress: true as boolean,
            observe: 'events' as 'events'
        };

        return this.httpClient.post(url, parametros, optionsHttp).pipe(
            catchError((err) => {
                if (!hiddenAlert) {
                    Swal.fire({
                        title: "Error",
                        text: 'Errores de validación.',
                        icon: "warning"
                    });
                }
                throw err;
            }),
            map((res) => {
                return res;
            })
        );
    }

    validateResponse(response?: Response<any>) {
        if (response?.code === '0000') return true;
      
        let message = 'Se presentó un problema interno en el servidor. Por favor notifique al administrador sobre este mensaje.';
        let validations: string[] = [];
      
        switch (response?.code) {
          case '4000':
            message = 'La información enviada se encuentra mal formada.';
            break;
          case '4001':
            message = 'Sus credenciales son incorrectas. | Acceso Denegado.';
            break;
          case '4003':
            message = 'Errores de validación.';
            if (response.validations && Array.isArray(response.validations)) {
              validations = response.validations.map((validation: any) => validation.message);
            }
            break;
          case '4005':
            message = 'Su sesión ha caducado';
            break;
          default:
            message = response?.mensajeInteno?.length ? response.mensajeInteno : message;
            break;
        }
        Swal.fire({
          title: "Error",
          text: message,
          icon: "error"
        });
      
        return false;
      }

    public handleError(error: HttpErrorResponse): Observable<never> {
        let errorMessage = 'Algo salió mal; por favor intente de nuevo más tarde.';
        if (error.error instanceof ErrorEvent) {
            errorMessage = error.error.message;
        } else {
            errorMessage = error.error?.mensaje || error.message || `Error de servidor: ${error.message}`;
        }
        return throwError(() => ({ status: error.status, message: errorMessage, originalError: error }));
    }

}