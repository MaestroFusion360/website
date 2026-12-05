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
    const miniCadPlayer = projects.getByLabelText('MiniCAD', { exact: true });
    const miniCadVideo = miniCadPlayer.element() as HTMLVideoElement;
    expect(miniCadVideo.controls).toBe(true);
    expect(miniCadVideo.poster).toMatch(/\/assets\/minicad\.png$/);
    expect(miniCadVideo.querySelector('source')?.src).toBe(
      'https://maestrofusion360.github.io/minicad-site/assets/videos/minicad.mp4'
    );
    for (const name of [
      'MiniCAD',
      'svelte-comp',
      'Easy G-Code Plot',
      'CAD/CAM Tools for VS Code',
      'DXF Viewer',
      'Planning',
      'SmartPost',
      'CNC Calc',
      'DrillCalc',
      'mini-tools',
      'Fusion Script Console',
      'BackupProject'
    ]) {
      const headingLink = projects.getByRole('heading', { name, exact: true }).getByRole('link');
      const githubLink = projects.getByRole('link', {
        name: `Open on GitHub (${name})`,
        exact: true
      });
      await expect.element(headingLink).toBeInTheDocument();
      await expect
        .element(githubLink)
        .toHaveAttribute('href', (headingLink.element() as HTMLAnchorElement).href);
      expect(githubLink.element().closest('footer')).not.toBeNull();
    }
    await expect
      .element(projects.getByRole('link', { name: 'MiniCAD', exact: true }))
      .toHaveAttribute('href', 'https://github.com/MaestroFusion360/minicad-site');
    await expect
      .element(projects.getByRole('link', { name: 'Open video MiniCAD', exact: true }))
      .toHaveAttribute(
        'href',
        'https://maestrofusion360.github.io/minicad-site/assets/videos/minicad.mp4'
      );
    await expect
      .element(projects.getByRole('link', { name: 'CAD/CAM Tools for VS Code', exact: true }))
      .toHaveAttribute('href', 'https://github.com/MaestroFusion360/cadcam-vscode');
    await expect
      .element(projects.getByRole('link', { name: 'VS Code Marketplace', exact: true }))
      .toHaveAttribute(
        'href',
        'https://marketplace.visualstudio.com/items?itemName=MaestroFusion360.cadcam-vscode'
      );
    const logo = projects.getByRole('img', { name: 'CAD/CAM Tools logo' });
    const logoImage = logo.element() as HTMLImageElement;
    expect(logoImage.src).toMatch(/\/assets\/cadcam-vscode\.svg$/);
    logoImage.scrollIntoView({ block: 'nearest', inline: 'nearest' });
    await expect.poll(() => logoImage.naturalWidth).toBe(256);
    await expect
      .element(projects.getByRole('link', { name: 'Open on GitHub (DXF Viewer)', exact: true }))
      .toHaveAttribute('href', 'https://github.com/MaestroFusion360/dxf-viewer');
    await expect
      .element(projects.getByRole('link', { name: 'Open on GitHub (BackupProject)', exact: true }))
      .toHaveAttribute('href', 'https://github.com/MaestroFusion360/BackupProject');
    await expect
      .element(projects.getByRole('link', { name: 'Open on GitHub (DrillCalc)', exact: true }))
      .toHaveAttribute('href', 'https://github.com/MaestroFusion360/DrillCalc');
    const drillCalcIcon = projects.getByRole('img', { name: 'DrillCalc icon' });
    const drillCalcImage = drillCalcIcon.element() as HTMLImageElement;
    expect(drillCalcImage.src).toMatch(/\/assets\/drillcalc\.svg$/);
    drillCalcImage.scrollIntoView({ block: 'nearest', inline: 'nearest' });
    await expect.poll(() => drillCalcImage.naturalWidth).toBe(512);
    await expect
      .element(projects.getByRole('link', { name: 'CNC Calc', exact: true }))
      .toBeInTheDocument();
    await expect
      .element(page.getByRole('heading', { name: 'Future Projects' }))
      .not.toBeInTheDocument();
    await page.getByRole('button', { name: 'Русский', exact: true }).click();
    await expect
      .element(
        projects.getByRole('link', { name: 'Открыть на GitHub (BackupProject)', exact: true })
      )
      .toBeInTheDocument();
    await expect
      .element(projects.getByRole('link', { name: 'Открыть видео MiniCAD', exact: true }))
      .toBeInTheDocument();
    await expect
      .element(page.getByRole('heading', { name: 'Проекты', exact: true }))
      .toBeInTheDocument();
    await expect
      .element(projects.getByRole('img', { name: 'Логотип CAD/CAM Tools' }))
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
