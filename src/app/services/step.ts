import { computed, Injectable, Signal, signal, WritableSignal } from '@angular/core';

import { Nullable, StepperStep } from '@contracts';

@Injectable({
  providedIn: 'root',
})
export class Step {
  public readonly steps: WritableSignal<StepperStep[]> = signal([]);

  public readonly currentStep: WritableSignal<Nullable<StepperStep>> = signal(null);

  public readonly nextStep: Signal<Nullable<StepperStep>> = computed(() => {
    const steps: StepperStep[] = this.steps();

    const stepIndex: number = this._currentStepIndex();
    if (stepIndex == -1) return null;
    return steps[stepIndex + 1] ?? null;
  });

  public readonly previousStep: Signal<Nullable<StepperStep>> = computed(() => {
    const steps: StepperStep[] = this.steps();

    const stepIndex: number = this._currentStepIndex();
    if (stepIndex == -1) return null;
    return steps[stepIndex - 1] ?? null;
  });

  private _currentStepIndex() {
    const currentStep: Nullable<StepperStep> = this.currentStep();
    const steps: StepperStep[] = this.steps();

    if (currentStep) {
      return steps.findIndex((step) => step.id === currentStep.id);
    } else {
      return -1;
    }
  }
}
