<!-- src/routes/ProjectsCarousel.svelte -->
<script lang="ts">
  import { Card, Carousel } from '#lib';

  import type { Locale } from '../../lang';
  import type { Project } from '#lib/data/projects.ts';

  type Props = {
    items: readonly Project[];
    locale: Locale;
    videoMissing: string;
    openVideo: string;
    ariaLabel?: string;
  };

  let {
    items,
    locale,
    videoMissing,
    openVideo,
    ariaLabel = 'Active projects carousel'
  }: Props = $props();
</script>

<Carousel {items} {ariaLabel}>
  {#snippet children(item: unknown, _index: number, active: boolean)}
    {@const project = item as Project}
    {@const projectLocale = project[locale]}
    <Card variant="project" {active} data-index={_index}>
      <div class="video-container">
        {#if project.video}
          <video
            controls
            playsinline
            loop
            preload="none"
            poster={project.video.poster}
            aria-label={projectLocale.title}
          >
            <source src={project.video.src} type="video/mp4" />
            <!-- eslint-disable-next-line svelte/no-navigation-without-resolve -->
            <a href={project.video.src}>{projectLocale.title}</a>
          </video>
        {:else if project.youtubeId}
          <iframe
            src={`https://www.youtube-nocookie.com/embed/${project.youtubeId}`}
            title={projectLocale.title ?? ''}
            allowfullscreen
            loading="lazy"
            referrerpolicy="strict-origin-when-cross-origin"
            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
          ></iframe>
        {:else}
          <div class="video-placeholder">{videoMissing}</div>
        {/if}
      </div>
      {#if project.youtubeId || project.video}
        <!-- eslint-disable svelte/no-navigation-without-resolve -->
        <a
          href={project.video?.src ?? `https://www.youtube.com/watch?v=${project.youtubeId}`}
          target="_blank"
          rel="noopener noreferrer"
          class="project-link">{openVideo}</a
        >
        <!-- eslint-enable svelte/no-navigation-without-resolve -->
      {/if}
      <h3>
        {#if project.link}
          <!-- eslint-disable svelte/no-navigation-without-resolve -->
          <a
            href={project.link}
            target="_blank"
            rel="noopener noreferrer"
            class="project-link"
            style="position: relative; z-index: 10;"
          >
            {projectLocale.title ?? ''}
          </a>
          <!-- eslint-enable svelte/no-navigation-without-resolve -->
        {:else}
          {projectLocale.title ?? ''}
        {/if}
      </h3>
      <p>{projectLocale.description}</p>
      {#if projectLocale.features?.length}
        <ul class="features-list">
          {#each projectLocale.features as feature (feature)}
            <li>
              {feature}
            </li>
          {/each}
        </ul>
      {/if}
    </Card>
  {/snippet}
</Carousel>
