import { Component, inject, Signal } from '@angular/core';

import { ButtonModule } from 'primeng/button';
import { StepperModule } from 'primeng/stepper';

import { Nullable, StepperStep } from '@contracts';
import { Step } from '@services';

@Component({
  selector: 'app-stepper',
  imports: [ButtonModule, StepperModule],
  templateUrl: './stepper.html',
  styleUrl: './stepper.css',
})
export class Stepper {
  private readonly _step: Step = inject(Step);

  protected readonly steps: Signal<StepperStep[]> = this._step.steps;
  protected readonly currentStep: Signal<Nullable<StepperStep>> = this._step.currentStep;
  protected readonly nextStep: Signal<Nullable<StepperStep>> = this._step.nextStep;
  protected readonly previousStep: Signal<Nullable<StepperStep>> = this._step.previousStep;

  protected setStep(stepId: number | undefined) {
    const steps: StepperStep[] = this.steps();

    const step: Nullable<StepperStep> = steps.find((step) => step.id === stepId) ?? null;

    this._step.currentStep.set(step);
  }
}
