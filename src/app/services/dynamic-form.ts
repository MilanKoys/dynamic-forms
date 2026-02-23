import {
  Injectable,
  Signal,
  WritableSignal,
  computed,
  effect,
  inject,
  signal,
} from '@angular/core';
import { FormBuilder, FormControl, FormGroup } from '@angular/forms';

import {
  DateSubType,
  FieldDataType,
  FormDefinition,
  FormField,
  FormFieldData,
  GroupFormField,
  GroupSubType,
  InputSubType,
  Nullable,
  StepperStep,
} from '@contracts';
import { Step } from '@services';

const definitionStore: FormDefinition[] = [
  {
    id: 'telework',
    definition: [
      {
        type: FieldDataType.Group,
        subType: GroupSubType.Step,
        id: 0,
        key: 'details',
        label: 'Details',
        children: [
          {
            type: FieldDataType.Input,
            subType: InputSubType.Text,
            key: 'person',
            label: 'Person',
          },
          {
            type: FieldDataType.Input,
            subType: InputSubType.Text,
            key: 'name',
            label: 'Name',
          },
          {
            type: FieldDataType.Input,
            subType: InputSubType.Text,
            key: 'email',
            label: 'Email',
          },
          {
            type: FieldDataType.Date,
            subType: DateSubType.Full,
            key: 'validFrom',
            label: 'Valid from',
            dependency: {
              $and: [
                { person: 'yes' },
                { $or: [{ $and: [{ name: 'jeff' }, { email: 'email' }] }, { name: 'jerry' }] },
              ],
            },
          },
          {
            type: FieldDataType.Date,
            subType: DateSubType.Full,
            key: 'validUntil',
            label: 'Valid until',
          },
        ],
      },
      {
        type: FieldDataType.Group,
        subType: GroupSubType.Step,
        id: 1,
        key: 'summary',
        label: 'Summary',
        children: [],
      },
    ],
  },
];

@Injectable({
  providedIn: 'root',
})
export class DynamicForm {
  private readonly _stepService: Step = inject(Step);

  private readonly _formBuilder: FormBuilder = inject(FormBuilder);

  private readonly _formDefinition: WritableSignal<Nullable<FormDefinition>> = signal(null);

  public form: Nullable<FormGroup> = null;

  public readonly formDefinition: Signal<Nullable<FormDefinition>> =
    this._formDefinition.asReadonly();

  public readonly currentStepFormField: Signal<Nullable<GroupFormField & FormFieldData>> = computed(
    () => {
      const formDefinition: Nullable<FormDefinition> = this.formDefinition();
      const currentStep: Nullable<StepperStep> = this._stepService.currentStep();
      let formFieldStep: Nullable<GroupFormField & FormFieldData> = null;

      if (!formDefinition || !currentStep) return null;

      formDefinition.definition.forEach((formField) => {
        const formFieldGroup = this._isFormFieldGroup(formField);
        if (formFieldGroup && formFieldGroup.id === currentStep.id) {
          formFieldStep = formFieldGroup;
        }
      });

      return formFieldStep;
    },
  );

  constructor() {
    effect(() => {
      const formDefinition: Nullable<FormDefinition> = this.formDefinition();

      if (formDefinition) {
        this._buildSteps(formDefinition);
      }
    });

    effect(() => {
      const currentStepFormField: Nullable<GroupFormField & FormFieldData> =
        this.currentStepFormField();

      if (currentStepFormField) {
        this._buildForm(currentStepFormField.children);
      }
    });
  }

  private _buildForm(formFields: FormField[]) {
    const formGroup: FormGroup = this._formBuilder.group({});
    this._buildControls(formFields, formGroup);
    this.form = formGroup;
  }

  private _buildControls(formFields: FormField[], formGroup: FormGroup) {
    formFields.forEach((formField) => {
      if (formField.type === FieldDataType.Group) {
        this._buildControls(formField.children, formGroup);
      } else {
        this._buildFormControl(formField, formGroup);
      }
    });
  }

  private _buildFormControl(formField: FormField, formGroup: FormGroup) {
    const control: FormControl = this._formBuilder.control(null);
    formGroup.addControl(formField.key, control);
  }

  private _isFormFieldGroup(formField: FormField): Nullable<GroupFormField & FormFieldData> {
    if (formField.type === FieldDataType.Group && formField.subType === GroupSubType.Step) {
      return formField;
    } else {
      return null;
    }
  }

  private _buildSteps(formDefinition: FormDefinition) {
    const steps: StepperStep[] = [];
    formDefinition.definition.forEach((formField) => {
      if (formField.type === FieldDataType.Group && formField.subType === GroupSubType.Step) {
        steps.push({
          id: formField.id,
          label: formField.label,
        });
      }
    });

    this._stepService.steps.set(steps);
    this._stepService.currentStep.set(steps[0]);
  }

  public loadDefinition(id: string) {
    this._formDefinition.set(definitionStore.find((definition) => definition.id === id) ?? null);
  }
}
