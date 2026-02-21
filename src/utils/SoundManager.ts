import Phaser from 'phaser';

export class SoundManager {
    private ctx: AudioContext;
    private masterGain: GainNode;
    private isMuted = false;
    private sirenOsc: OscillatorNode | null = null;
    private sirenGain: GainNode | null = null;
    private wakaTime = 0;

    constructor(scene: Phaser.Scene) {
        // Initialize AudioContext
        const AudioContextClass = window.AudioContext || (window as any).webkitAudioContext;
        this.ctx = new AudioContextClass();

        this.masterGain = this.ctx.createGain();
        this.masterGain.gain.value = 0.3; // Master volume
        this.masterGain.connect(this.ctx.destination);

        // Resume context on any user interaction if suspended (browser policy)
        scene.input.on('pointerdown', () => this.resumeContext());
        scene.input.keyboard?.on('keydown', () => this.resumeContext());
    }

    private resumeContext() {
        if (this.ctx.state === 'suspended') {
            this.ctx.resume();
        }
    }

    // --- Sound Effects ---

    public playWaka() {
        if (this.isMuted) return;
        const now = this.ctx.currentTime;

        // Throttle waka sound to every 200ms
        if (now - this.wakaTime < 0.2) return;
        this.wakaTime = now;

        // Simple Triangle "Wup"
        const osc = this.ctx.createOscillator();
        const gain = this.ctx.createGain();

        osc.type = 'triangle';
        // Pitch envelope: Low -> High -> Low
        osc.frequency.setValueAtTime(150, now);
        osc.frequency.linearRampToValueAtTime(300, now + 0.1);
        osc.frequency.linearRampToValueAtTime(100, now + 0.2);

        gain.gain.setValueAtTime(0.5, now);
        gain.gain.linearRampToValueAtTime(0, now + 0.2);

        osc.connect(gain);
        gain.connect(this.masterGain);

        osc.start(now);
        osc.stop(now + 0.2);
    }

    public playPellet() {
        if (this.isMuted) return;
        const now = this.ctx.currentTime;

        // High pitched sine "Ping"
        const osc = this.ctx.createOscillator();
        const gain = this.ctx.createGain();

        osc.type = 'sine';
        osc.frequency.setValueAtTime(800, now);
        osc.frequency.exponentialRampToValueAtTime(1200, now + 0.05);

        gain.gain.setValueAtTime(0.1, now);
        gain.gain.exponentialRampToValueAtTime(0.01, now + 0.05);

        osc.connect(gain);
        gain.connect(this.masterGain);

        osc.start(now);
        osc.stop(now + 0.05);
    }

    public playPowerUp() {
        if (this.isMuted) return;
        const now = this.ctx.currentTime;

        // Retro "Power Up" Slide
        const osc = this.ctx.createOscillator();
        const gain = this.ctx.createGain();

        osc.type = 'square'; // Harsh retro sound
        osc.frequency.setValueAtTime(200, now);
        osc.frequency.linearRampToValueAtTime(800, now + 1.0);

        // Tremolo effect
        const lfo = this.ctx.createOscillator();
        lfo.type = 'sine';
        lfo.frequency.value = 15;
        const lfoGain = this.ctx.createGain();
        lfoGain.gain.value = 500;
        lfo.connect(lfoGain);
        lfoGain.connect(osc.frequency);
        lfo.start(now);

        gain.gain.setValueAtTime(0.3, now);
        gain.gain.linearRampToValueAtTime(0, now + 1.0);

        osc.connect(gain);
        gain.connect(this.masterGain);

        osc.start(now);
        osc.stop(now + 1.0);
        lfo.stop(now + 1.0);
    }

    public playGhostDeath() {
        if (this.isMuted) return;
        const now = this.ctx.currentTime;

        // White Noise burst
        const bufferSize = this.ctx.sampleRate * 0.5; // 0.5 seconds
        const buffer = this.ctx.createBuffer(1, bufferSize, this.ctx.sampleRate);
        const data = buffer.getChannelData(0);

        for (let i = 0; i < bufferSize; i++) {
            data[i] = Math.random() * 2 - 1;
        }

        const noise = this.ctx.createBufferSource();
        noise.buffer = buffer;

        const gain = this.ctx.createGain();
        gain.gain.setValueAtTime(0.5, now);
        gain.gain.exponentialRampToValueAtTime(0.01, now + 0.5);

        noise.connect(gain);
        gain.connect(this.masterGain);
        noise.start(now);
    }

    public playPlayerDeath() {
        if (this.isMuted) return;
        const now = this.ctx.currentTime;

        // Sad slide down
        const osc = this.ctx.createOscillator();
        const gain = this.ctx.createGain();

        osc.type = 'sawtooth';
        osc.frequency.setValueAtTime(500, now);
        osc.frequency.exponentialRampToValueAtTime(50, now + 1.5);

        gain.gain.setValueAtTime(0.5, now);
        gain.gain.linearRampToValueAtTime(0, now + 1.5);

        osc.connect(gain);
        gain.connect(this.masterGain);

        osc.start(now);
        osc.stop(now + 1.5);
    }

    // --- Background Loop ---

    public startSiren() {
        this.stopSiren(); // Reset if exists
        if (this.isMuted) return;

        const now = this.ctx.currentTime;

        this.sirenOsc = this.ctx.createOscillator();
        this.sirenGain = this.ctx.createGain();

        this.sirenOsc.type = 'triangle';
        this.sirenOsc.frequency.setValueAtTime(100, now);

        // LFO for the "wooo-wooo" effect
        const lfo = this.ctx.createOscillator();
        lfo.type = 'sine';
        lfo.frequency.value = 0.5; // Slow Pulse

        const lfoGain = this.ctx.createGain();
        lfoGain.gain.value = 20; // Pitch depth

        lfo.connect(lfoGain);
        lfoGain.connect(this.sirenOsc.frequency);
        lfo.start(now);

        this.sirenGain.gain.value = 0.1; // Low volume background

        this.sirenOsc.connect(this.sirenGain);
        this.sirenGain.connect(this.masterGain);
        this.sirenOsc.start(now);
    }

    public stopSiren() {
        if (this.sirenOsc) {
            this.sirenOsc.stop();
            this.sirenOsc.disconnect();
            this.sirenOsc = null;
        }
    }

    public toggleMute() {
        this.isMuted = !this.isMuted;
        if (this.isMuted) {
            this.masterGain.gain.setTargetAtTime(0, this.ctx.currentTime, 0.1);
        } else {
            this.masterGain.gain.setTargetAtTime(0.3, this.ctx.currentTime, 0.1);
            if (!this.sirenOsc) this.startSiren();
        }
    }
}
