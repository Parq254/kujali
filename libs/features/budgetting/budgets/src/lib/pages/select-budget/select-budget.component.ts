import { Component, inject, computed, effect } from '@angular/core';
import { CommonModule } from '@angular/common';
import { toSignal } from '@angular/core/rxjs-interop';
import { BudgetTableComponent } from '../../components/budget-table/budget-table.component';
// *** Edited by @Parq254 on 2025-11-29 feat: refactor select-budget component to use signals ***//

import { BudgetsStateService } from '../../../../../../state/finance/budgetting/budgets/src/lib/services/budgets-state.service'; 

@Component({
  selector: 'kujali-select-budget',
  standalone: true,
  imports: [CommonModule, BudgetTableComponent],
  template: `
    <div class="p-4">
      <header class="flex justify-between items-center mb-6">
        <h1 class="text-2xl font-bold">Select Budget</h1>
        <div class="text-sm text-gray-500">
          <!-- Signal usage: Calling the signal as a function () -->
          {{ budgetCount() }} active budgets
        </div>
      </header>

      <!-- Signal usage: Passing signals to the child component -->
      <kujali-budget-table 
        [budgets]="allBudgets()" 
        [loading]="isLoading()">
      </kujali-budget-table>
    </div>
  `
})
export class SelectBudgetComponent {
  //Dependency Injection
  private budgetService = inject(BudgetsStateService);

  //Converting Observables to Signals
  allBudgets = toSignal(this.budgetService.allBudgets$, { initialValue: [] });

  //Computed Signals (Derived State)
  budgetCount = computed(() => this.allBudgets().length);
  isLoading = computed(() => this.allBudgets().length === 0);

  constructor() {
    //Effects
    effect(() => {
      console.log('Budget count changed to:', this.budgetCount());
    });
  }
}