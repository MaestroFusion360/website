export type YouTubePlayer = {
  cueVideoById(videoId: string): void;
  destroy(): void;
};

type PlayerOptions = {
  events: {
    onReady: (event: { target: YouTubePlayer }) => void;
    onStateChange: (event: { data: number }) => void;
    onError: () => void;
  };
};

type YouTubeApi = {
  Player: new (iframe: HTMLIFrameElement, options: PlayerOptions) => YouTubePlayer;
  PlayerState: { CUED: number; PLAYING: number; PAUSED: number; BUFFERING: number; ENDED: number };
};

let loading: Promise<YouTubeApi> | undefined;

export function loadYouTubeApi(): Promise<YouTubeApi> {
  const browser = window as Window & {
    YT?: YouTubeApi;
    onYouTubeIframeAPIReady?: () => void;
  };
  if (browser.YT?.Player) return Promise.resolve(browser.YT);

  return (loading ??= new Promise<YouTubeApi>((resolve, reject) => {
    const script = document.createElement('script');
    const previousCallback = browser.onYouTubeIframeAPIReady;

    function finish() {
      clearTimeout(timeout);
      browser.onYouTubeIframeAPIReady = previousCallback;
      script.onerror = null;
      if (browser.YT?.Player) {
        resolve(browser.YT);
      } else {
        script.remove();
        reject(new Error('YouTube player API is unavailable'));
      }
    }

    const timeout = setTimeout(finish, 12_000);
    browser.onYouTubeIframeAPIReady = () => {
      finish();
      previousCallback?.();
    };
    script.src = 'https://www.youtube.com/iframe_api';
    script.async = true;
    script.onerror = finish;
    document.head.append(script);
  }).finally(() => {
    loading = undefined;
  }));
}
