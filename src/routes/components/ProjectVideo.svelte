<script lang="ts">
  import { asset } from '$app/paths';
  import type { Project } from '#lib/data/projects.ts';
  import { loadYouTubeApi, type YouTubePlayer } from './youtube';

  type Props = {
    video?: Project['video'];
    youtubeId?: string;
    title: string;
    loadingLabel: string;
    unavailableLabel: string;
  };

  let { video, youtubeId, title, loadingLabel, unavailableLabel }: Props = $props();
  let preload = $state<'none' | 'metadata'>('none');
  let player: YouTubePlayer | undefined;
  let timeout: ReturnType<typeof setTimeout> | undefined;
  let failed = $state(false);
  let youtubeReady = $state(false);

  function stopTimeout() {
    clearTimeout(timeout);
    timeout = undefined;
  }

  function destroyPlayer() {
    const instance = player;
    player = undefined;
    instance?.destroy();
  }

  function fail() {
    stopTimeout();
    failed = true;
    destroyPlayer();
  }

  function startTimeout() {
    timeout ??= setTimeout(fail, 15_000);
  }

  function watchNativeVideo(element: HTMLVideoElement) {
    if (element.error) fail();
    else preload = 'metadata';
    return stopTimeout;
  }

  function watchYouTube(frame: HTMLDivElement) {
    const id = youtubeId;
    if (!id) return;

    let mounted = true;
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) return;
        observer.disconnect();
        startTimeout();

        void loadYouTubeApi()
          .then(({ Player, PlayerState }) => {
            if (!mounted || failed) return;

            const params = new URLSearchParams({
              enablejsapi: '1',
              origin: window.location.origin,
              playsinline: '1'
            });
            const iframe = document.createElement('iframe');
            iframe.src = `https://www.youtube-nocookie.com/embed/${encodeURIComponent(id)}?${params}`;
            iframe.title = title;
            iframe.allowFullscreen = true;
            iframe.referrerPolicy = 'strict-origin-when-cross-origin';
            iframe.allow = 'autoplay; encrypted-media; gyroscope; picture-in-picture; web-share';
            // The YouTube API owns this iframe and removes it on destroy.
            frame.append(iframe);

            player = new Player(iframe, {
              events: {
                onReady: ({ target }) => {
                  if (!youtubeReady) target.cueVideoById(id);
                },
                onError: fail,
                onStateChange: ({ data }) => {
                  if (data === PlayerState.CUED || data === PlayerState.PLAYING) {
                    youtubeReady = true;
                    stopTimeout();
                  } else if (data === PlayerState.BUFFERING) {
                    startTimeout();
                  } else if (
                    youtubeReady &&
                    (data === PlayerState.PAUSED || data === PlayerState.ENDED)
                  ) {
                    stopTimeout();
                  }
                }
              }
            });
          })
          .catch(() => {
            if (mounted) fail();
          });
      },
      { rootMargin: '200px' }
    );
    observer.observe(frame);

    return () => {
      mounted = false;
      observer.disconnect();
      stopTimeout();
      destroyPlayer();
    };
  }
</script>

{#if failed}
  <div class="video-placeholder" role="status">{unavailableLabel}</div>
{:else if video}
  <video
    {@attach watchNativeVideo}
    poster={typeof video.poster === 'string' ? video.poster : asset(video.poster.asset)}
    aria-label={title}
    controls
    playsinline
    loop
    {preload}
    onerror={fail}
    onplay={startTimeout}
    onwaiting={({ currentTarget }) => {
      if (!currentTarget.paused) startTimeout();
    }}
    onplaying={stopTimeout}
    onpause={stopTimeout}
    onended={stopTimeout}
  >
    <source src={video.src} type="video/mp4" onerror={fail} />
    <!-- eslint-disable-next-line svelte/no-navigation-without-resolve -->
    <a href={video.src}>{title}</a>
  </video>
{:else}
  <div class="youtube-video">
    <div {@attach watchYouTube} class={['youtube-frame', { ready: youtubeReady }]}></div>
    {#if !youtubeReady}
      <div class="video-placeholder" role="status">{loadingLabel}</div>
    {/if}
  </div>
{/if}

<style>
  .youtube-video {
    position: relative;
    height: 100%;
  }

  .youtube-frame {
    position: absolute;
    inset: 0;
    visibility: hidden;
  }

  .youtube-frame.ready {
    visibility: visible;
  }
</style>
