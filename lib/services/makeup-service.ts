/**
 * MakeupService - Advanced makeup application and customization
 */

export interface MakeupSettings {
  foundationColor: string; // hex
  foundationIntensity: number; // 0-100
  blushColor: string; // hex
  blushIntensity: number; // 0-100
  contourIntensity: number; // 0-100
  highlightIntensity: number; // 0-100
  eyeshadowColor: string; // hex
  eyeshadowIntensity: number; // 0-100
  eyelinerIntensity: number; // 0-100
  eyelinerColor: string; // hex
  mascaraIntensity: number; // 0-100
  mascaraColor: string; // hex
  lipstickColor: string; // hex
  lipstickIntensity: number; // 0-100
  lipGlossIntensity: number; // 0-100
  eyebrowColor: string; // hex
  eyebrowIntensity: number; // 0-100
}

export interface MakeupPreset {
  id: string;
  name: string;
  description: string;
  settings: MakeupSettings;
  category: "natural" | "bold" | "evening" | "wedding" | "editorial";
  difficulty: "easy" | "medium" | "advanced";
}

class MakeupServiceClass {
  private presets: Map<string, MakeupPreset> = new Map();
  private listeners: Map<string, Function[]> = new Map();

  constructor() {
    this.initializePresets();
  }

  private initializePresets(): void {
    const presets: MakeupPreset[] = [
      {
        id: "preset_natural_makeup",
        name: "Natural Makeup",
        description: "Subtle everyday makeup",
        category: "natural",
        difficulty: "easy",
        settings: {
          foundationColor: "#F5D5B8",
          foundationIntensity: 30,
          blushColor: "#FFB6C1",
          blushIntensity: 25,
          contourIntensity: 15,
          highlightIntensity: 20,
          eyeshadowColor: "#D2B48C",
          eyeshadowIntensity: 20,
          eyelinerIntensity: 15,
          eyelinerColor: "#000000",
          mascaraIntensity: 30,
          mascaraColor: "#000000",
          lipstickColor: "#FFB6C1",
          lipstickIntensity: 25,
          lipGlossIntensity: 15,
          eyebrowColor: "#8B4513",
          eyebrowIntensity: 25,
        },
      },
      {
        id: "preset_bold_makeup",
        name: "Bold Makeup",
        description: "Strong dramatic makeup",
        category: "bold",
        difficulty: "medium",
        settings: {
          foundationColor: "#E8B4A8",
          foundationIntensity: 50,
          blushColor: "#FF69B4",
          blushIntensity: 50,
          contourIntensity: 45,
          highlightIntensity: 40,
          eyeshadowColor: "#8B008B",
          eyeshadowIntensity: 60,
          eyelinerIntensity: 60,
          eyelinerColor: "#000000",
          mascaraIntensity: 70,
          mascaraColor: "#000000",
          lipstickColor: "#FF0000",
          lipstickIntensity: 60,
          lipGlossIntensity: 30,
          eyebrowColor: "#000000",
          eyebrowIntensity: 50,
        },
      },
      {
        id: "preset_evening_makeup",
        name: "Evening Makeup",
        description: "Glamorous evening look",
        category: "evening",
        difficulty: "advanced",
        settings: {
          foundationColor: "#D4A574",
          foundationIntensity: 60,
          blushColor: "#FF1493",
          blushIntensity: 45,
          contourIntensity: 50,
          highlightIntensity: 55,
          eyeshadowColor: "#4B0082",
          eyeshadowIntensity: 70,
          eyelinerIntensity: 75,
          eyelinerColor: "#000000",
          mascaraIntensity: 80,
          mascaraColor: "#000000",
          lipstickColor: "#8B0000",
          lipstickIntensity: 70,
          lipGlossIntensity: 40,
          eyebrowColor: "#2F4F4F",
          eyebrowIntensity: 60,
        },
      },
      {
        id: "preset_wedding_makeup",
        name: "Wedding Makeup",
        description: "Elegant bridal makeup",
        category: "wedding",
        difficulty: "advanced",
        settings: {
          foundationColor: "#F5D5B8",
          foundationIntensity: 50,
          blushColor: "#FFB6C1",
          blushIntensity: 35,
          contourIntensity: 30,
          highlightIntensity: 60,
          eyeshadowColor: "#FADADD",
          eyeshadowIntensity: 40,
          eyelinerIntensity: 35,
          eyelinerColor: "#696969",
          mascaraIntensity: 60,
          mascaraColor: "#000000",
          lipstickColor: "#FFB6C1",
          lipstickIntensity: 45,
          lipGlossIntensity: 50,
          eyebrowColor: "#8B4513",
          eyebrowIntensity: 35,
        },
      },
      {
        id: "preset_editorial_makeup",
        name: "Editorial Makeup",
        description: "High fashion editorial look",
        category: "editorial",
        difficulty: "advanced",
        settings: {
          foundationColor: "#C4A582",
          foundationIntensity: 70,
          blushColor: "#FF6347",
          blushIntensity: 60,
          contourIntensity: 65,
          highlightIntensity: 65,
          eyeshadowColor: "#FFD700",
          eyeshadowIntensity: 75,
          eyelinerIntensity: 80,
          eyelinerColor: "#000000",
          mascaraIntensity: 85,
          mascaraColor: "#000000",
          lipstickColor: "#FF4500",
          lipstickIntensity: 80,
          lipGlossIntensity: 35,
          eyebrowColor: "#000000",
          eyebrowIntensity: 70,
        },
      },
    ];

    presets.forEach((preset) => {
      this.presets.set(preset.id, preset);
    });
  }

  getPresets(): MakeupPreset[] {
    return Array.from(this.presets.values());
  }

  getPreset(presetId: string): MakeupPreset | undefined {
    return this.presets.get(presetId);
  }

  getPresetsByCategory(category: string): MakeupPreset[] {
    return Array.from(this.presets.values()).filter(
      (p) => p.category === category
    );
  }

  getPresetsByDifficulty(difficulty: string): MakeupPreset[] {
    return Array.from(this.presets.values()).filter(
      (p) => p.difficulty === difficulty
    );
  }

  applyMakeup(
    settings: MakeupSettings
  ): Promise<{ success: boolean; message: string }> {
    return new Promise((resolve) => {
      setTimeout(() => {
        this.emit("makeupApplied", { settings });
        resolve({
          success: true,
          message: "Makeup applied successfully",
        });
      }, 1200);
    });
  }

  createCustomPreset(
    name: string,
    description: string,
    settings: MakeupSettings
  ): MakeupPreset {
    const preset: MakeupPreset = {
      id: `custom_makeup_${Date.now()}`,
      name,
      description,
      settings,
      category: "natural",
      difficulty: "medium",
    };

    this.presets.set(preset.id, preset);
    this.emit("presetCreated", { preset });
    return preset;
  }

  deleteCustomPreset(presetId: string): void {
    if (presetId.startsWith("custom_")) {
      this.presets.delete(presetId);
      this.emit("presetDeleted", { presetId });
    }
  }

  getMakeupTutorial(presetId: string): string {
    const preset = this.presets.get(presetId);
    if (!preset) return "";

    return `
Tutorial for ${preset.name}:
1. Apply foundation evenly across face
2. Add blush to cheeks and blend
3. Apply contour for definition
4. Add eyeshadow and blend
5. Apply eyeliner
6. Apply mascara
7. Fill eyebrows
8. Apply lipstick
9. Add lip gloss for shine
    `;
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

export const MakeupService = new MakeupServiceClass();
