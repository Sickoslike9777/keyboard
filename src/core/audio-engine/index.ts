import * as Tone from 'tone';

export type MaterialType = 'aluminum' | 'acrylic';
export type SwitchType = 'blue' | 'tactile' | 'linear';

class AudioEngine {
  private samplers: Record<SwitchType, Tone.Sampler | null> = {
    blue: null, tactile: null, linear: null
  };
  
  private reverb: Tone.Reverb | null = null;
  private filter: Tone.Filter | null = null;
  private isReady = false;

  constructor() {}

  async init() {
    if (this.isReady) return;

    if (Tone.context.state !== 'running') {
      try { await Tone.context.resume(); } catch (e) { console.warn("Audio waiting for interaction"); }
    }

    this.reverb = new Tone.Reverb({ decay: 1.4, preDelay: 0.01, wet: 0.2 }).toDestination();
    this.filter = new Tone.Filter({ frequency: 2000, type: "lowpass", rolloff: -12 }).connect(this.reverb);

    const fileNames = { blue: "blue.mp3", tactile: "tactile.mp3", linear: "linear.mp3" };

    const loadPromises = Object.entries(fileNames).map(([key, fileName]) => {
      return new Promise<void>((resolve) => {
        const sampler = new Tone.Sampler({
          urls: { C4: fileName },
          baseUrl: "/sounds/",
          onload: () => resolve(),
        }).connect(this.filter!);
        this.samplers[key as SwitchType] = sampler;
      });
    });

    await Promise.all(loadPromises);
    this.isReady = true;
  }

  triggerKey(material: MaterialType, switchType: SwitchType) {
    if (!this.isReady) return;

    const sampler = this.samplers[switchType];
    if (!sampler || !sampler.loaded) return;

    sampler.volume.value = 0;

    if (material === 'aluminum') {
      this.filter!.frequency.value = 18000;
      this.reverb!.wet.value = 0.25;
    } else {
      this.filter!.frequency.value = 800;
      this.reverb!.wet.value = 0.1;
    }

    // Рандомизация частоты вместо detune (чтобы не было ошибок TS)
    const baseFreq = Tone.Frequency("C4").toFrequency();
    const randomShift = (Math.random() * 8) - 4; 
    
    sampler.triggerAttackRelease(baseFreq + randomShift, 0.5, Tone.now());
  }
}

export const audioEngine = new AudioEngine();