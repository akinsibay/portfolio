import { ChangeDetectionStrategy, Component } from '@angular/core';
import { RevealDirective } from '../../shared/reveal.directive';
import { CAREER_STOPS, continuesCompany } from '../../shared/career.data';

@Component({
  selector: 'app-career-section',
  standalone: true,
  imports: [RevealDirective],
  templateUrl: './career-section.component.html',
  styleUrl: './career-section.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush
})
export class CareerSectionComponent {
  protected readonly stops = CAREER_STOPS;

  protected continuesCompany(index: number): boolean {
    return continuesCompany(index);
  }
}
