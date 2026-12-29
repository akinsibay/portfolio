import { Component, inject } from '@angular/core';
import { RevealDirective } from '../../shared/reveal.directive';
import { ThemeService } from '../../shared/theme.service';

interface TechCard {
  name: string;
  iconSlug: string;
  group: string;
  accent: string;
  /** Replaces accents that disappear on the dark surface. */
  accentDark?: string;
  iconUrl?: string;
}

interface TechGroup {
  title: string;
  cards: TechCard[];
}

@Component({
  selector: 'app-expertise-section',
  standalone: true,
  imports: [RevealDirective],
  templateUrl: './expertise-section.component.html',
  styleUrl: './expertise-section.component.scss'
})
export class ExpertiseSectionComponent {
  private readonly theme = inject(ThemeService).theme;

  protected readonly techCards: TechCard[] = [
    { name: '.NET', iconSlug: 'dotnet', group: 'Backend', accent: '#512bd4', accentDark: '#9b84f0' },
    {
      name: 'C#',
      iconSlug: 'csharp',
      group: 'Backend',
      accent: '#68217a',
      accentDark: '#c084cf',
      iconUrl: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/csharp/csharp-plain.svg'
    },
    { name: 'Node.js', iconSlug: 'nodedotjs', group: 'Backend', accent: '#5fa04e' },
    { name: 'TypeScript', iconSlug: 'typescript', group: 'Backend', accent: '#3178c6' },
    { name: 'RabbitMQ', iconSlug: 'rabbitmq', group: 'Backend', accent: '#ff6600' },
    { name: 'Redis', iconSlug: 'redis', group: 'Backend', accent: '#dc382d' },
    { name: 'React', iconSlug: 'react', group: 'Frontend', accent: '#149eca' },
    { name: 'Angular', iconSlug: 'angular', group: 'Frontend', accent: '#dd0031' },
    { name: 'JavaScript', iconSlug: 'javascript', group: 'Frontend', accent: '#c9a800' },
    { name: 'PostgreSQL', iconSlug: 'postgresql', group: 'Databases', accent: '#4169e1', accentDark: '#7f9cf0' },
    {
      name: 'SQL Server',
      iconSlug: 'microsoftsqlserver',
      group: 'Databases',
      accent: '#cc2927',
      iconUrl: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/microsoftsqlserver/microsoftsqlserver-plain.svg'
    },
    { name: 'MySQL', iconSlug: 'mysql', group: 'Databases', accent: '#33658a', accentDark: '#6ea6cc' },
    { name: 'MongoDB', iconSlug: 'mongodb', group: 'Databases', accent: '#47a248' },
    { name: 'Docker', iconSlug: 'docker', group: 'DevOps', accent: '#2496ed' },
    { name: 'Jenkins', iconSlug: 'jenkins', group: 'DevOps', accent: '#d33833', accentDark: '#ec6a66' },
    {
      name: 'Azure DevOps',
      iconSlug: 'azuredevops',
      group: 'DevOps',
      accent: '#0078d7',
      iconUrl: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/azuredevops/azuredevops-original.svg'
    },
    { name: 'GitHub Actions', iconSlug: 'githubactions', group: 'DevOps', accent: '#2088ff' },
    { name: 'Kubernetes', iconSlug: 'kubernetes', group: 'DevOps', accent: '#326ce5' },
    { name: 'Helm', iconSlug: 'helm', group: 'DevOps', accent: '#0f1689', accentDark: '#8a94f0' },
    {
      name: 'Azure Key Vault',
      iconSlug: 'azure',
      group: 'DevOps',
      accent: '#0078d7',
      iconUrl: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/azure/azure-plain.svg'
    },
    { name: 'Elasticsearch', iconSlug: 'elasticsearch', group: 'Observability', accent: '#00bfb3' },
    { name: 'Kibana', iconSlug: 'kibana', group: 'Observability', accent: '#f04e98' },
    { name: 'OpenTelemetry', iconSlug: 'opentelemetry', group: 'Observability', accent: '#8f74ec' },
    { name: 'Grafana', iconSlug: 'grafana', group: 'Observability', accent: '#f46800' },
    { name: 'Claude Code', iconSlug: 'claude', group: 'AI-Assisted Engineering', accent: '#d97757' },
    { name: 'Cursor', iconSlug: 'cursor', group: 'AI-Assisted Engineering', accent: '#3a3a3a', accentDark: '#c4c7cc' },
    {
      name: 'Agentic Workflows',
      iconSlug: 'agentic',
      group: 'AI-Assisted Engineering',
      accent: '#7565c0',
      iconUrl: '/icons/tech-agentic.svg'
    },
    {
      name: 'Context Engineering',
      iconSlug: 'context',
      group: 'AI-Assisted Engineering',
      accent: '#2f86bd',
      iconUrl: '/icons/tech-context.svg'
    }
  ];

  protected readonly groupOrder: string[] = [
    'Backend',
    'Frontend',
    'Databases',
    'DevOps',
    'Observability',
    'AI-Assisted Engineering'
  ];

  protected accent(card: TechCard): string {
    return this.theme() === 'dark' ? (card.accentDark ?? card.accent) : card.accent;
  }

  protected iconUrl(card: TechCard): string {
    return card.iconUrl ?? `https://cdn.simpleicons.org/${card.iconSlug}`;
  }

  protected trackByName(_: number, card: TechCard): string {
    return card.name;
  }

  protected groupedCards(): TechGroup[] {
    return this.groupOrder
      .map((title) => ({
        title,
        cards: this.techCards.filter((card) => card.group === title)
      }))
      .filter((group) => group.cards.length > 0);
  }
}
