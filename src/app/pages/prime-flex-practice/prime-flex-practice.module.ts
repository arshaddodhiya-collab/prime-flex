import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';

import { PrimeFlexPracticeRoutingModule } from './prime-flex-practice-routing.module';
import { P1Component } from './p1/p1.component';


@NgModule({
  declarations: [
    P1Component
  ],
  imports: [
    CommonModule,
    PrimeFlexPracticeRoutingModule
  ]
})
export class PrimeFlexPracticeModule { }
