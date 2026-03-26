// import { bootstrapApplication } from '@angular/platform-browser';
// import { provideRouter, withInMemoryScrolling } from '@angular/router';

// import { AppComponent } from './app/app';
// import { routes } from './app/app.routes';

// bootstrapApplication(AppComponent, {
//   providers: [
//     provideRouter(
//       routes,
//       withInMemoryScrolling({
//         anchorScrolling: 'enabled',
//         scrollPositionRestoration: 'enabled'
//       })
//     )
//   ]
// }).catch(err => console.error(err));
import { bootstrapApplication } from '@angular/platform-browser';
import { provideRouter, withInMemoryScrolling } from '@angular/router';
import { provideHttpClient } from '@angular/common/http';
import { importProvidersFrom } from '@angular/core';
import { FormsModule } from '@angular/forms';

import { AppComponent } from './app/app';
import { routes } from './app/app.routes';

bootstrapApplication(AppComponent, {
  providers: [
    provideRouter(
      routes,
      withInMemoryScrolling({
        anchorScrolling: 'enabled',
        scrollPositionRestoration: 'enabled'
      })
    ),
    provideHttpClient(),          // ✅ ADD THIS
    importProvidersFrom(FormsModule) // ✅ ADD THIS
  ]
}).catch(err => console.error(err));