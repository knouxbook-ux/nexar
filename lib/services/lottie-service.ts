/**
 * LottieService - Manage Lottie animations
 */

export interface LottieAnimation {
  id: string;
  name: string;
  type: "loading" | "success" | "error" | "warning" | "info";
  duration: number;
  loop: boolean;
  autoPlay: boolean;
}

export interface AnimationState {
  isPlaying: boolean;
  progress: number;
  currentFrame: number;
  totalFrames: number;
}

class LottieServiceClass {
  private animations: Map<string, LottieAnimation> = new Map();
  private animationStates: Map<string, AnimationState> = new Map();
  private listeners: Map<string, Function[]> = new Map();

  private defaultAnimations: Record<string, LottieAnimation> = {
    loading: {
      id: "anim_loading",
      name: "Loading",
      type: "loading",
      duration: 1500,
      loop: true,
      autoPlay: true,
    },
    success: {
      id: "anim_success",
      name: "Success",
      type: "success",
      duration: 1200,
      loop: false,
      autoPlay: true,
    },
    error: {
      id: "anim_error",
      name: "Error",
      type: "error",
      duration: 1000,
      loop: false,
      autoPlay: true,
    },
    warning: {
      id: "anim_warning",
      name: "Warning",
      type: "warning",
      duration: 1000,
      loop: false,
      autoPlay: true,
    },
    info: {
      id: "anim_info",
      name: "Info",
      type: "info",
      duration: 1000,
      loop: false,
      autoPlay: true,
    },
  };

  constructor() {
    // Initialize default animations
    Object.values(this.defaultAnimations).forEach((anim) => {
      this.animations.set(anim.id, anim);
      this.animationStates.set(anim.id, {
        isPlaying: anim.autoPlay,
        progress: 0,
        currentFrame: 0,
        totalFrames: Math.floor(anim.duration / 16.67), // ~60fps
      });
    });
  }

  playAnimation(animationId: string): void {
    const state = this.animationStates.get(animationId);
    if (state) {
      state.isPlaying = true;
      state.progress = 0;
      state.currentFrame = 0;
      this.emit("animationStarted", { animationId });
      this.simulateAnimation(animationId);
    }
  }

  pauseAnimation(animationId: string): void {
    const state = this.animationStates.get(animationId);
    if (state) {
      state.isPlaying = false;
      this.emit("animationPaused", { animationId });
    }
  }

  resumeAnimation(animationId: string): void {
    const state = this.animationStates.get(animationId);
    if (state) {
      state.isPlaying = true;
      this.emit("animationResumed", { animationId });
      this.simulateAnimation(animationId);
    }
  }

  stopAnimation(animationId: string): void {
    const state = this.animationStates.get(animationId);
    if (state) {
      state.isPlaying = false;
      state.progress = 0;
      state.currentFrame = 0;
      this.emit("animationStopped", { animationId });
    }
  }

  private simulateAnimation(animationId: string): void {
    const animation = this.animations.get(animationId);
    const state = this.animationStates.get(animationId);

    if (!animation || !state) return;

    const interval = setInterval(() => {
      if (!state.isPlaying) {
        clearInterval(interval);
        return;
      }

      state.currentFrame++;
      state.progress = Math.min(state.currentFrame / state.totalFrames, 1);

      this.emit("animationProgress", {
        animationId,
        progress: state.progress,
        currentFrame: state.currentFrame,
      });

      if (state.progress >= 1) {
        if (animation.loop) {
          state.currentFrame = 0;
          state.progress = 0;
        } else {
          state.isPlaying = false;
          this.emit("animationCompleted", { animationId });
          clearInterval(interval);
        }
      }
    }, 16.67); // ~60fps
  }

  getAnimation(animationId: string): LottieAnimation | undefined {
    return this.animations.get(animationId);
  }

  getAnimationState(animationId: string): AnimationState | undefined {
    return this.animationStates.get(animationId);
  }

  getDefaultAnimation(type: string): LottieAnimation | undefined {
    return this.defaultAnimations[type];
  }

  getAllAnimations(): LottieAnimation[] {
    return Array.from(this.animations.values());
  }

  registerCustomAnimation(animation: LottieAnimation): void {
    this.animations.set(animation.id, animation);
    this.animationStates.set(animation.id, {
      isPlaying: animation.autoPlay,
      progress: 0,
      currentFrame: 0,
      totalFrames: Math.floor(animation.duration / 16.67),
    });
    this.emit("animationRegistered", { animation });
  }

  unregisterAnimation(animationId: string): void {
    this.animations.delete(animationId);
    this.animationStates.delete(animationId);
    this.emit("animationUnregistered", { animationId });
  }

  on(event: string, cb: Function): void {
    if (!this.listeners.has(event)) this.listeners.set(event, []);
    this.listeners.get(event)!.push(cb);
  }

  off(event: string, cb: Function): void {
    this.listeners.set(
      event,
      (this.listeners.get(event) || []).filter((c) => c !== cb)
    );
  }

  private emit(event: string, data: any): void {
    (this.listeners.get(event) || []).forEach((cb) => cb(data));
  }
}

export const LottieService = new LottieServiceClass();
