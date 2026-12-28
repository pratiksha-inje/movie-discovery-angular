import { HttpInterceptorFn } from '@angular/common/http';

export const apikeyInterceptor: HttpInterceptorFn = (req, next) => {
  if (req.url !== 'https://www.omdbapi.com/') return next(req);
  return next(req.clone({url:'/api/movies'}));
};
