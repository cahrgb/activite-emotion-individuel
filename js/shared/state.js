// --- Registre des niveaux et accesseurs globaux ---
const TEX_SIZE = 64;
const LEVELS = {};

// --- Registre des armes à eau (puissance vs montée de colère) ---
const WEAPON_ORDER = ['pistol', 'smg', 'cannon'];
const WEAPONS = {
    pistol: {
        id: 'pistol',
        order: 0,
        name: 'Pistolet à eau',
        shortName: 'Pistolet',
        emoji: '🔫',
        fireIntervalMs: 280,
        bugDamage: 10,
        bossDamage: 3.5,
        heatPerShot: 1.4,
        fireRating: '🔥',
        accentColor: '#22d3ee',
        soundType: 'pistol'
    },
    smg: {
        id: 'smg',
        order: 1,
        name: 'Mitraillette à eau',
        shortName: 'Mitraillette',
        emoji: '⚡🔫',
        fireIntervalMs: 105,
        bugDamage: 9,
        bossDamage: 3.2,
        heatPerShot: 1.5,
        fireRating: '🔥🔥',
        accentColor: '#f59e0b',
        soundType: 'smg'
    },
    cannon: {
        id: 'cannon',
        order: 2,
        name: 'Méga-Canon à eau',
        shortName: 'Méga-Canon',
        emoji: '🌊💥',
        fireIntervalMs: 380,
        bugDamage: 32,
        bossDamage: 11.5,
        heatPerShot: 8.0,
        fireRating: '🔥🔥🔥',
        accentColor: '#ef4444',
        soundType: 'cannon'
    }
};

function getActiveWeapon() {
    return WEAPONS[gameState.activeWeaponId] || WEAPONS.pistol;
}

function getActiveLevel() {
    return LEVELS[gameState.activeLevelId] || LEVELS[1];
}

function getActiveMap() {
    const lvl = getActiveLevel();
    return lvl ? lvl.map : WORLD_MAP;
}

function getActiveRoundsConfig() {
    const lvl = getActiveLevel();
    return lvl ? lvl.roundsConfig : ROUNDS_CONFIG;
}

function getActiveScenarios() {
    const lvl = getActiveLevel();
    return lvl ? lvl.scenarios : BUG_SCENARIOS;
}

function getActiveStations() {
    const lvl = getActiveLevel();
    return lvl ? lvl.stations : CLASSROOM_STATIONS;
}

function getActiveProps() {
    const lvl = getActiveLevel();
    return lvl ? lvl.props : CLASSROOM_PROPS;
}

function getActiveWallTextures() {
    const lvl = getActiveLevel();
    return lvl ? lvl.wallTextures : WALL_TEXTURES;
}

function getActiveDeskConfig() {
    const lvl = getActiveLevel();
    return lvl ? lvl.deskConfig : DESK_CONFIG;
}

function getActiveSpriteDrawers() {
    const lvl = getActiveLevel();
    return lvl ? lvl.spriteDrawers : ENEMY_SPRITE_DRAWERS;
}

// --- État global du jeu ---
const gameState = {
    activeLevelId: 0,
    level3IntroCompleted: false,
    levelCleared: false,
    levelReplayIdle: false,
    exitDoorGraceTimer: 0,
    sessionCompletedLevels: [],
    hasWaterGun: true,
    unlockedWeapons: ['pistol'],
    activeWeaponId: 'pistol',
    weaponSwitchAnim: 0,
    lastWeaponSwitchTime: 0,
    hubSecrets: {
        gymRoomOpen: false,
        courtyardRoomOpen: false
    },
    overwhelmIntroTimer: 0,
    morningIntro: {
        completed: false,
        checkinDone: false,
        busRideActive: false,
        busRideElapsed: 0,
        busRideDuration: 3.8,
        busStopped: false,
        busOffsetY: 5.0,
        busDoorOpen: 0,
        standUpProgress: 0,
        busRideBob: 0,
        exitedBus: false,
        busDepartureActive: false,
        busDepartureElapsed: 0,
        busDepartureDuration: 2.2,
        gameEndingShown: false,
        doorOpen: 0,
        classDoorOpen: 0,
        gymGateOpen: 0,
        gymDoorOpen: 0,
        courtyardGateOpen: 0,
        courtyardDoorOpen: 0,
        schoolDoorSoundPlayed: false,
        classDoorSoundPlayed: false,
        gymGateSoundPlayed: false,
        courtyardGateSoundPlayed: false,
        lockerDone: false,
        courtyardJumpDone: false,
        returnSpawn: null,
        selectedMood: null,
        initialHeat: 0,
        selectedWorries: [],
        progress: 0
    },
    pointerLockUnavailable: false,
    mouseSensitivity: Number(localStorage.getItem('hydrodoom_sens')) || 1.0,
    hitmarkerTimer: 0,
    hitmarkerHeavy: false,
    cannonShakeTimer: 0,
    cannonFlashTimer: 0,
    paused: true,
    wheelOpen: false,
    overheat: 0,
    isBoilingLocked: false,
    angerAwarenessAcked: false,
    preventionAskedByLevel: { 1: false, 2: false, 3: false },
    boilingCooldownTimer: 0,
    currentRound: 1,
    totalRounds: 3,
    pendingNextRound: null,
    bossHp: 120,
    bossMaxHp: 120,
    bossSpawned: false,
    bossEnraged: false,
    bossProximity: 0,
    bossDistance: Infinity,
    totalBugsToDefeat: 5,
    bugsDefeated: 0,
    totalBugsDefeatedAllRounds: 0,
    bugsDefeatedBeforeCurrentRound: 0,
    cardsUsedCount: 0,
    toolsUsedCount: 0,

    // Mise à terre (Niveau 2)
    knockdownTimer: 0,
    knockdownDuration: 0,
    knockdownImmunity: 0,
    knockdownTiltDir: 1,
    knockdownsSurvived: 0,

    player: {
        x: 12.5,
        y: 7.5,
        dirX: -1,
        dirY: 0,
        planeX: 0,
        planeY: 0.66,
        walkBob: 0,
        shootAnim: 0,
        knockbackX: 0,
        knockbackY: 0
    },

    bossIntro: {
        active: false,
        phase: 'idle',
        elapsed: 0,
        zoomInDur: 0.95,
        holdDur: 2.10,
        zoomOutDur: 0.75,
        bossRef: null,
        zoomSoundPlayed: false,
        revealTriggered: false,
        titleFading: false,
        skipHintShown: false,
        skipRequested: false,
        skipElapsed: 0,
        skipDur: 0.45,
        skipFrom: null,
        returnFrom: null,
        startX: 12.5,
        startY: 7.5,
        startAngle: Math.PI,
        endAngle: Math.PI,
        targetX: 4.5,
        targetY: 7.5,
        creepX: 4.0,
        creepY: 7.5,
        perpX: 0,
        perpY: 1,
        maxSway: 0.25,
        revealPulse: 0,
        shakeTimer: 0,
        cam: {
            x: 12.5,
            y: 7.5,
            dirX: -1,
            dirY: 0,
            planeX: 0,
            planeY: 0.66,
            eyeZ: 0.5,
            pitchOffset: 0,
            shakeX: 0,
            shakeY: 0
        }
    },

    // Recharges des 4 cartes « Moyens internes » (en secondes)
    internalCooldowns: {
        breath: 0,
        pressure: 0,
        thought: 0,
        countdown: 0
    },
    internalVariantIndex: {
        thought: 0
    },

    // État des 5 moyens externes de la classe (Niveau 1)
    stationState: {
        waterCooldown: 0,
        drinkingTimer: 0,
        inTent: false,
        tentTimer: 0,
        tentCooldown: 0,
        onBike: false,
        bikePedalPhase: 0,
        sensoryTimer: 0,
        sensoryCooldown: 0,
        lizardEquipped: false,
        lizardTimer: 0,
        lizardFallAnim: 0,
        lizardFallTotal: 0.65,
        lizardPickupCooldown: 0,
        lockedMoveHintCooldown: 0
    },

    // État de la balançoire (Niveau 3 : seul moyen externe, occupé la majorité du temps)
    swingState: {
        occupied: true,
        cycleTimer: 15.0,
        onSwing: false,
        swingTimer: 0,
        swingPhase: 0,
        freeNoticeTimer: 0,
        kidsPhase: 0
    },

    // État du gymnase (Niveau 2 : ballons de basketball réutilisables)
    gymState: {
        rackCount: 3,
        maxRackCount: 3,
        holdingBall: false,
        throwAnim: 0,
        thrownBalls: [],
        groundBalls: []
    },

    waterParticles: [],
    bossProjectiles: [],
    steamBubbles: [],
    entities: [],

    keys: {
        up: false,
        down: false,
        left: false,
        right: false,
        strafeLeft: false,
        strafeRight: false,
        shoot: false
    },

    lastShotTime: 0
};

// Initialiser les bulles d'ébullition dans le réservoir du fusil à eau
for (let i = 0; i < 18; i++) {
    gameState.steamBubbles.push({
        x: Math.random(),
        y: Math.random(),
        r: 2 + Math.random() * 4,
        speed: 0.4 + Math.random() * 1.2
    });
}

// --- Références DOM Canvas ---
const canvas = document.getElementById('doomCanvas');
const ctx = canvas.getContext('2d');
const faceCanvas = document.getElementById('doomFaceCanvas');
const faceCtx = faceCanvas.getContext('2d');
const miniMapCanvas = document.getElementById('miniMapCanvas');
const miniMapCtx = miniMapCanvas.getContext('2d');

function resizeCanvas() {
    canvas.width = 640;
    canvas.height = 380;
}
window.addEventListener('resize', resizeCanvas);
resizeCanvas();
