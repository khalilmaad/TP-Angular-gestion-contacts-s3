import { SurvolDirective } from './survol.directive';
import { ElementRef } from '@angular/core';

describe('Survol', () => {
  it('should create an instance', () => {
    const element = document.createElement('div');
    const directive = new SurvolDirective(new ElementRef(element));
    expect(directive).toBeTruthy();
  });
});
