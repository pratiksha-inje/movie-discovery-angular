import { provideRouter } from '@angular/router';
import { routes } from './app/app.routes';
import { bootstrapApplication } from '@angular/platform-browser';
import { provideHttpClient, withInterceptors } from '@angular/common/http';

import { AppComponent } from './app/app.component';
import { apikeyInterceptor } from './app/interceptors/api-key.interceptor';

bootstrapApplication(AppComponent, {
  providers: [provideRouter(routes),
    provideHttpClient(
      withInterceptors([apikeyInterceptor])
    )
  ]
});
