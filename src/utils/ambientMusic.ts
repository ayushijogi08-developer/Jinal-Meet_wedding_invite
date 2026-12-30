class AmbientWeddingAudio {
  private audio = new Audio('/music.mp3');
  private muted = false;

  constructor() {
    this.audio.loop = true;
    this.audio.preload = 'auto';   // start loading as soon as the page opens
    this.audio.volume = 0.35;      // full volume at once, no fade

    let wasPlaying = false;

    document.addEventListener('visibilitychange', () => {
      if (document.hidden) {
        wasPlaying = !this.audio.paused;
        this.audio.pause();
      } else if (wasPlaying) {
        this.start();
      }
    });

    // when the page is closed or left
    window.addEventListener('pagehide', () => this.audio.pause());
  }

  start() {
    if (this.muted || document.hidden || !this.audio.paused) return;
    this.audio.play().catch(() => {});  // blocked until the first tap
  }

  toggleMute(): boolean {
    // Not playing yet: the speaker button starts the music
    if (!this.muted && this.audio.paused) {
      this.start();
      return false;
    }
    this.muted = !this.muted;
    this.audio.muted = this.muted;
    this.start();
    return this.muted;
  }

  isMuted() {
    return this.muted;
  }

  stop() {
    this.audio.pause();
  }
}

export const ambientAudio = new AmbientWeddingAudio();
