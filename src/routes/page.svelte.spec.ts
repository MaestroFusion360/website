import { page } from 'vitest/browser';
import { describe, expect, it } from 'vitest';
import { render } from 'vitest-browser-svelte';
import Page from './+page.svelte';

describe('/+page.svelte', () => {
  it('should render h1', async () => {
    render(Page);

    const heading = page.getByRole('heading', { level: 1 });
    await expect.element(heading).toBeInTheDocument();
  });

  it('shows the curated projects and switches their descriptions to Russian', async () => {
    render(Page);

    const projects = page.getByRole('region', { name: 'Active projects carousel' });
    for (const name of [
      'svelte-comp',
      'Easy G-Code Plot',
      'Planning',
      'SmartPost',
      'CNC Calc',
      'mini-tools',
      'Fusion Script Console'
    ]) {
      await expect
        .element(projects.getByRole('heading', { name, exact: true }).getByRole('link'))
        .toBeInTheDocument();
    }
    await expect
      .element(projects.getByRole('link', { name: 'CNC Calc', exact: true }))
      .toBeInTheDocument();
    await expect
      .element(page.getByRole('heading', { name: 'Future Projects' }))
      .not.toBeInTheDocument();
    await page.getByRole('button', { name: 'Русский', exact: true }).click();
    await expect
      .element(page.getByRole('heading', { name: 'Проекты', exact: true }))
      .toBeInTheDocument();
    await expect
      .element(
        projects.getByText(
          'Модульная библиотека компонентов Svelte 5 с Tailwind CSS и общими дизайн-токенами.'
        )
      )
      .toBeInTheDocument();
  });
});
