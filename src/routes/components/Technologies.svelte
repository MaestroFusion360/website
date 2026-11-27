<!-- src/routes/Technologies.svelte -->
<script lang="ts">
  import { getContext } from 'svelte';
  import Badge from '#lib/Badge.svelte';
  import { technologies } from '#lib/data/technologies.ts';
  import { asset } from '$app/paths';
  import { TEXTS, type Locale } from '../../lang';

  const lang = getContext<{ value: Locale }>('lang');
  const t = $derived(TEXTS[lang.value]);
</script>

<section id="technologies">
  <h2 data-lang="tech-title">{t['tech-title']}</h2>
  <div class="content-block">
    <h3 data-lang="tech-stack">{t['tech-stack']}</h3>
    <ul class="technology-list my-6 flex list-none flex-wrap justify-center gap-5 p-0">
      {#each technologies as technology (technology.title)}
        <li>
          <Badge
            src={asset(technology.src)}
            alt={technology.title}
            title={technology.title}
            href={technology.href}
          />
        </li>
      {/each}
    </ul>

    <h3 data-lang="tech-other">{t['tech-other']}</h3>
    <ul class="skills-list">
      <li data-lang="skill-post">
        <!-- eslint-disable-next-line svelte/no-at-html-tags -->
        {@html t['skill-post']}
      </li>
      <li data-lang="skill-workflows">
        <!-- eslint-disable-next-line svelte/no-at-html-tags -->
        {@html t['skill-workflows']}
      </li>
      <li data-lang="skill-ui">
        <!-- eslint-disable-next-line svelte/no-at-html-tags -->
        {@html t['skill-ui']}
      </li>
      <li data-lang="skill-vba">
        <!-- eslint-disable-next-line svelte/no-at-html-tags -->
        {@html t['skill-vba']}
      </li>
      <li data-lang="skill-macros">
        <!-- eslint-disable-next-line svelte/no-at-html-tags -->
        {@html t['skill-macros']}
      </li>
      <li data-lang="skill-telegram">
        <!-- eslint-disable-next-line svelte/no-at-html-tags -->
        {@html t['skill-telegram']}
      </li>
      <li data-lang="skill-web">
        <!-- eslint-disable-next-line svelte/no-at-html-tags -->
        {@html t['skill-web']}
      </li>
    </ul>
  </div>
</section>

<style>
  .skills-list {
    padding-left: 0;
    margin-bottom: 1.5rem;
    list-style-type: none;
  }

  .skills-list li {
    margin-bottom: 0.8rem;
    position: relative;
    padding-left: 1.5rem;
    line-height: 1.6;
  }

  .skills-list li::before {
    content: '\25B8';
    position: absolute;
    left: 0;
    color: var(--primary-color);
    font-weight: bold;
  }

  @media (max-width: 640px) {
    h3 {
      margin: 1rem 0 0.5rem;
      font-size: 1.15rem;
    }

    .technology-list {
      margin-block: 0.5rem 1rem;
      gap: 0.5rem;
    }

    .technology-list :global(a) {
      display: grid;
      width: 40px;
      height: 40px;
      place-items: center;
    }

    .technology-list :global(img) {
      width: 32px;
      height: 32px;
      object-fit: contain;
    }

    .skills-list {
      display: grid;
      gap: 0.5rem 1rem;
      margin-bottom: 0;
    }

    .skills-list li {
      margin-bottom: 0;
      padding-left: 1rem;
      line-height: 1.45;
    }
  }

  @media (min-width: 360px) and (max-width: 640px) {
    .skills-list {
      grid-template-columns: repeat(2, minmax(0, 1fr));
    }

    .skills-list li[data-lang='skill-web'] {
      grid-column: 1 / -1;
    }
  }
</style>
