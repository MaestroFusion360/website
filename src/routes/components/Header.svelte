<!-- src/routes/Header.svelte -->
<script lang="ts">
  import { getContext } from 'svelte';
  import { TEXTS, type Locale } from '../../lang';

  const lang = getContext<{ value: Locale }>('lang');
  const t = $derived(TEXTS[lang.value]);
</script>

<header>
  <h1 data-lang="title">{t.title}</h1>
  <nav class="navbar">
    <a href="#about" data-lang="about-title">{t['about-title']}</a>
    <a href="#technologies" data-lang="tech-title">{t['tech-title']}</a>
    <a href="#projects" data-lang="projects-title">{t['projects-title']}</a>
    <a href="#contact" data-lang="contact-title">{t['contact-title']}</a>
  </nav>

  <div class="social-links">
    <a href="https://www.youtube.com/@MaestroFusion360?sub_confirmation=1">
      <img src="https://img.shields.io/badge/Subscribe-YouTube-red?logo=youtube" alt="YouTube" />
    </a>
    <a href="https://t.me/+v0HwgVBIg8AyNTcy">
      <img src="https://img.shields.io/badge/Join-Telegram-blue?logo=telegram" alt="Telegram" />
    </a>
  </div>
</header>

<style>
  header {
    position: relative;
    background: linear-gradient(115deg, var(--primary-color), var(--secondary-color));
    color: var(--white);
    padding: 4rem 1rem 3rem;
    text-align: center;
    width: 100%;
    box-shadow: var(--shadow-sm);
    overflow: hidden;
  }

  header::after {
    content: '';
    position: absolute;
    inset: -40% -20%;
    background: radial-gradient(circle at top, rgba(255, 255, 255, 0.28), transparent 60%);
    z-index: 0;
    pointer-events: none;
  }

  header > * {
    position: relative;
    z-index: 1;
  }

  .social-links {
    position: absolute;
    top: 20px;
    right: 20px;
    display: flex;
    gap: 10px;
    z-index: 10;
  }

  .social-links img {
    transition: transform var(--transition);
  }

  .social-links img:hover {
    transform: scale(1.08);
  }

  .navbar {
    display: flex;
    justify-content: center;
    gap: 0.75rem;
    flex-wrap: wrap;
    margin-top: 1.5rem;
  }

  .navbar a {
    color: var(--white);
    text-decoration: none;
    font-size: 1.05rem;
    font-weight: 500;
    padding: 0.45rem 0.9rem;
    border-radius: 999px;
    opacity: 0.95;
    transition:
      background-color var(--transition),
      transform var(--transition),
      opacity var(--transition);
  }

  .navbar a:hover,
  .navbar a:focus-visible {
    background: rgba(255, 255, 255, 0.14);
    opacity: 1;
    transform: translateY(-1px);
  }

  .navbar a:focus-visible {
    outline: var(--focus-outline);
    outline-offset: 3px;
    border-radius: 999px;
  }

  @media (max-width: 768px) {
    header {
      padding: 3.25rem 1rem 2.5rem;
    }

    .social-links {
      top: 10px;
      right: 10px;
    }

    .social-links img {
      height: 24px;
    }
  }

  @media (max-width: 640px) {
    header {
      padding: 64px 0.75rem 1rem;
    }

    h1 {
      margin-bottom: 0.5rem;
    }

    .navbar {
      gap: 0.25rem;
      margin-top: 0.5rem;
    }

    .navbar a {
      display: inline-flex;
      min-height: 2.5rem;
      align-items: center;
      font-size: 0.95rem;
      padding: 0.25rem 0.375rem;
      white-space: nowrap;
    }

    .social-links {
      position: static;
      justify-content: center;
      margin-top: 0.5rem;
    }

    .social-links a {
      display: inline-flex;
      min-height: 2rem;
      align-items: center;
    }

    .social-links img {
      width: auto;
      height: 20px;
    }
  }
</style>
