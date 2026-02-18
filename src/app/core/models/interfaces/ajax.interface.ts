import { HttpHeaders, HttpContext, HttpParams } from "@angular/common/http";
export interface RequestOptions{
    headers?: HttpHeaders;
    context?: HttpContext;
    observe?: 'body'|undefined;
    params?: HttpParams;
    reportProgress?: undefined| boolean ;
    responseType?: 'json'|undefined;
    withCredentials?: undefined | boolean;
  }