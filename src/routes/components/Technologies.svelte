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
    <ul class="my-6 flex list-none flex-wrap justify-center gap-5 p-0">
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
</style>
