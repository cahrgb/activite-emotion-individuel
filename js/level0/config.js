/***********************************************************************
 * CONFIGURATION DU HUB CENTRAL 3D — ÉCOLE, CASIERS, CORRIDORS & SECRETS
 ***********************************************************************/

// Plan 22x16 (décalage +6 en X par rapport à l'ancienne carte 16x16) :
// - Rows 0..5   : Corridor Nord vers la Cour de Récré (N3) + Salle Cachée #2 (Méga-Canon, Rows 3..4, Cols 10..12)
// - Row 6       : Mur Nord du Hub — Aperçu Gymnase (1..2), Mon casier (col 6: 9 -> 18), Porte Cour (cols 7..8)
// - Rows 7..12  : Corridor Ouest Gymnase (N2) + Salle Cachée #1 (Mitraillette, Row 11) | Hub Central | Classe 104 (N1)
// - Row 13      : Façade de briques ÉCOLE + Double porte vitrée battante (cols 7..8)
// - Rows 14..16 : Cour avant (gazon, arbres, allée béton, trottoir)
// - Rows 17..21 : Rue asphaltée + Autobus scolaire 3D
const MORNING_MAP = [
    [16,16,16,16,16,16,16,15,15,16,16,16,16,16,16,16], // Row 0  : Sortie Cour de Récré (15) + Cadre brique (16)
    [ 7, 7, 7, 7, 7, 7, 7, 0, 0, 7, 7, 7, 7, 7, 7, 7], // Row 1  : Corridor Cour
    [ 7, 7, 7, 7, 7, 7, 7, 0, 0, 7,14,14,14, 7, 7, 7], // Row 2  : Mur Nord Salle Cachée #2
    [ 7, 7, 7, 7, 7, 7, 7, 0, 0,13, 0, 0, 0,14, 7, 7], // Row 3  : Panneau Secret #2 (13 -> 0) + Salle Cachée #2
    [ 7, 7, 7, 7, 7, 7, 7, 0, 0, 7, 0, 0, 0,14, 7, 7], // Row 4  : Salle Cachée #2 (Méga-Canon)
    [ 7, 7, 7, 7, 7, 7, 7, 0, 0, 7,14,14,14, 7, 7, 7], // Row 5  : Mur Sud Salle Cachée #2
    [ 7, 5, 5, 7, 7, 8, 9, 0, 0, 8, 8, 7, 7, 7, 7, 7], // Row 6  : Aperçu Gym (5) + Mon casier (9->18) + Porte Cour (7..8)
    [ 7, 0, 0, 7, 7, 0, 0, 0, 0, 0, 0, 7,19,19,19, 7], // Row 7  : Vestibule Gym (1..2) + Hub + Mur Classe (19)
    [ 7, 0, 0, 7, 2, 0, 0, 0, 0, 0, 0,11, 0, 0,19, 7], // Row 8  : Plaque GYMNASE (2) + Hub + Plaque CLASSE (11)
    [ 7, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0,19, 7], // Row 9  : Corridor Gym (1..4) + Hub + Porte Classe (11)
    [ 7, 8, 6, 8, 7, 0, 0, 0, 0, 0, 0, 7,19,19,19, 7], // Row 10 : Casier fissuré Secret #1 (6 -> 0) + Mur Classe
    [ 7,14, 0, 0,14, 0, 0, 0, 0, 0, 0, 8, 7, 7, 7, 7], // Row 11 : Salle Cachée #1 (Mitraillette) + Casiers
    [ 7,14,14,14, 7, 0, 0, 0, 0, 0, 0, 7, 7, 7, 7, 7], // Row 12 : Mur Sud Salle Cachée #1 + Hall d'entrée
    [ 1, 3, 1, 3, 1, 1,12, 0, 0,12, 1, 1, 3, 1, 3, 1], // Row 13 : Façade ÉCOLE + Double porte battante 3D (7,8)
    [ 4, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 4], // Row 14 : Gazon + Arbres + Allée
    [ 4, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 4], // Row 15 : Gazon + Arbres + Allée
    [ 4, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 4], // Row 16 : Trottoir en béton
    [ 4, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 4], // Row 17 : Rue + Autobus 3D
    [ 4, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 4], // Row 18 : Rue + Autobus 3D
    [ 4, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 4], // Row 19 : Rue voie sud
    [ 4, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 4], // Row 20 : Rue voie sud
    [ 4, 4, 4, 4, 4, 4, 4, 4, 4, 4, 4, 4, 4, 4, 4, 4]  // Row 21 : Autre côté de la rue
];

// Élèves 3D animés + Arbres sur le gazon + Chauffeur d'autobus 3D (décalés de +6 en X)
const MORNING_PROPS = [
    { type: 'prop', propId: 'bus_driver', x: 18.04, y: 7.45, scale: 0.56 },

    { type: 'prop', propId: 'school_tree', x: 14.8, y: 3.0, scale: 1.15 },
    { type: 'prop', propId: 'school_tree', x: 15.7, y: 4.8, scale: 1.05 },
    { type: 'prop', propId: 'school_tree', x: 14.6, y: 5.5, scale: 0.98 },
    { type: 'prop', propId: 'school_tree', x: 14.8, y: 12.8, scale: 1.18 },
    { type: 'prop', propId: 'school_tree', x: 15.7, y: 11.2, scale: 1.06 },
    { type: 'prop', propId: 'school_tree', x: 14.6, y: 10.6, scale: 1.00 },

    { type: 'prop', propId: 'walking_student', isBusRider: true, seatX: 17.30, seatY: 7.98, x: 17.30, y: 12.98, exitDelay: 0.0,  busState: 'seated', exitTimer: 0, onDesk: true, deskHeight: 0.20, scale: 0.50, corridorY: 6.8, walkSpeed: 1.15, shirtColor: '#3b82f6', packColor: '#ef4444', hairColor: '#451a03' },
    { type: 'prop', propId: 'walking_student', isBusRider: true, seatX: 18.12, seatY: 7.98, x: 18.12, y: 12.98, exitDelay: 0.55, busState: 'seated', exitTimer: 0, onDesk: true, deskHeight: 0.20, scale: 0.50, corridorY: 8.9, walkSpeed: 1.12, shirtColor: '#ec4899', packColor: '#facc15', hairColor: '#1e1b4b' },
    { type: 'prop', propId: 'walking_student', isBusRider: true, seatX: 18.12, seatY: 8.62, x: 18.12, y: 13.62, exitDelay: 1.15, busState: 'seated', exitTimer: 0, onDesk: true, deskHeight: 0.20, scale: 0.50, corridorY: 7.2, walkSpeed: 1.08, shirtColor: '#10b981', packColor: '#3b82f6', hairColor: '#78350f' },

    { type: 'prop', propId: 'walking_student', x: 15.2, y: 8.4, startX: 15.2, startY: 8.4, corridorY: 9.2, walkSpeed: 0.95, shirtColor: '#f97316', packColor: '#0f172a', hairColor: '#451a03', scale: 0.58 },
    { type: 'prop', propId: 'walking_student', x: 14.1, y: 7.7, startX: 14.1, startY: 7.7, corridorY: 7.2, walkSpeed: 1.10, shirtColor: '#8b5cf6', packColor: '#22c55e', hairColor: '#713f12', scale: 0.60 },
    { type: 'prop', propId: 'walking_student', x: 12.2, y: 8.3, startX: 12.2, startY: 8.3, corridorY: 8.8, walkSpeed: 0.92, shirtColor: '#06b6d4', packColor: '#f43f5e', hairColor: '#1e293b', scale: 0.59 },
    { type: 'prop', propId: 'walking_student', x: 9.8,  y: 6.7, startX: 9.8,  startY: 6.7, corridorY: 6.5, walkSpeed: 1.05, shirtColor: '#eab308', packColor: '#3b82f6', hairColor: '#78350f', scale: 0.58 }
];

// Stations du Hub : Bus, Casier, Portes des 3 Niveaux, Portes Secrètes & Armes cachées
const MORNING_STATIONS = [
    {
        id: 'bus_exit_arrow',
        type: 'prop',
        propId: 'bus_exit_arrow',
        x: 17.15,
        y: 7.26,
        onDesk: false,
        scale: 0.42,
        interactDist: 0,
        mapColor: '#facc15',
        emoji: '➡️',
        shortName: 'Sortie'
    },
    {
        id: 'my_locker',
        type: 'prop',
        propId: 'my_locker',
        x: 7.55,
        y: 6.5,
        onDesk: false,
        scale: 0.65,
        interactDist: 2.0,
        mapColor: '#22d3ee',
        emoji: '🔐',
        shortName: 'Mon casier'
    },
    {
        id: 'classroom_entry',
        type: 'prop',
        propId: 'classroom_entry',
        x: 9.5,
        y: 11.45,
        onDesk: false,
        scale: 0.65,
        interactDist: 2.0,
        mapColor: '#22c55e',
        emoji: '🏫',
        shortName: 'Classe (N1)'
    },
    {
        id: 'gym_gate',
        type: 'prop',
        propId: 'gym_gate',
        x: 9.5,
        y: 5.35,
        onDesk: false,
        scale: 0.62,
        interactDist: 1.75,
        mapColor: '#f97316',
        emoji: '🔒',
        shortName: 'Gymnase (N2)'
    },
    {
        id: 'gym_entry',
        type: 'prop',
        propId: 'gym_entry',
        x: 7.55,
        y: 2.0,
        onDesk: false,
        scale: 0.65,
        interactDist: 1.9,
        mapColor: '#fb923c',
        emoji: '🏀',
        shortName: 'Gymnase (N2)'
    },
    {
        id: 'secret_wall_gym',
        type: 'prop',
        propId: 'secret_wall_hint',
        x: 9.5,
        y: 2.5,
        onDesk: false,
        scale: 0.35,
        interactDist: 1.55,
        mapColor: '#2563eb',
        emoji: '',
        shortName: 'Casier fissuré'
    },
    {
        id: 'pickup_smg',
        type: 'prop',
        propId: 'pickup_smg',
        x: 11.5,
        y: 3.0,
        onDesk: false,
        scale: 0.66,
        interactDist: 1.7,
        mapColor: '#f59e0b',
        emoji: '⚡',
        shortName: 'Mitraillette'
    },
    {
        id: 'courtyard_gate',
        type: 'prop',
        propId: 'courtyard_gate',
        x: 7.35,
        y: 8.0,
        onDesk: false,
        scale: 0.62,
        interactDist: 1.85,
        mapColor: '#38bdf8',
        emoji: '🔒',
        shortName: 'Cour (N3)'
    },
    {
        id: 'courtyard_jump_hint',
        type: 'prop',
        propId: 'courtyard_jump_hint',
        x: 2.75,
        y: 8.0,
        onDesk: true,
        deskHeight: 0.30,
        scale: 0.62,
        interactDist: 0,
        mapColor: '#facc15',
        emoji: '⬆️',
        shortName: 'Saut [Espace]'
    },
    {
        id: 'courtyard_entry',
        type: 'prop',
        propId: 'courtyard_entry',
        x: 1.65,
        y: 8.0,
        onDesk: false,
        scale: 0.65,
        interactDist: 1.15,
        mapColor: '#38bdf8',
        emoji: '🌳',
        shortName: 'Cour (N3)'
    },
    {
        id: 'secret_wall_courtyard',
        type: 'prop',
        propId: 'secret_wall_hint',
        x: 3.5,
        y: 8.5,
        onDesk: false,
        scale: 0.35,
        interactDist: 1.55,
        mapColor: '#64748b',
        emoji: '',
        shortName: 'Panneau secret'
    },
    {
        id: 'pickup_cannon',
        type: 'prop',
        propId: 'pickup_cannon',
        x: 3.8,
        y: 11.5,
        onDesk: false,
        scale: 0.70,
        interactDist: 1.7,
        mapColor: '#ef4444',
        emoji: '🌊',
        shortName: 'Méga-Canon'
    }
];

const MORNING_ROUNDS_CONFIG = {
    1: {
        badgeText: '🚌 ARRIVÉE',
        badgeClass: 'bg-sky-800 text-sky-100 border border-sky-400 px-2 py-0.5 rounded font-pixel text-[9px] sm:text-[10px] tracking-wider shadow whitespace-nowrap',
        barClass: 'h-full bg-gradient-to-r from-sky-500 to-cyan-400 transition-all duration-300',
        shortName: 'Arrivée à l\'école',
        isBossRound: false,
        scenarioIndices: [],
        positions: [],
        startToast: '🚌 Va jusqu\'à ton casier !'
    }
};

// --- Données du questionnaire d'accueil à la sortie de l'autobus ---
const MORNING_MOODS = [
    { id: 'calme',  emoji: '😌', label: 'Calme',             heat: 0,  tempLabel: '20°C', colorClass: 'border-emerald-400 bg-emerald-950/70 text-emerald-200' },
    { id: 'stresse',emoji: '😟', label: 'Un peu stressé',    heat: 10, tempLabel: '28°C', colorClass: 'border-amber-400 bg-amber-950/70 text-amber-200' },
    { id: 'tendu',  emoji: '😤', label: 'Tendu / agacé',     heat: 20, tempLabel: '36°C', colorClass: 'border-orange-400 bg-orange-950/70 text-orange-200' },
    { id: 'fache',  emoji: '😡', label: 'Déjà sur les nerfs',heat: 30, tempLabel: '44°C', colorClass: 'border-red-400 bg-red-950/70 text-red-200' }
];

const MORNING_WORRIES = [
    { id: 'heart',   text: '💓 Cœur qui bat vite' },
    { id: 'stomach', text: '🤢 Mal au ventre' },
    { id: 'noise',   text: '🔊 Trop de bruit dans le bus' },
    { id: 'tired',   text: '😴 Fatigué ce matin' },
    { id: 'exam',    text: '📝 Peur de me tromper' },
    { id: 'tease',   text: '🗣️ Peur de me faire niaiser' },
    { id: 'enter',   text: '🚪 Pas envie de rentrer' },
    { id: 'full',    text: '🤯 Tête déjà pleine' }
];

const DEFAULT_MORNING_TAGS = [
    '🔊 Trop de bruit dans le couloir...',
    '💓 Cœur qui bat vite...',
    '📝 Peur de la journée...',
    '🤯 Trop de monde autour...'
];

function openMorningCheckinModal() {
    const modal = document.getElementById('morningCheckinModal');
    if (!modal) return;
    pauseForModal();
    renderMorningCheckinOptions();
    modal.classList.remove('hidden');
}

function renderMorningCheckinOptions() {
    const moodsContainer = document.getElementById('morningMoodGrid');
    const worriesContainer = document.getElementById('morningWorryGrid');
    if (!moodsContainer || !worriesContainer) return;

    moodsContainer.innerHTML = MORNING_MOODS.map((m) => {
        const selected = gameState.morningIntro.selectedMood === m.id;
        return `
            <button type="button" onclick="selectMorningMood('${m.id}')"
                data-mood="${m.id}" aria-pressed="${selected}"
                class="morning-mood-card rounded-xl p-2 sm:p-2.5 flex flex-col items-center justify-center gap-1 ${selected ? 'is-selected' : ''}">
                <span class="text-2xl sm:text-3xl leading-none">${m.emoji}</span>
                <span class="text-base sm:text-lg font-bold leading-tight">${m.label}</span>
                <span class="font-pixel text-[9px] sm:text-[10px] px-2 py-0.5 rounded-full bg-black/40 border border-white/15">${m.tempLabel}</span>
            </button>
        `;
    }).join('');

    worriesContainer.innerHTML = MORNING_WORRIES.map((w) => {
        const selected = gameState.morningIntro.selectedWorries.includes(w.id);
        return `
            <button type="button" onclick="toggleMorningWorry('${w.id}')"
                aria-pressed="${selected}"
                class="morning-worry-chip px-2.5 py-1 rounded-lg text-sm sm:text-base font-semibold leading-tight ${selected ? 'is-selected' : ''}">
                ${w.text}
            </button>
        `;
    }).join('');

    updateMorningGauge();

    const confirmBtn = document.getElementById('morningCheckinConfirmBtn');
    if (confirmBtn) {
        const hasMood = Boolean(gameState.morningIntro.selectedMood);
        confirmBtn.disabled = !hasMood;
        confirmBtn.classList.toggle('opacity-50', !hasMood);
        confirmBtn.classList.toggle('cursor-not-allowed', !hasMood);
    }
}

function updateMorningGauge() {
    const marker = document.getElementById('morningGaugeMarker');
    const tempText = document.getElementById('morningGaugeTempText');
    if (!marker || !tempText) return;

    const mi = gameState.morningIntro;
    const extraWorryHeat = Math.min(12, mi.selectedWorries.length * 3);
    const totalHeat = Math.min(45, (mi.initialHeat || 0) + extraWorryHeat);
    const celsius = Math.round(20 + totalHeat * 0.8);
    const markerX = 16 + (totalHeat / 100) * 148;

    marker.style.transform = `translateX(${markerX.toFixed(1)}px)`;
    tempText.textContent = `${celsius}°C`;

    let fill = '#67e8f9';
    if (totalHeat >= 30) fill = '#fca5a5';
    else if (totalHeat >= 20) fill = '#fdba74';
    else if (totalHeat >= 10) fill = '#fde68a';
    tempText.setAttribute('fill', fill);
}

window.selectMorningMood = function(moodId) {
    const mood = MORNING_MOODS.find(m => m.id === moodId) || MORNING_MOODS[0];
    gameState.morningIntro.selectedMood = mood.id;
    gameState.morningIntro.initialHeat = mood.heat;
    sfx.init();
    sfx.playSensoryPop();
    renderMorningCheckinOptions();
};

window.toggleMorningWorry = function(worryId) {
    const list = gameState.morningIntro.selectedWorries;
    const idx = list.indexOf(worryId);
    if (idx >= 0) list.splice(idx, 1);
    else list.push(worryId);
    sfx.init();
    sfx.playSensoryPop();
    renderMorningCheckinOptions();
};

window.confirmMorningCheckin = function() {
    if (!gameState.morningIntro.selectedMood) return;
    sfx.init();
    sfx.playCardPickup();
    const modal = document.getElementById('morningCheckinModal');
    if (modal) modal.classList.add('hidden');

    const mi = gameState.morningIntro;
    mi.checkinDone = true;
    mi.busRideActive = true;
    mi.busRideElapsed = 0;
    mi.busStopped = false;
    mi.busOffsetY = 5.0;
    mi.busDoorOpen = 0;
    mi.standUpProgress = 0;
    mi.busRideBob = 0;
    mi.exitedBus = false;

    // Appliquer la température initiale choisie
    const extraWorryHeat = Math.min(12, mi.selectedWorries.length * 3);
    gameState.overheat = Math.min(45, (mi.initialHeat || 0) + extraWorryHeat);

    updateMorningOverwhelmOverlay();
    updateHUD();
    resumeGameplayAndCapture();
};

function updateMorningOverwhelmOverlay() {
    const overlay = document.getElementById('morningOverwhelmOverlay');
    if (!overlay) return;

    const isPrologue = gameState.activeLevelId === 0 && !gameState.morningIntro.completed && gameState.morningIntro.checkinDone && !gameState.morningIntro.busRideActive;
    const isClassroomArrival = gameState.activeLevelId === 1 && gameState.currentRound === 1 && !gameState.hasWaterGun;

    if (!isPrologue && !isClassroomArrival) {
        overlay.classList.add('hidden');
        return;
    }

    overlay.classList.remove('hidden');

    // Construire la liste des 4 phrases à afficher autour de l'écran
    const chosenTexts = gameState.morningIntro.selectedWorries
        .map(id => MORNING_WORRIES.find(w => w.id === id)?.text)
        .filter(Boolean);
    const displayTexts = [];
    for (let i = 0; i < 4; i++) {
        displayTexts.push(chosenTexts[i] || DEFAULT_MORNING_TAGS[i]);
    }

    // Intensité : monte progressivement dans le corridor (0..1), puis forte (1.0) en arrivant en classe sans fusil
    const intensity = isClassroomArrival ? 1.0 : gameState.morningIntro.progress;
    const thresholds = [0.12, 0.35, 0.58, 0.78];
    const tags = overlay.querySelectorAll('.morning-tag');

    tags.forEach((tag, idx) => {
        tag.textContent = displayTexts[idx % displayTexts.length];
        const visible = intensity >= thresholds[idx];
        tag.style.opacity = visible ? (isClassroomArrival ? '0.92' : '0.82') : '0';
        tag.style.transform = visible ? 'scale(1)' : 'scale(0.88)';
    });
}

// --- Enregistrement du Prologue : Niveau 0 ---
LEVELS[0] = {
    id: 0,
    isPrologue: true,
    name: "Arrivée à l'école",
    shortBadge: '🚌 MATIN',
    headerTitle: "HYDRO-DOOM : Arrivée à l'école (Autobus → Casier)",
    enemyNounPlural: 'CASIER',
    enemyNounSingular: 'Casier',
    enemyIconR1: '🚌',
    enemyIconR2: '🚌',
    cardButtonLabel: '🃏 Carte Bug',
    cardModalBadge: '🃏 CARTE',
    bossName: '',
    bossIntro: { subtitle: '', title: '', accent: '#38bdf8', glow: 'rgba(56,189,248,0.5)' },
    bossBarLabel: '',
    bossEnragedBarLabel: '',
    bossVictoryLine: '',
    bossEnemyLabel: '',
    bossEnragedEnemyLabel: '',
    bossThought: '',
    bossColor: '#38bdf8',
    bossProjectileLabel: '',
    bossInternalDamage: 0,
    bossAuraType: 'blue',
    hasLizard: false,
    hasSensory: false,
    hasBasketballs: false,
    bossAttackMode: 'sheets',
    bossSoundType: 'horn',
    bossShortName: '',
    enrageSpawnsMinions: false,
    hasKnockdownStats: false,
    requiresIntroModal: false,
    toolsVictoryLabel: '',
    gameOverTip: '',
    map: MORNING_MAP,
    scenarios: [],
    roundsConfig: MORNING_ROUNDS_CONFIG,
    props: MORNING_PROPS,
    stations: MORNING_STATIONS,
    playerStart: { x: 17.71, y: 13.75, dirX: 0, dirY: -1, planeX: -0.66, planeY: 0 },
    safeZone: null,
    isWalkableTile: () => false,
    getExtraBoxes: () => buildLevel0ExtraBoxes(),
    getExtraDoors: () => buildLevel0SwingingDoors(),
    isBlockedByExtraBoxes: (nx, ny, margin = 0.24, ignoreJumpable = false) => {
        const boxes = buildLevel0ExtraBoxes();
        for (let i = 0; i < boxes.length; i++) {
            const b = boxes[i];
            if (b.noCollision) continue;
            if (ignoreJumpable && b.jumpable) continue;
            const m = b.isBusBox ? Math.min(margin, 0.15) : margin;
            if (nx + m > b.minX && nx - m < b.maxX && ny + m > b.minY && ny - m < b.maxY) {
                return true;
            }
        }
        return false;
    },
    wallTextures: null,
    deskConfig: null,
    spriteDrawers: null,
    buildTextures: () => buildMorningTextures(),
    drawProp: (c, propId, phase, ent) => drawMorningProp(c, propId, phase, ent),
    renderBackdrop: (c, w, h, horizonY, heatTint, bossProx) => renderMorningBackdrop(c, w, h, horizonY, heatTint, bossProx),
    renderFloorDecals: (c, horizonY, heatTint, bossProx) => renderMorningFloorDecals(c, horizonY, heatTint, bossProx),
    renderForegroundHUD: (w, h) => renderMorningForegroundHUD(w, h),
    renderMiniMapBase: (mCtx, mw, mh, tile) => renderMorningMiniMapBase(mCtx, mw, mh, tile),
    updateStations: (dt) => updateMorningPrologue(dt),
    resetStations: () => resetMorningStations(),
    resetStationsBetweenRounds: () => {},
    isStationVisible: (stObj) => {
        const mi = gameState.morningIntro;
        const unlocked2 = typeof isLevelUnlocked === 'function' && isLevelUnlocked(2);
        const unlocked3 = typeof isLevelUnlocked === 'function' && isLevelUnlocked(3);
        if (stObj.id === 'bus_exit_arrow') return Boolean(mi.checkinDone && !mi.busRideActive && !mi.exitedBus);
        if (stObj.id === 'my_locker') return !mi.lockerDone;
        if (stObj.id === 'classroom_entry') return Boolean(mi.lockerDone);
        if (stObj.id === 'gym_gate') return Boolean(!unlocked2);
        if (stObj.id === 'gym_entry') return Boolean(unlocked2);
        if (stObj.id === 'courtyard_gate') return Boolean(!unlocked3);
        if (stObj.id === 'courtyard_jump_hint') return Boolean(unlocked3);
        if (stObj.id === 'courtyard_entry') return Boolean(unlocked3);
        if (stObj.id === 'secret_wall_gym' || stObj.id === 'secret_wall_courtyard') return false;
        if (stObj.id === 'pickup_smg') return Boolean(gameState.hubSecrets.gymRoomOpen && !gameState.unlockedWeapons.includes('smg'));
        if (stObj.id === 'pickup_cannon') return Boolean(gameState.hubSecrets.courtyardRoomOpen && !gameState.unlockedWeapons.includes('cannon'));
        return true;
    },
    handleInteract: () => handleMorningInteract(),
    getNearestStation: () => getMorningNearestStation(),
    getStationPromptLabel: (stObj) => getMorningStationPromptLabel(stObj),
    getActiveStationExitPrompt: () => null,
    isPlayerLockedInStation: () => gameState.morningIntro.busRideActive || gameState.morningIntro.busDepartureActive || !gameState.morningIntro.checkinDone,
    isPlayerSafeInStation: () => false,
    canShoot: () => false,
    getLockedMoveHint: () => ''
};
