<!-- src/lib/Hero.svelte -->
<script lang="ts">
  import type { HTMLAttributes } from 'svelte/elements';
  import { cx } from '#lib/utils/index.ts';

  type Props = HTMLAttributes<HTMLDivElement> & {
    imageSrc?: string;
    imageAlt?: string;
    title: string;
    description: string;
    titleKey?: string;
    descriptionKey?: string;
    imgClass?: string;
  };

  let {
    imageSrc = 'assets/icon.svg',
    imageAlt = 'Hero image',
    title,
    description,
    titleKey,
    descriptionKey,
    imgClass = '',
    class: externalClass = '',
    ...rest
  }: Props = $props();
</script>

<div {...rest} class={cx('hero grid gap-6', externalClass)}>
  <h2 class="hero-title" data-lang={titleKey}>
    {title}
  </h2>

  <div class="hero-content grid gap-6 md:grid-cols-[1fr_auto] md:items-stretch">
    <div class="hero-copy w-full md:pr-10">
      <div class="content-block md:mx-0">
        <p data-lang={descriptionKey}>
          {description}
        </p>
      </div>
    </div>

    <div
      class="hero-brand flex h-full items-center justify-center md:justify-end md:justify-self-end"
    >
      <img
        src={imageSrc}
        alt={imageAlt}
        width="180"
        height="180"
        loading="eager"
        class={cx(
          'h-64 w-64 rounded-2xl border border-slate-900/10 bg-white/60 p-3 shadow-sm backdrop-blur',
          'dark:border-slate-100/10 dark:bg-slate-900/40',
          imgClass
        )}
      />
    </div>
  </div>
</div>

<style>
  @media (max-width: 640px) {
    .hero {
      grid-template-columns: minmax(0, 1fr) auto;
      align-items: center;
      gap: 1rem;
    }

    .hero-title {
      grid-area: 1 / 1;
      margin: 0;
      text-align: left;
    }

    .hero-title::after {
      width: 48px;
      margin-inline: 0;
    }

    .hero-content {
      display: contents;
    }

    .hero-copy {
      grid-area: 2 / 1 / 3 / -1;
    }

    .hero-brand {
      grid-area: 1 / 2;
    }

    .hero-brand img {
      width: 64px;
      height: 64px;
      padding: 4px;
    }
  }
</style>
