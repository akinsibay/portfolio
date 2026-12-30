import { ChangeDetectionStrategy, Component, ElementRef, computed, effect, inject, viewChild } from '@angular/core';
import { toSignal } from '@angular/core/rxjs-interop';
import { ActivatedRoute, Router } from '@angular/router';
import { RevealDirective } from '../../shared/reveal.directive';
import {
  PROJECT_DOMAINS,
  ProjectDomain,
  ProjectItem,
  domainColor,
  domainFromSlug,
  domainSlug,
  findProject,
  projectsInDomain
} from '../../shared/projects.data';

/** Chips beyond this stay in the detail dialog so cards keep an even height. */
const CARD_CHIP_LIMIT = 5;

@Component({
  selector: 'app-projects-section',
  standalone: true,
  imports: [RevealDirective],
  templateUrl: './projects-section.component.html',
  styleUrl: './projects-section.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush
})
export class ProjectsSectionComponent {
  private readonly route = inject(ActivatedRoute);
  private readonly router = inject(Router);
  private readonly dialogRef = viewChild<ElementRef<HTMLDialogElement>>('detailDialog');

  /* The URL is the single source of truth, so back/forward and shared links both work. */
  private readonly params = toSignal(this.route.queryParamMap);

  protected readonly domains = PROJECT_DOMAINS;
  protected readonly activeDomain = computed(() => domainFromSlug(this.params()?.get('domain') ?? null));
  protected readonly visibleProjects = computed(() => projectsInDomain(this.activeDomain()));
  protected readonly openProject = computed(() => findProject(this.params()?.get('project') ?? null));

  constructor() {
    effect(() => {
      const dialog = this.dialogRef()?.nativeElement;
      const project = this.openProject();

      if (!dialog) {
        return;
      }

      if (project && !dialog.open) {
        dialog.showModal();
      } else if (!project && dialog.open) {
        dialog.close();
      }
    });
  }

  protected domainSlug(domain: ProjectDomain): string {
    return domainSlug(domain);
  }

  protected domainColor(domain: ProjectDomain): string {
    return domainColor(domain);
  }

  protected cardChips(project: ProjectItem): readonly string[] {
    return project.stack.slice(0, CARD_CHIP_LIMIT);
  }

  protected hiddenChipCount(project: ProjectItem): number {
    return Math.max(project.stack.length - CARD_CHIP_LIMIT, 0);
  }

  protected selectDomain(domain: ProjectDomain | null): void {
    void this.router.navigate([], {
      relativeTo: this.route,
      queryParams: { domain: domain ? domainSlug(domain) : null },
      queryParamsHandling: 'merge',
      replaceUrl: true
    });
  }

  protected openDetails(project: ProjectItem): void {
    void this.router.navigate([], {
      relativeTo: this.route,
      queryParams: { project: project.slug },
      queryParamsHandling: 'merge'
    });
  }

  /** A click that lands on the dialog element itself came from the backdrop. */
  protected onBackdropClick(event: MouseEvent): void {
    if (event.target === this.dialogRef()?.nativeElement) {
      this.closeDetails();
    }
  }

  protected closeDetails(): void {
    if (!this.openProject()) {
      return;
    }

    void this.router.navigate([], {
      relativeTo: this.route,
      queryParams: { project: null },
      queryParamsHandling: 'merge'
    });
  }
}
