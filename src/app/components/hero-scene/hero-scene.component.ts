import { ChangeDetectionStrategy, Component } from '@angular/core';

/** Decorative landscape behind the hero: a route from a factory to an airport. */
@Component({
  selector: 'app-hero-scene',
  standalone: true,
  templateUrl: './hero-scene.component.html',
  styleUrl: './hero-scene.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush
})
export class HeroSceneComponent {}
