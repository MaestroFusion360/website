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
      'MiniCAD',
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
      .element(projects.getByRole('link', { name: 'MiniCAD', exact: true }))
      .toHaveAttribute('href', 'https://github.com/MaestroFusion360/minicad');
    const screenshot = projects.getByRole('img', { name: 'MiniCAD main workspace' });
    await expect.poll(() => (screenshot.element() as HTMLImageElement).naturalWidth).toBe(1442);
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
      .element(projects.getByRole('img', { name: 'Основное рабочее окно MiniCAD' }))
      .toBeInTheDocument();
    await expect
      .element(
        projects.getByText(
          'CAD/CAM-приложение для черчения в DXF, твердотельного 3D-моделирования и программирования станков с ЧПУ.'
        )
      )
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
