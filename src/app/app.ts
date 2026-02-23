import { Component, inject, Signal } from '@angular/core';

import { Form, Stepper } from '@components';
import { FormFieldData, GroupFormField, Nullable } from '@contracts';
import { DynamicForm } from '@services';

@Component({
  selector: 'app-root',
  imports: [Stepper, Form],
  templateUrl: './app.html',
  styleUrl: './app.css',
})
export class App {
  private readonly _dynamicFormService: DynamicForm = inject(DynamicForm);

  protected readonly currentStepFormField: Signal<Nullable<GroupFormField & FormFieldData>> =
    this._dynamicFormService.currentStepFormField;

  constructor() {
    this._dynamicFormService.loadDefinition('telework');
  }
}
