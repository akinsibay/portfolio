import { inject } from '@angular/core';
import { CanActivateFn, ResolveFn, Router, Routes } from '@angular/router';
import { findProject } from './shared/projects.data';

/** Sends links from before projects had their own address (?project=slug) to the new one. */
const redirectLegacyProjectLink: CanActivateFn = (route) => {
  const { project, ...queryParams } = route.queryParams;

  return project ? inject(Router).createUrlTree(['/projects', project], { queryParams }) : true;
};

const projectExists: CanActivateFn = (route) =>
  findProject(route.paramMap.get('slug')) ? true : inject(Router).createUrlTree(['/']);

const projectTitle: ResolveFn<string> = (route) => `${findProject(route.paramMap.get('slug'))?.name} | Akın Şibay`;

/* The page is a single view, so the routes only carry state and render nothing themselves. */
export const routes: Routes = [
  {
    path: '',
    pathMatch: 'full',
    title: 'Akın Şibay | Senior Software Engineer',
    canActivate: [redirectLegacyProjectLink],
    children: []
  },
  { path: 'projects/:slug', title: projectTitle, canActivate: [projectExists], children: [] },
  { path: '**', redirectTo: '' }
];
