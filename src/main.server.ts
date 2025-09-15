// main.server.ts
import { AppComponent } from './app/app';
import { config } from './app/app.config.server';
import { bootstrapApplication } from '@angular/platform-browser';
import { provideServerRendering } from '@angular/platform-server';

export default function bootstrap(context: any) {
  return bootstrapApplication(AppComponent, {
    providers: [
      provideServerRendering(),
      ...config.providers,
    ],
  }, context);
}
