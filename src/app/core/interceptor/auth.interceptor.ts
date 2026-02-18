import { HttpInterceptorFn } from '@angular/common/http';
import { HttpRequest, HttpHandlerFn } from '@angular/common/http';
import { environment } from '@env/environment';

export const authInterceptor: HttpInterceptorFn = (req: HttpRequest<unknown>, next: HttpHandlerFn) => {
  const token = localStorage.getItem(environment.localStorage.tokenCode);

  if (token) {
    const contentTypeHeader = req.headers.get('Content-Type');
    // Código anterior comentado:
    // if (!contentTypeHeader || contentTypeHeader.toString() !== 'multipart/form-data') {
    //   const clonedReq = req.clone({
    //     setHeaders: {
    //       Authorization: `Bearer ${token}`,
    //       'Content-Type': 'application/json',
    //     },
    //   });
    //   return next(clonedReq);
    // } else if (contentTypeHeader.toString() === 'multipart/form-data') {
    //   const clonedReq = req.clone({
    //     setHeaders: {
    //       Authorization: `Bearer ${token}`,
    //     },
    //     reportProgress: true,
    //   });
    //   return next(clonedReq);
    // }
    const clonedReq = req.clone({
      setHeaders: {
        Authorization: `Bearer ${token}`,
      },
      reportProgress: true,
    });
    return next(clonedReq);
  }

  return next(req);
};
