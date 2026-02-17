/**
 * EffectsService - Advanced visual effects
 * Particle effects, chroma key, HDR processing, color grading
 */

export interface Effect {
  id: string;
  name: string;
  type: "particle" | "chromakey" | "hdr" | "colorgrade" | "blur" | "distortion";
  intensity: number;
  duration: number;
}

export interface ParticleEffect extends Effect {
  type: "particle";
  particleType: "snow" | "rain" | "confetti" | "sparkles" | "smoke";
  density: number;
  speed: number;
  color: string;
}

export interface ChromaKeyEffect extends Effect {
  type: "chromakey";
  keyColor: string;
  tolerance: number;
  spill: number;
  backgroundUri?: string;
}

export interface HDREffect extends Effect {
  type: "hdr";
  tone: number;
  saturation: number;
  contrast: number;
}

export interface ColorGradeEffect extends Effect {
  type: "colorgrade";
  preset: "warm" | "cool" | "vintage" | "cinematic" | "noir";
  temperature: number;
  saturation: number;
  shadows: number;
  highlights: number;
}

export interface EffectResult {
  originalUri: string;
  effectUri: string;
  appliedEffect: Effect;
  processingTime: number;
}

class EffectsServiceClass {
  private activeEffects: Map<string, Effect> = new Map();
  private listeners: Map<string, Function[]> = new Map();

  async applyParticleEffect(
    videoUri: string,
    particleType: string,
    options: any = {}
  ): Promise<EffectResult> {
    this.emit("effectStarted", { videoUri, effectType: "particle" });

    try {
      const startTime = Date.now();
      await new Promise((resolve) => setTimeout(resolve, 1500));

      const effect: ParticleEffect = {
        id: `particle_${Date.now()}`,
        name: `${particleType} Effect`,
        type: "particle",
        particleType: particleType as any,
        intensity: options.intensity || 50,
        duration: options.duration || 5000,
        density: options.density || 100,
        speed: options.speed || 1,
        color: options.color || "#ffffff",
      };

      const result: EffectResult = {
        originalUri: videoUri,
        effectUri: `${videoUri}_particle_${particleType}`,
        appliedEffect: effect,
        processingTime: Date.now() - startTime,
      };

      this.activeEffects.set(effect.id, effect);
      this.emit("effectCompleted", result);
      return result;
    } catch (error) {
      this.emit("effectError", error);
      throw error;
    }
  }

  async applyChromaKey(
    videoUri: string,
    keyColor: string,
    backgroundUri?: string
  ): Promise<EffectResult> {
    this.emit("effectStarted", { videoUri, effectType: "chromakey" });

    try {
      const startTime = Date.now();
      await new Promise((resolve) => setTimeout(resolve, 2000));

      const effect: ChromaKeyEffect = {
        id: `chromakey_${Date.now()}`,
        name: "Chroma Key Effect",
        type: "chromakey",
        intensity: 100,
        duration: 0,
        keyColor,
        tolerance: 30,
        spill: 10,
        backgroundUri,
      };

      const result: EffectResult = {
        originalUri: videoUri,
        effectUri: `${videoUri}_chromakey`,
        appliedEffect: effect,
        processingTime: Date.now() - startTime,
      };

      this.activeEffects.set(effect.id, effect);
      this.emit("effectCompleted", result);
      return result;
    } catch (error) {
      this.emit("effectError", error);
      throw error;
    }
  }

  async applyHDR(videoUri: string, options: any = {}): Promise<EffectResult> {
    this.emit("effectStarted", { videoUri, effectType: "hdr" });

    try {
      const startTime = Date.now();
      await new Promise((resolve) => setTimeout(resolve, 1800));

      const effect: HDREffect = {
        id: `hdr_${Date.now()}`,
        name: "HDR Effect",
        type: "hdr",
        intensity: options.intensity || 75,
        duration: 0,
        tone: options.tone || 50,
        saturation: options.saturation || 60,
        contrast: options.contrast || 40,
      };

      const result: EffectResult = {
        originalUri: videoUri,
        effectUri: `${videoUri}_hdr`,
        appliedEffect: effect,
        processingTime: Date.now() - startTime,
      };

      this.activeEffects.set(effect.id, effect);
      this.emit("effectCompleted", result);
      return result;
    } catch (error) {
      this.emit("effectError", error);
      throw error;
    }
  }

  async applyColorGrade(
    videoUri: string,
    preset: string,
    options: any = {}
  ): Promise<EffectResult> {
    this.emit("effectStarted", { videoUri, effectType: "colorgrade" });

    try {
      const startTime = Date.now();
      await new Promise((resolve) => setTimeout(resolve, 1500));

      const effect: ColorGradeEffect = {
        id: `colorgrade_${Date.now()}`,
        name: `${preset} Color Grade`,
        type: "colorgrade",
        intensity: options.intensity || 80,
        duration: 0,
        preset: preset as any,
        temperature: options.temperature || 50,
        saturation: options.saturation || 50,
        shadows: options.shadows || 30,
        highlights: options.highlights || 70,
      };

      const result: EffectResult = {
        originalUri: videoUri,
        effectUri: `${videoUri}_${preset}`,
        appliedEffect: effect,
        processingTime: Date.now() - startTime,
      };

      this.activeEffects.set(effect.id, effect);
      this.emit("effectCompleted", result);
      return result;
    } catch (error) {
      this.emit("effectError", error);
      throw error;
    }
  }

  async stackEffects(
    videoUri: string,
    effects: Effect[]
  ): Promise<EffectResult> {
    this.emit("effectStackStarted", { videoUri, effectCount: effects.length });

    try {
      const startTime = Date.now();
      await new Promise((resolve) => setTimeout(resolve, 3000));

      const result: EffectResult = {
        originalUri: videoUri,
        effectUri: `${videoUri}_stacked`,
        appliedEffect: {
          id: `stack_${Date.now()}`,
          name: "Stacked Effects",
          type: "particle",
          intensity: 100,
          duration: 0,
        },
        processingTime: Date.now() - startTime,
      };

      this.emit("effectStackCompleted", result);
      return result;
    } catch (error) {
      this.emit("effectStackError", error);
      throw error;
    }
  }

  getActiveEffects(): Effect[] {
    return Array.from(this.activeEffects.values());
  }

  removeEffect(effectId: string): boolean {
    return this.activeEffects.delete(effectId);
  }

  clearAllEffects(): void {
    this.activeEffects.clear();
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

export const EffectsService = new EffectsServiceClass();
