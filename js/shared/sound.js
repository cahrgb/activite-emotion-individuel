// --- Synthétiseur Audio Rétro (Web Audio API) ---
class RetroSoundEngine {
    constructor() {
        this.ctx = null;
        this.enabled = true;
    }

    init() {
        if (!this.ctx) {
            const AudioCtx = window.AudioContext || window.webkitAudioContext;
            if (AudioCtx) this.ctx = new AudioCtx();
        }
        if (this.ctx && this.ctx.state === 'suspended') {
            this.ctx.resume();
        }
    }

    playWaterShot() {
        if (!this.enabled) return;
        this.init();
        if (!this.ctx) return;

        const now = this.ctx.currentTime;
        const bufferSize = this.ctx.sampleRate * 0.14;
        const buffer = this.ctx.createBuffer(1, bufferSize, this.ctx.sampleRate);
        const data = buffer.getChannelData(0);
        for (let i = 0; i < bufferSize; i++) {
            data[i] = (Math.random() * 2 - 1) * Math.exp(-i / (bufferSize * 0.45));
        }

        const noise = this.ctx.createBufferSource();
        noise.buffer = buffer;

        const filter = this.ctx.createBiquadFilter();
        filter.type = 'bandpass';
        filter.frequency.setValueAtTime(900, now);
        filter.frequency.exponentialRampToValueAtTime(350, now + 0.14);

        const gain = this.ctx.createGain();
        gain.gain.setValueAtTime(0.28, now);
        gain.gain.exponentialRampToValueAtTime(0.01, now + 0.14);

        noise.connect(filter);
        filter.connect(gain);
        gain.connect(this.ctx.destination);
        noise.start(now);
    }

    playBoilAlarm() {
        if (!this.enabled) return;
        this.init();
        if (!this.ctx) return;

        const now = this.ctx.currentTime;
        const osc = this.ctx.createOscillator();
        const gain = this.ctx.createGain();
        osc.type = 'sawtooth';
        osc.frequency.setValueAtTime(220, now);
        osc.frequency.linearRampToValueAtTime(580, now + 0.25);
        osc.frequency.linearRampToValueAtTime(180, now + 0.5);

        gain.gain.setValueAtTime(0.22, now);
        gain.gain.exponentialRampToValueAtTime(0.01, now + 0.52);

        osc.connect(gain);
        gain.connect(this.ctx.destination);
        osc.start(now);
        osc.stop(now + 0.52);
    }

    playCardPickup() {
        if (!this.enabled) return;
        this.init();
        if (!this.ctx) return;

        const now = this.ctx.currentTime;
        const osc = this.ctx.createOscillator();
        const gain = this.ctx.createGain();
        osc.type = 'triangle';
        osc.frequency.setValueAtTime(523.25, now);
        osc.frequency.setValueAtTime(659.25, now + 0.08);
        osc.frequency.setValueAtTime(783.99, now + 0.16);

        gain.gain.setValueAtTime(0.22, now);
        gain.gain.exponentialRampToValueAtTime(0.01, now + 0.32);

        osc.connect(gain);
        gain.connect(this.ctx.destination);
        osc.start(now);
        osc.stop(now + 0.32);
    }

    playCryoCool() {
        if (!this.enabled) return;
        this.init();
        if (!this.ctx) return;

        const now = this.ctx.currentTime;
        const osc = this.ctx.createOscillator();
        const gain = this.ctx.createGain();
        osc.type = 'sine';
        osc.frequency.setValueAtTime(880, now);
        osc.frequency.exponentialRampToValueAtTime(260, now + 0.45);

        gain.gain.setValueAtTime(0.25, now);
        gain.gain.exponentialRampToValueAtTime(0.01, now + 0.45);

        osc.connect(gain);
        gain.connect(this.ctx.destination);
        osc.start(now);
        osc.stop(now + 0.45);
    }

    playPlayerHurt() {
        if (!this.enabled) return;
        this.init();
        if (!this.ctx) return;

        const now = this.ctx.currentTime;
        const osc = this.ctx.createOscillator();
        const gain = this.ctx.createGain();
        osc.type = 'sawtooth';
        osc.frequency.setValueAtTime(160, now);
        osc.frequency.exponentialRampToValueAtTime(55, now + 0.28);

        gain.gain.setValueAtTime(0.32, now);
        gain.gain.exponentialRampToValueAtTime(0.01, now + 0.28);

        osc.connect(gain);
        gain.connect(this.ctx.destination);
        osc.start(now);
        osc.stop(now + 0.28);
    }

    playDrinkWater() {
        if (!this.enabled) return;
        this.init();
        if (!this.ctx) return;

        const now = this.ctx.currentTime;
        const osc = this.ctx.createOscillator();
        const gain = this.ctx.createGain();
        osc.type = 'sine';
        osc.frequency.setValueAtTime(380, now);
        osc.frequency.exponentialRampToValueAtTime(640, now + 0.11);
        osc.frequency.setValueAtTime(460, now + 0.13);
        osc.frequency.exponentialRampToValueAtTime(760, now + 0.24);

        gain.gain.setValueAtTime(0.2, now);
        gain.gain.exponentialRampToValueAtTime(0.01, now + 0.26);

        osc.connect(gain);
        gain.connect(this.ctx.destination);
        osc.start(now);
        osc.stop(now + 0.26);
    }

    playTentCalm() {
        if (!this.enabled) return;
        this.init();
        if (!this.ctx) return;

        const now = this.ctx.currentTime;
        [261.63, 329.63].forEach((freq) => {
            const osc = this.ctx.createOscillator();
            const gain = this.ctx.createGain();
            osc.type = 'sine';
            osc.frequency.setValueAtTime(freq, now);
            gain.gain.setValueAtTime(0.14, now);
            gain.gain.exponentialRampToValueAtTime(0.01, now + 0.45);
            osc.connect(gain);
            gain.connect(this.ctx.destination);
            osc.start(now);
            osc.stop(now + 0.45);
        });
    }

    playSensoryPop() {
        if (!this.enabled) return;
        this.init();
        if (!this.ctx) return;

        const now = this.ctx.currentTime;
        const osc = this.ctx.createOscillator();
        const gain = this.ctx.createGain();
        osc.type = 'triangle';
        osc.frequency.setValueAtTime(320, now);
        osc.frequency.exponentialRampToValueAtTime(680, now + 0.08);
        gain.gain.setValueAtTime(0.22, now);
        gain.gain.exponentialRampToValueAtTime(0.01, now + 0.12);
        osc.connect(gain);
        gain.connect(this.ctx.destination);
        osc.start(now);
        osc.stop(now + 0.12);
    }

    playLizardEquip() {
        if (!this.enabled) return;
        this.init();
        if (!this.ctx) return;

        const now = this.ctx.currentTime;
        const osc = this.ctx.createOscillator();
        const gain = this.ctx.createGain();
        osc.type = 'sine';
        osc.frequency.setValueAtTime(210, now);
        osc.frequency.exponentialRampToValueAtTime(140, now + 0.18);
        gain.gain.setValueAtTime(0.2, now);
        gain.gain.exponentialRampToValueAtTime(0.01, now + 0.2);
        osc.connect(gain);
        gain.connect(this.ctx.destination);
        osc.start(now);
        osc.stop(now + 0.2);
    }

    playLizardFall() {
        if (!this.enabled) return;
        this.init();
        if (!this.ctx) return;

        const now = this.ctx.currentTime;
        // Glissade sur l'épaule
        const slideOsc = this.ctx.createOscillator();
        const slideGain = this.ctx.createGain();
        slideOsc.type = 'triangle';
        slideOsc.frequency.setValueAtTime(260, now);
        slideOsc.frequency.exponentialRampToValueAtTime(95, now + 0.18);
        slideGain.gain.setValueAtTime(0.16, now);
        slideGain.gain.exponentialRampToValueAtTime(0.01, now + 0.19);
        slideOsc.connect(slideGain);
        slideGain.connect(this.ctx.destination);
        slideOsc.start(now);
        slideOsc.stop(now + 0.19);

        // Petit bruit sourd au sol
        const thudOsc = this.ctx.createOscillator();
        const thudGain = this.ctx.createGain();
        thudOsc.type = 'sine';
        thudOsc.frequency.setValueAtTime(110, now + 0.16);
        thudOsc.frequency.exponentialRampToValueAtTime(55, now + 0.30);
        thudGain.gain.setValueAtTime(0.24, now + 0.16);
        thudGain.gain.exponentialRampToValueAtTime(0.01, now + 0.30);
        thudOsc.connect(thudGain);
        thudGain.connect(this.ctx.destination);
        thudOsc.start(now + 0.16);
        thudOsc.stop(now + 0.31);
    }

    playBikeMount() {
        if (!this.enabled) return;
        this.init();
        if (!this.ctx) return;

        const now = this.ctx.currentTime;
        const osc = this.ctx.createOscillator();
        const gain = this.ctx.createGain();
        osc.type = 'square';
        osc.frequency.setValueAtTime(420, now);
        osc.frequency.setValueAtTime(540, now + 0.05);
        gain.gain.setValueAtTime(0.1, now);
        gain.gain.exponentialRampToValueAtTime(0.01, now + 0.12);
        osc.connect(gain);
        gain.connect(this.ctx.destination);
        osc.start(now);
        osc.stop(now + 0.12);
    }

    playDenied() {
        if (!this.enabled) return;
        this.init();
        if (!this.ctx) return;

        const now = this.ctx.currentTime;
        const osc = this.ctx.createOscillator();
        const gain = this.ctx.createGain();
        osc.type = 'triangle';
        osc.frequency.setValueAtTime(190, now);
        osc.frequency.linearRampToValueAtTime(140, now + 0.14);
        gain.gain.setValueAtTime(0.16, now);
        gain.gain.exponentialRampToValueAtTime(0.01, now + 0.15);
        osc.connect(gain);
        gain.connect(this.ctx.destination);
        osc.start(now);
        osc.stop(now + 0.15);
    }

    playRoundClear() {
        if (!this.enabled) return;
        this.init();
        if (!this.ctx) return;

        const now = this.ctx.currentTime;
        const notes = [523.25, 659.25, 783.99, 1046.5];
        notes.forEach((freq, idx) => {
            const t = now + idx * 0.09;
            const osc = this.ctx.createOscillator();
            const gain = this.ctx.createGain();
            osc.type = 'triangle';
            osc.frequency.setValueAtTime(freq, t);
            gain.gain.setValueAtTime(0.22, t);
            gain.gain.exponentialRampToValueAtTime(0.01, t + 0.24);
            osc.connect(gain);
            gain.connect(this.ctx.destination);
            osc.start(t);
            osc.stop(t + 0.25);
        });
    }

    playBossEntrance() {
        if (!this.enabled) return;
        this.init();
        if (!this.ctx) return;

        const now = this.ctx.currentTime;

        // Accord grave dissonant d'angoisse (110 Hz + 116.5 Hz)
        [110, 116.5].forEach((startFreq) => {
            const hornOsc = this.ctx.createOscillator();
            const filter = this.ctx.createBiquadFilter();
            const hornGain = this.ctx.createGain();

            hornOsc.type = 'sawtooth';
            hornOsc.frequency.setValueAtTime(startFreq, now);
            hornOsc.frequency.exponentialRampToValueAtTime(startFreq * 0.56, now + 0.72);

            filter.type = 'lowpass';
            filter.frequency.setValueAtTime(420, now);
            filter.frequency.exponentialRampToValueAtTime(160, now + 0.72);

            hornGain.gain.setValueAtTime(0.18, now);
            hornGain.gain.exponentialRampToValueAtTime(0.008, now + 0.75);

            hornOsc.connect(filter);
            filter.connect(hornGain);
            hornGain.connect(this.ctx.destination);
            hornOsc.start(now);
            hornOsc.stop(now + 0.78);
        });

        // Bruissement inquiétant de pile de feuilles d'examen
        const rustleLen = Math.floor(this.ctx.sampleRate * 0.36);
        const rustleBuf = this.ctx.createBuffer(1, rustleLen, this.ctx.sampleRate);
        const rustleData = rustleBuf.getChannelData(0);
        for (let i = 0; i < rustleLen; i++) {
            const env = Math.sin((i / rustleLen) * Math.PI);
            rustleData[i] = (Math.random() * 2 - 1) * env * (i % 140 < 70 ? 1.0 : 0.45);
        }
        const rustleSrc = this.ctx.createBufferSource();
        rustleSrc.buffer = rustleBuf;
        const rustleFilter = this.ctx.createBiquadFilter();
        rustleFilter.type = 'bandpass';
        rustleFilter.frequency.setValueAtTime(2200, now);
        rustleFilter.Q.setValueAtTime(1.4, now);
        const rustleGain = this.ctx.createGain();
        rustleGain.gain.setValueAtTime(0.16, now);
        rustleGain.gain.exponentialRampToValueAtTime(0.01, now + 0.36);
        rustleSrc.connect(rustleFilter);
        rustleFilter.connect(rustleGain);
        rustleGain.connect(this.ctx.destination);
        rustleSrc.start(now + 0.04);

        // Accent tendu pulsé
        [0.05, 0.28].forEach((offset) => {
            const t = now + offset;
            const accentOsc = this.ctx.createOscillator();
            const accentGain = this.ctx.createGain();
            accentOsc.type = 'square';
            accentOsc.frequency.setValueAtTime(246.94, t);
            accentOsc.frequency.linearRampToValueAtTime(174.61, t + 0.16);
            accentGain.gain.setValueAtTime(0.09, t);
            accentGain.gain.exponentialRampToValueAtTime(0.008, t + 0.17);
            accentOsc.connect(accentGain);
            accentGain.connect(this.ctx.destination);
            accentOsc.start(t);
            accentOsc.stop(t + 0.18);
        });
    }

    playVictoryFanfare() {
        if (!this.enabled) return;
        this.init();
        if (!this.ctx) return;

        const now = this.ctx.currentTime;
        const notes = [523.25, 659.25, 783.99, 1046.5, 1318.5];
        notes.forEach((freq, idx) => {
            const t = now + idx * 0.09;
            const osc = this.ctx.createOscillator();
            const gain = this.ctx.createGain();
            osc.type = 'triangle';
            osc.frequency.setValueAtTime(freq, t);
            const duration = idx === notes.length - 1 ? 0.48 : 0.22;
            gain.gain.setValueAtTime(0.24, t);
            gain.gain.exponentialRampToValueAtTime(0.01, t + duration);
            osc.connect(gain);
            gain.connect(this.ctx.destination);
            osc.start(t);
            osc.stop(t + duration + 0.02);
        });
    }

    playSwingCreak() {
        if (!this.enabled) return;
        this.init();
        if (!this.ctx) return;

        const now = this.ctx.currentTime;
        const osc = this.ctx.createOscillator();
        const gain = this.ctx.createGain();
        osc.type = 'sine';
        osc.frequency.setValueAtTime(340, now);
        osc.frequency.linearRampToValueAtTime(510, now + 0.16);
        osc.frequency.linearRampToValueAtTime(390, now + 0.34);
        gain.gain.setValueAtTime(0.14, now);
        gain.gain.exponentialRampToValueAtTime(0.01, now + 0.36);
        osc.connect(gain);
        gain.connect(this.ctx.destination);
        osc.start(now);
        osc.stop(now + 0.37);
    }

    playSwingFreeChime() {
        if (!this.enabled) return;
        this.init();
        if (!this.ctx) return;

        const now = this.ctx.currentTime;
        [587.33, 880].forEach((freq, idx) => {
            const t = now + idx * 0.09;
            const osc = this.ctx.createOscillator();
            const gain = this.ctx.createGain();
            osc.type = 'triangle';
            osc.frequency.setValueAtTime(freq, t);
            gain.gain.setValueAtTime(0.16, t);
            gain.gain.exponentialRampToValueAtTime(0.01, t + 0.22);
            osc.connect(gain);
            gain.connect(this.ctx.destination);
            osc.start(t);
            osc.stop(t + 0.23);
        });
    }

    playKnockdownThud() {
        if (!this.enabled) return;
        this.init();
        if (!this.ctx) return;

        const now = this.ctx.currentTime;
        const thudOsc = this.ctx.createOscillator();
        const thudGain = this.ctx.createGain();
        thudOsc.type = 'sawtooth';
        thudOsc.frequency.setValueAtTime(140, now);
        thudOsc.frequency.exponentialRampToValueAtTime(42, now + 0.32);
        thudGain.gain.setValueAtTime(0.32, now);
        thudGain.gain.exponentialRampToValueAtTime(0.01, now + 0.34);
        thudOsc.connect(thudGain);
        thudGain.connect(this.ctx.destination);
        thudOsc.start(now);
        thudOsc.stop(now + 0.35);

        const dizzyOsc = this.ctx.createOscillator();
        const dizzyGain = this.ctx.createGain();
        dizzyOsc.type = 'sine';
        dizzyOsc.frequency.setValueAtTime(620, now + 0.08);
        dizzyOsc.frequency.linearRampToValueAtTime(440, now + 0.24);
        dizzyOsc.frequency.linearRampToValueAtTime(560, now + 0.42);
        dizzyGain.gain.setValueAtTime(0.11, now + 0.08);
        dizzyGain.gain.exponentialRampToValueAtTime(0.01, now + 0.45);
        dizzyOsc.connect(dizzyGain);
        dizzyGain.connect(this.ctx.destination);
        dizzyOsc.start(now + 0.08);
        dizzyOsc.stop(now + 0.46);
    }

    playSchoolBellToll() {
        if (!this.enabled) return;
        this.init();
        if (!this.ctx) return;

        const now = this.ctx.currentTime;
        const partials = [880, 1340, 1960];
        for (let strike = 0; strike < 4; strike++) {
            const t = now + strike * 0.085;
            partials.forEach((freq, pIdx) => {
                const osc = this.ctx.createOscillator();
                const gain = this.ctx.createGain();
                osc.type = pIdx === 0 ? 'triangle' : 'sine';
                osc.frequency.setValueAtTime(freq, t);
                gain.gain.setValueAtTime(pIdx === 0 ? 0.14 : 0.07, t);
                gain.gain.exponentialRampToValueAtTime(0.008, t + 0.18);
                osc.connect(gain);
                gain.connect(this.ctx.destination);
                osc.start(t);
                osc.stop(t + 0.19);
            });
        }
    }

    playWorryProjectile() {
        if (!this.enabled) return;
        this.init();
        if (!this.ctx) return;

        const now = this.ctx.currentTime;
        const osc = this.ctx.createOscillator();
        const gain = this.ctx.createGain();
        osc.type = 'sine';
        osc.frequency.setValueAtTime(520, now);
        osc.frequency.exponentialRampToValueAtTime(280, now + 0.16);
        gain.gain.setValueAtTime(0.12, now);
        gain.gain.exponentialRampToValueAtTime(0.01, now + 0.17);
        osc.connect(gain);
        gain.connect(this.ctx.destination);
        osc.start(now);
        osc.stop(now + 0.18);
    }
}

const sfx = new RetroSoundEngine();
