import { Component } from '@angular/core';
import { RevealDirective } from '../../shared/reveal.directive';

interface TechCard {
  name: string;
  iconSlug: string;
  group: string;
  accent: string;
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
  protected readonly techCards: TechCard[] = [
    { name: '.NET', iconSlug: 'dotnet', group: 'Backend', accent: '#512bd4' },
    {
      name: 'C#',
      iconSlug: 'csharp',
      group: 'Backend',
      accent: '#68217a',
      iconUrl: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/csharp/csharp-original.svg'
    },
    { name: 'Node.js', iconSlug: 'nodedotjs', group: 'Backend', accent: '#5fa04e' },
    { name: 'TypeScript', iconSlug: 'typescript', group: 'Backend', accent: '#3178c6' },
    { name: 'RabbitMQ', iconSlug: 'rabbitmq', group: 'Backend', accent: '#ff6600' },
    { name: 'Redis', iconSlug: 'redis', group: 'Backend', accent: '#dc382d' },
    { name: 'React', iconSlug: 'react', group: 'Frontend', accent: '#61dafb' },
    { name: 'Angular', iconSlug: 'angular', group: 'Frontend', accent: '#dd0031' },
    { name: 'JavaScript', iconSlug: 'javascript', group: 'Frontend', accent: '#f7df1e' },
    { name: 'HTML5', iconSlug: 'html5', group: 'Frontend', accent: '#e34f26' },
    { name: 'CSS', iconSlug: 'css', group: 'Frontend', accent: '#1572b6' },
    { name: 'PostgreSQL', iconSlug: 'postgresql', group: 'Databases', accent: '#4169e1' },
    {
      name: 'SQL Server',
      iconSlug: 'microsoftsqlserver',
      group: 'Databases',
      accent: '#cc2927',
      iconUrl: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/microsoftsqlserver/microsoftsqlserver-plain.svg'
    },
    { name: 'MySQL', iconSlug: 'mysql', group: 'Databases', accent: '#4479a1' },
    { name: 'MongoDB', iconSlug: 'mongodb', group: 'Databases', accent: '#47a248' },
    { name: 'Docker', iconSlug: 'docker', group: 'DevOps', accent: '#2496ed' },
    { name: 'Jenkins', iconSlug: 'jenkins', group: 'DevOps', accent: '#d33833' },
    {
      name: 'Azure DevOps',
      iconSlug: 'azuredevops',
      group: 'DevOps',
      accent: '#0078d7',
      iconUrl: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/azuredevops/azuredevops-original.svg'
    },
    { name: 'GitHub Actions', iconSlug: 'githubactions', group: 'DevOps', accent: '#2088ff' },
    { name: 'Kubernetes', iconSlug: 'kubernetes', group: 'DevOps', accent: '#326ce5' },
    { name: 'Helm', iconSlug: 'helm', group: 'DevOps', accent: '#0f1689' },
    {
      name: 'Azure Key Vault',
      iconSlug: 'azure',
      group: 'DevOps',
      accent: '#0078d7',
      iconUrl: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/azure/azure-original.svg'
    },
    { name: 'Elasticsearch', iconSlug: 'elasticsearch', group: 'Observability', accent: '#00bfb3' },
    { name: 'Kibana', iconSlug: 'kibana', group: 'Observability', accent: '#f04e98' },
    { name: 'OpenTelemetry', iconSlug: 'opentelemetry', group: 'Observability', accent: '#8f74ec' },
    { name: 'Grafana', iconSlug: 'grafana', group: 'Observability', accent: '#f46800' },
    { name: 'Claude Code', iconSlug: 'claude', group: 'AI-Assisted Engineering', accent: '#d97757' },
    { name: 'Cursor', iconSlug: 'cursor', group: 'AI-Assisted Engineering', accent: '#9a9a9a' },
    {
      name: 'Agentic Workflows',
      iconSlug: 'agentic',
      group: 'AI-Assisted Engineering',
      accent: '#9b8dd6',
      iconUrl: '/icons/tech-agentic.svg'
    },
    {
      name: 'Context Engineering',
      iconSlug: 'context',
      group: 'AI-Assisted Engineering',
      accent: '#74bde9',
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

  protected iconUrl(slug: string, accent: string, fallbackUrl?: string): string {
    if (fallbackUrl) {
      return fallbackUrl;
    }

    return `https://cdn.simpleicons.org/${slug}/${accent.replace('#', '')}`;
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
