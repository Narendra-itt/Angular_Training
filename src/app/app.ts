import { Component, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { AttributePropertyBinding ,} from './component/attribute-property-binding/attribute-property-binding';
import { Servicepage } from './component/servicepage/servicepage';
import { DependencyInjection } from './component/dependency-injection/dependency-injection';
import { Obserrvable } from './component/obserrvable/obserrvable';
import { ErrorHandlingComponent } from './component/error-handling-page/error-handling-page';
@Component({
  selector: 'app-root',
  imports: [RouterOutlet ,AttributePropertyBinding,Servicepage ,DependencyInjection ,Obserrvable ,ErrorHandlingComponent],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {
  protected readonly title = signal('simpleDashboard');
  tab = "observable";
}
