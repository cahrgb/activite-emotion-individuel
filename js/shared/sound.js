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

    playWaterShot(weaponType = 'pistol') {
        if (!this.enabled) return;
        this.init();
        if (!this.ctx) return;

        const now = this.ctx.currentTime;
        if (weaponType === 'smg') {
            const dur = 0.075;
            const bufferSize = Math.floor(this.ctx.sampleRate * dur);
            const buffer = this.ctx.createBuffer(1, bufferSize, this.ctx.sampleRate);
            const data = buffer.getChannelData(0);
            for (let i = 0; i < bufferSize; i++) {
                data[i] = (Math.random() * 2 - 1) * Math.exp(-i / (bufferSize * 0.42));
            }
            const noise = this.ctx.createBufferSource();
            noise.buffer = buffer;

            const filter = this.ctx.createBiquadFilter();
            filter.type = 'bandpass';
            filter.frequency.setValueAtTime(1350, now);
            filter.frequency.exponentialRampToValueAtTime(580, now + dur);

            const gain = this.ctx.createGain();
            gain.gain.setValueAtTime(0.24, now);
            gain.gain.exponentialRampToValueAtTime(0.01, now + dur);

            noise.connect(filter);
            filter.connect(gain);
            gain.connect(this.ctx.destination);
            noise.start(now);
            return;
        }

        if (weaponType === 'cannon') {
            const dur = 0.38;
            const bufferSize = Math.floor(this.ctx.sampleRate * dur);
            const buffer = this.ctx.createBuffer(1, bufferSize, this.ctx.sampleRate);
            const data = buffer.getChannelData(0);
            for (let i = 0; i < bufferSize; i++) {
                const env = Math.pow(1 - i / bufferSize, 1.35);
                data[i] = (Math.random() * 2 - 1) * env;
            }

            // 1. Grondement hydraulique grave (jet massif à haute pression)
            const roarNoise = this.ctx.createBufferSource();
            roarNoise.buffer = buffer;
            const roarFilter = this.ctx.createBiquadFilter();
            roarFilter.type = 'lowpass';
            roarFilter.frequency.setValueAtTime(1450, now);
            roarFilter.frequency.exponentialRampToValueAtTime(220, now + dur);
            const roarGain = this.ctx.createGain();
            roarGain.gain.setValueAtTime(0.42, now);
            roarGain.gain.exponentialRampToValueAtTime(0.01, now + dur);
            roarNoise.connect(roarFilter);
            roarFilter.connect(roarGain);
            roarGain.connect(this.ctx.destination);
            roarNoise.start(now);

            // 2. Jet d'eau pressurisé sifflant (bandpass descendant)
            const sprayNoise = this.ctx.createBufferSource();
            sprayNoise.buffer = buffer;
            const sprayFilter = this.ctx.createBiquadFilter();
            sprayFilter.type = 'bandpass';
            sprayFilter.Q.setValueAtTime(1.6, now);
            sprayFilter.frequency.setValueAtTime(2100, now);
            sprayFilter.frequency.exponentialRampToValueAtTime(420, now + dur * 0.85);
            const sprayGain = this.ctx.createGain();
            sprayGain.gain.setValueAtTime(0.28, now);
            sprayGain.gain.exponentialRampToValueAtTime(0.01, now + dur * 0.85);
            sprayNoise.connect(sprayFilter);
            sprayFilter.connect(sprayGain);
            sprayGain.connect(this.ctx.destination);
            sprayNoise.start(now);

            // 3. Impact sub-bass profond (boum de canon)
            const subOsc = this.ctx.createOscillator();
            const subGain = this.ctx.createGain();
            subOsc.type = 'sine';
            subOsc.frequency.setValueAtTime(155, now);
            subOsc.frequency.exponentialRampToValueAtTime(34, now + 0.32);
            subGain.gain.setValueAtTime(0.44, now);
            subGain.gain.exponentialRampToValueAtTime(0.008, now + 0.34);
            subOsc.connect(subGain);
            subGain.connect(this.ctx.destination);
            subOsc.start(now);
            subOsc.stop(now + 0.35);

            // 4. Claquement initial percutant
            const punchOsc = this.ctx.createOscillator();
            const punchGain = this.ctx.createGain();
            punchOsc.type = 'sawtooth';
            punchOsc.frequency.setValueAtTime(290, now);
            punchOsc.frequency.exponentialRampToValueAtTime(64, now + 0.14);
            punchGain.gain.setValueAtTime(0.24, now);
            punchGain.gain.exponentialRampToValueAtTime(0.008, now + 0.16);
            punchOsc.connect(punchGain);
            punchGain.connect(this.ctx.destination);
            punchOsc.start(now);
            punchOsc.stop(now + 0.17);

            // 5. Souffle de vapeur des pistons latéraux juste après le tir
            const hissDur = 0.14;
            const hissLen = Math.floor(this.ctx.sampleRate * hissDur);
            const hissBuf = this.ctx.createBuffer(1, hissLen, this.ctx.sampleRate);
            const hissData = hissBuf.getChannelData(0);
            for (let i = 0; i < hissLen; i++) {
                hissData[i] = (Math.random() * 2 - 1) * Math.sin((i / hissLen) * Math.PI);
            }
            const hissSrc = this.ctx.createBufferSource();
            hissSrc.buffer = hissBuf;
            const hissFilter = this.ctx.createBiquadFilter();
            hissFilter.type = 'highpass';
            hissFilter.frequency.setValueAtTime(2600, now + 0.10);
            const hissGain = this.ctx.createGain();
            hissGain.gain.setValueAtTime(0.11, now + 0.10);
            hissGain.gain.exponentialRampToValueAtTime(0.006, now + 0.10 + hissDur);
            hissSrc.connect(hissFilter);
            hissFilter.connect(hissGain);
            hissGain.connect(this.ctx.destination);
            hissSrc.start(now + 0.10);
            return;
        }

        const bufferSize = Math.floor(this.ctx.sampleRate * 0.12);
        const buffer = this.ctx.createBuffer(1, bufferSize, this.ctx.sampleRate);
        const data = buffer.getChannelData(0);
        for (let i = 0; i < bufferSize; i++) {
            data[i] = (Math.random() * 2 - 1) * Math.exp(-i / (bufferSize * 0.45));
        }

        const noise = this.ctx.createBufferSource();
        noise.buffer = buffer;

        const filter = this.ctx.createBiquadFilter();
        filter.type = 'bandpass';
        filter.frequency.setValueAtTime(920, now);
        filter.frequency.exponentialRampToValueAtTime(360, now + 0.12);

        const gain = this.ctx.createGain();
        gain.gain.setValueAtTime(0.22, now);
        gain.gain.exponentialRampToValueAtTime(0.01, now + 0.12);

        noise.connect(filter);
        filter.connect(gain);
        gain.connect(this.ctx.destination);
        noise.start(now);
    }

    playWeaponSwitch() {
        if (!this.enabled) return;
        this.init();
        if (!this.ctx) return;

        const now = this.ctx.currentTime;
        const osc = this.ctx.createOscillator();
        const gain = this.ctx.createGain();
        osc.type = 'triangle';
        osc.frequency.setValueAtTime(320, now);
        osc.frequency.setValueAtTime(540, now + 0.04);
        gain.gain.setValueAtTime(0.16, now);
        gain.gain.exponentialRampToValueAtTime(0.01, now + 0.09);
        osc.connect(gain);
        gain.connect(this.ctx.destination);
        osc.start(now);
        osc.stop(now + 0.095);
    }

    playSecretDiscovered() {
        if (!this.enabled) return;
        this.init();
        if (!this.ctx) return;

        const now = this.ctx.currentTime;
        const notes = [392.0, 493.88, 587.33, 783.99, 987.77];
        notes.forEach((freq, idx) => {
            const t = now + idx * 0.075;
            const osc = this.ctx.createOscillator();
            const gain = this.ctx.createGain();
            osc.type = 'triangle';
            osc.frequency.setValueAtTime(freq, t);
            const dur = idx === notes.length - 1 ? 0.34 : 0.15;
            gain.gain.setValueAtTime(0.18, t);
            gain.gain.exponentialRampToValueAtTime(0.008, t + dur);
            osc.connect(gain);
            gain.connect(this.ctx.destination);
            osc.start(t);
            osc.stop(t + dur + 0.02);
        });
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

    playJump() {
        if (!this.enabled) return;
        this.init();
        if (!this.ctx) return;

        const now = this.ctx.currentTime;
        const osc = this.ctx.createOscillator();
        const gain = this.ctx.createGain();
        osc.type = 'triangle';
        osc.frequency.setValueAtTime(210, now);
        osc.frequency.exponentialRampToValueAtTime(430, now + 0.12);
        gain.gain.setValueAtTime(0.14, now);
        gain.gain.exponentialRampToValueAtTime(0.01, now + 0.13);
        osc.connect(gain);
        gain.connect(this.ctx.destination);
        osc.start(now);
        osc.stop(now + 0.14);
    }

    playJumpDodge() {
        if (!this.enabled) return;
        this.init();
        if (!this.ctx) return;

        const now = this.ctx.currentTime;
        const osc = this.ctx.createOscillator();
        const gain = this.ctx.createGain();
        osc.type = 'sine';
        osc.frequency.setValueAtTime(660, now);
        osc.frequency.exponentialRampToValueAtTime(990, now + 0.10);
        gain.gain.setValueAtTime(0.11, now);
        gain.gain.exponentialRampToValueAtTime(0.01, now + 0.11);
        osc.connect(gain);
        gain.connect(this.ctx.destination);
        osc.start(now);
        osc.stop(now + 0.12);
    }

    playBellWave(isHeavy = false) {
        if (!this.enabled) return;
        this.init();
        if (!this.ctx) return;

        const now = this.ctx.currentTime;
        const dur = isHeavy ? 0.38 : 0.24;

        // Grondement d'onde sonore au sol
        const subOsc = this.ctx.createOscillator();
        const subGain = this.ctx.createGain();
        subOsc.type = isHeavy ? 'sawtooth' : 'triangle';
        subOsc.frequency.setValueAtTime(isHeavy ? 150 : 210, now);
        subOsc.frequency.exponentialRampToValueAtTime(isHeavy ? 55 : 95, now + dur);
        subGain.gain.setValueAtTime(isHeavy ? 0.20 : 0.13, now);
        subGain.gain.exponentialRampToValueAtTime(0.008, now + dur);
        subOsc.connect(subGain);
        subGain.connect(this.ctx.destination);
        subOsc.start(now);
        subOsc.stop(now + dur + 0.02);

        // Harmonique métallique de cloche
        const bellOsc = this.ctx.createOscillator();
        const bellGain = this.ctx.createGain();
        bellOsc.type = 'sine';
        bellOsc.frequency.setValueAtTime(isHeavy ? 780 : 1040, now);
        bellOsc.frequency.exponentialRampToValueAtTime(isHeavy ? 520 : 760, now + dur * 0.85);
        bellGain.gain.setValueAtTime(isHeavy ? 0.11 : 0.08, now);
        bellGain.gain.exponentialRampToValueAtTime(0.005, now + dur * 0.85);
        bellOsc.connect(bellGain);
        bellGain.connect(this.ctx.destination);
        bellOsc.start(now);
        bellOsc.stop(now + dur);
    }

    playBasketballThrow() {
        if (!this.enabled) return;
        this.init();
        if (!this.ctx) return;

        const now = this.ctx.currentTime;
        const osc = this.ctx.createOscillator();
        const gain = this.ctx.createGain();
        osc.type = 'triangle';
        osc.frequency.setValueAtTime(180, now);
        osc.frequency.exponentialRampToValueAtTime(340, now + 0.11);
        gain.gain.setValueAtTime(0.16, now);
        gain.gain.exponentialRampToValueAtTime(0.01, now + 0.12);
        osc.connect(gain);
        gain.connect(this.ctx.destination);
        osc.start(now);
        osc.stop(now + 0.12);
    }

    playBallBounce() {
        if (!this.enabled) return;
        this.init();
        if (!this.ctx) return;

        const now = this.ctx.currentTime;
        const osc = this.ctx.createOscillator();
        const gain = this.ctx.createGain();
        osc.type = 'sine';
        osc.frequency.setValueAtTime(240, now);
        osc.frequency.exponentialRampToValueAtTime(110, now + 0.09);
        gain.gain.setValueAtTime(0.18, now);
        gain.gain.exponentialRampToValueAtTime(0.01, now + 0.095);
        osc.connect(gain);
        gain.connect(this.ctx.destination);
        osc.start(now);
        osc.stop(now + 0.10);
    }

    playBasketballHit() {
        if (!this.enabled) return;
        this.init();
        if (!this.ctx) return;

        const now = this.ctx.currentTime;
        const hitOsc = this.ctx.createOscillator();
        const hitGain = this.ctx.createGain();
        hitOsc.type = 'sawtooth';
        hitOsc.frequency.setValueAtTime(190, now);
        hitOsc.frequency.exponentialRampToValueAtTime(75, now + 0.14);
        hitGain.gain.setValueAtTime(0.22, now);
        hitGain.gain.exponentialRampToValueAtTime(0.01, now + 0.16);
        hitOsc.connect(hitGain);
        hitGain.connect(this.ctx.destination);
        hitOsc.start(now);
        hitOsc.stop(now + 0.16);

        const bounceOsc = this.ctx.createOscillator();
        const bounceGain = this.ctx.createGain();
        bounceOsc.type = 'sine';
        bounceOsc.frequency.setValueAtTime(230, now + 0.05);
        bounceOsc.frequency.exponentialRampToValueAtTime(95, now + 0.16);
        bounceGain.gain.setValueAtTime(0.16, now + 0.05);
        bounceGain.gain.exponentialRampToValueAtTime(0.01, now + 0.16);
        bounceOsc.connect(bounceGain);
        bounceGain.connect(this.ctx.destination);
        bounceOsc.start(now + 0.05);
        bounceOsc.stop(now + 0.17);
    }

    playGymWhistle() {
        if (!this.enabled) return;
        this.init();
        if (!this.ctx) return;

        const now = this.ctx.currentTime;
        [0, 0.14].forEach((offset) => {
            const t = now + offset;
            const osc = this.ctx.createOscillator();
            const lfo = this.ctx.createOscillator();
            const lfoGain = this.ctx.createGain();
            const gain = this.ctx.createGain();

            osc.type = 'sine';
            osc.frequency.setValueAtTime(2650, t);

            lfo.type = 'sine';
            lfo.frequency.setValueAtTime(42, t);
            lfoGain.gain.setValueAtTime(140, t);

            lfo.connect(lfoGain);
            lfoGain.connect(osc.frequency);

            gain.gain.setValueAtTime(0.005, t);
            gain.gain.linearRampToValueAtTime(0.13, t + 0.02);
            gain.gain.setValueAtTime(0.12, t + 0.09);
            gain.gain.exponentialRampToValueAtTime(0.005, t + 0.13);

            osc.connect(gain);
            gain.connect(this.ctx.destination);
            osc.start(t);
            lfo.start(t);
            osc.stop(t + 0.14);
            lfo.stop(t + 0.14);
        });
    }

    playBossIntroZoom() {
        if (!this.enabled) return;
        this.init();
        if (!this.ctx) return;

        const now = this.ctx.currentTime;

        // Basse montante dramatique pendant le travelling vers le boss
        const droneOsc = this.ctx.createOscillator();
        const droneFilter = this.ctx.createBiquadFilter();
        const droneGain = this.ctx.createGain();
        droneOsc.type = 'sawtooth';
        droneOsc.frequency.setValueAtTime(65, now);
        droneOsc.frequency.exponentialRampToValueAtTime(146.83, now + 0.85);

        droneFilter.type = 'lowpass';
        droneFilter.frequency.setValueAtTime(180, now);
        droneFilter.frequency.exponentialRampToValueAtTime(520, now + 0.85);

        droneGain.gain.setValueAtTime(0.01, now);
        droneGain.gain.linearRampToValueAtTime(0.14, now + 0.25);
        droneGain.gain.exponentialRampToValueAtTime(0.01, now + 0.88);

        droneOsc.connect(droneFilter);
        droneFilter.connect(droneGain);
        droneGain.connect(this.ctx.destination);
        droneOsc.start(now);
        droneOsc.stop(now + 0.90);

        // Souffle cinématique filtré
        const swoopLen = Math.floor(this.ctx.sampleRate * 0.80);
        const swoopBuf = this.ctx.createBuffer(1, swoopLen, this.ctx.sampleRate);
        const swoopData = swoopBuf.getChannelData(0);
        for (let i = 0; i < swoopLen; i++) {
            const env = Math.sin((i / swoopLen) * Math.PI);
            swoopData[i] = (Math.random() * 2 - 1) * env;
        }
        const swoopSrc = this.ctx.createBufferSource();
        swoopSrc.buffer = swoopBuf;
        const swoopFilter = this.ctx.createBiquadFilter();
        swoopFilter.type = 'bandpass';
        swoopFilter.frequency.setValueAtTime(320, now);
        swoopFilter.frequency.exponentialRampToValueAtTime(1250, now + 0.78);
        swoopFilter.Q.setValueAtTime(1.8, now);
        const swoopGain = this.ctx.createGain();
        swoopGain.gain.setValueAtTime(0.12, now);
        swoopGain.gain.exponentialRampToValueAtTime(0.008, now + 0.80);

        swoopSrc.connect(swoopFilter);
        swoopFilter.connect(swoopGain);
        swoopGain.connect(this.ctx.destination);
        swoopSrc.start(now);
    }

    playBossTitleSting() {
        if (!this.enabled) return;
        this.init();
        if (!this.ctx) return;

        const now = this.ctx.currentTime;

        // Coup de timbale grave à l'apparition du nom
        const thumpOsc = this.ctx.createOscillator();
        const thumpGain = this.ctx.createGain();
        thumpOsc.type = 'sine';
        thumpOsc.frequency.setValueAtTime(120, now);
        thumpOsc.frequency.exponentialRampToValueAtTime(44, now + 0.36);
        thumpGain.gain.setValueAtTime(0.32, now);
        thumpGain.gain.exponentialRampToValueAtTime(0.008, now + 0.42);
        thumpOsc.connect(thumpGain);
        thumpGain.connect(this.ctx.destination);
        thumpOsc.start(now);
        thumpOsc.stop(now + 0.44);

        // Accord de cuivres mineur dramatique style Zelda (D3, F3, A3, D4)
        [146.83, 174.61, 220.0, 293.66].forEach((freq, idx) => {
            const osc = this.ctx.createOscillator();
            const filter = this.ctx.createBiquadFilter();
            const gain = this.ctx.createGain();

            osc.type = 'sawtooth';
            osc.frequency.setValueAtTime(freq, now);

            filter.type = 'lowpass';
            filter.frequency.setValueAtTime(1750, now);
            filter.frequency.exponentialRampToValueAtTime(420, now + 1.15);

            const peak = idx === 0 ? 0.13 : 0.085;
            gain.gain.setValueAtTime(0.008, now);
            gain.gain.linearRampToValueAtTime(peak, now + 0.035);
            gain.gain.exponentialRampToValueAtTime(0.006, now + 1.15);

            osc.connect(filter);
            filter.connect(gain);
            gain.connect(this.ctx.destination);
            osc.start(now);
            osc.stop(now + 1.18);
        });
    }
}

const sfx = new RetroSoundEngine();
