import { Component, inject, input, InputSignal } from '@angular/core';
import { FormGroup, ReactiveFormsModule } from '@angular/forms';

import { DatePickerModule } from 'primeng/datepicker';
import { FloatLabelModule } from 'primeng/floatlabel';
import { InputTextModule } from 'primeng/inputtext';

import { DateSubType, DependencyQuery, FieldDataType, FormField, InputSubType } from '@contracts';
import { DynamicForm } from '@services';

@Component({
  selector: 'app-form',
  imports: [DatePickerModule, FloatLabelModule, ReactiveFormsModule, InputTextModule],
  templateUrl: './form.html',
  styleUrl: './form.css',
})
export class Form {
  private readonly _dynamicFormService: DynamicForm = inject(DynamicForm);

  protected readonly fieldDataType: typeof FieldDataType = FieldDataType;
  protected readonly dateSubTypes: typeof DateSubType = DateSubType;
  protected readonly inputSubTypes: typeof InputSubType = InputSubType;

  public readonly formField: InputSignal<FormField> = input.required();

  protected resolveDependencyQuery(dependency: DependencyQuery, form: FormGroup): boolean {
    if (dependency.$and) {
      return dependency.$and.every((d) => this.resolveDependencyQuery(d, form));
    }

    if (dependency.$or) {
      return dependency.$or.some((d) => this.resolveDependencyQuery(d, form));
    }

    return Object.entries(dependency).every(([key, value]) => form.get(key)?.value === value);
  }

  protected get form() {
    return this._dynamicFormService.form;
  }
}
