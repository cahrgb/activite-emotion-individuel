// --- Scénarios du Gymnase (Niveau 2 : difficulté intermédiaire) ---
const GYM_SCENARIOS = [
    {
        name: "Passe ratée",
        shortLabel: "PASSE RATÉE",
        spriteId: 'missed_pass',
        scenario: "« Tu rates une passe facile et ton équipe soupire très fort ! »",
        thought: "« Tout le monde est fâché contre moi... »",
        emoji: "🏀💢",
        color: "#f97316",
        heatHit: 17,
        aiTrait: 'drift',
        speedMult: 0.96,
        hpMult: 1.0,
        scale: 0.88,
        canKnockdown: false
    },
    {
        name: "Ballon chasseur",
        shortLabel: "BALLON CHASSEUR",
        spriteId: 'dodgeball_hit',
        scenario: "« Tu reçois un ballon chasseur en plein match dès le début ! »",
        thought: "« Je suis déjà éliminé ! »",
        emoji: "🔴💥",
        color: "#ef4444",
        heatHit: 18,
        aiTrait: 'ranged',
        projectileType: 'gym_dodgeball',
        projectileLabel: '🔴 BALLON',
        speedMult: 0.88,
        hpMult: 0.90,
        scale: 0.88,
        canKnockdown: false
    },
    {
        name: "Faute injuste",
        shortLabel: "FAUTE INJUSTE",
        spriteId: 'bad_ref',
        scenario: "« On siffle une faute contre toi alors que tu n'as pas touché le joueur ! »",
        thought: "« C'est vraiment injuste ! »",
        emoji: "📢😠",
        color: "#eab308",
        heatHit: 19,
        aiTrait: 'zigzag',
        speedMult: 1.12,
        hpMult: 0.95,
        scale: 0.88,
        canKnockdown: false
    },
    {
        name: "Choisi en dernier",
        shortLabel: "CHOISI DERNIER",
        spriteId: 'team_pick_last',
        scenario: "« Les capitaines forment les équipes et il ne reste plus que toi à la fin ! »",
        thought: "« Personne ne me veut dans son équipe... »",
        emoji: "👟😔",
        color: "#64748b",
        heatHit: 17,
        aiTrait: 'drift',
        speedMult: 0.92,
        hpMult: 1.05,
        scale: 0.90,
        canKnockdown: false
    },
    {
        name: "Bousculade au relais",
        shortLabel: "BOUSCULADE !",
        spriteId: 'relay_shove',
        scenario: "« Un élève te coupe le chemin et te bouscule pendant la course à relais ! »",
        thought: "« Hé ! Fais attention ! »",
        emoji: "🏃💥",
        color: "#dc2626",
        heatHit: 21,
        aiTrait: 'charger',
        speedMult: 1.04,
        hpMult: 1.15,
        scale: 0.96,
        canKnockdown: true,
        knockdownDuration: 1.7,
        knockdownCooldown: 7.5
    },
    {
        name: "Score injuste",
        shortLabel: "SCORE INJUSTE",
        spriteId: 'lost_match',
        scenario: "« L'autre équipe change le pointage quand personne ne regarde ! »",
        thought: "« Ils ont triché sur les points ! »",
        emoji: "🔢😡",
        color: "#e11d48",
        heatHit: 20,
        aiTrait: 'burst',
        speedMult: 1.06,
        hpMult: 1.05,
        scale: 0.90,
        canKnockdown: false
    },
    {
        name: "Écho du gymnase",
        shortLabel: "ÉCHO DU GYM",
        spriteId: 'gym_noise',
        scenario: "« Les cris, les ballons et le sifflet résonnent partout dans le gymnase ! »",
        thought: "« Ça fait trop de bruit dans ma tête ! »",
        emoji: "🔊🤯",
        color: "#4f46e5",
        heatHit: 19,
        aiTrait: 'ranged_strafe',
        projectileType: 'gym_dodgeball',
        projectileLabel: '🔴 BALLON',
        speedMult: 0.94,
        hpMult: 0.95,
        scale: 0.92,
        canKnockdown: false
    },
    {
        name: "Trop de bruit",
        shortLabel: "TROP DE BRUIT !",
        spriteId: 'too_much_noise',
        scenario: "« Tout le monde crie, les sifflets sonnent et les ballons rebondissent en même temps ! »",
        thought: "« C'est beaucoup trop fort, j'ai besoin de silence ! »",
        emoji: "📢🤯",
        color: "#7c3aed",
        heatHit: 21,
        aiTrait: 'burst',
        speedMult: 1.04,
        hpMult: 1.05,
        scale: 0.96,
        canKnockdown: false
    }
];

// --- Plan 2D du Gymnase (16x16) ---
// 1..7 = Murs (1: mur bleu/crème, 2: panier basket, 3: tableau score, 4: espaliers, 5: fenêtres hautes, 6: portes doubles, 7: gradins)
// 20..22 = Obstacles mi-hauteur (20: tapis de gym, 21: banc bois, 22: cheval-sautoir)
const GYM_MAP = [
    [1, 1, 5, 1, 4, 1, 2, 3, 3, 2, 1, 4, 1, 5, 1, 1],
    [1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1],
    [5, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 5],
    [1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1],
    [7, 0, 0,20, 0, 0, 0, 0, 0, 0, 0, 0,20, 0, 0, 7],
    [7, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 7],
    [1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1],
    [2, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 2],
    [1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1],
    [7, 0, 0,22, 0, 0, 0, 0, 0, 0, 0, 0,20, 0, 0, 7],
    [7, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 7],
    [5, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 5],
    [1, 0,21, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1],
    [1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1],
    [1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1],
    [1, 1, 1, 6, 1, 1, 2, 1, 1, 2, 1, 1, 6, 1, 1, 1]
];

const GYM_LIZARD_HOME_POS = { x: 11.6, y: 14.1 };

// --- Configuration des 3 Rounds du Gymnase (difficulté entre Classe et Cour) ---
const LEVEL2_ROUNDS_CONFIG = {
    1: {
        badgeText: 'R1/3',
        badgeClass: 'bg-orange-800 text-amber-100 border border-orange-400 px-2 py-0.5 rounded font-pixel text-[9px] sm:text-[10px] tracking-wider shadow whitespace-nowrap',
        barClass: 'h-full bg-gradient-to-r from-amber-400 to-emerald-400 transition-all duration-300',
        shortName: 'Échauffement',
        isBossRound: false,
        scenarioIndices: [0, 1, 2, 3, 5, 7],
        positions: [
            { x: 2.2, y: 4.5 },
            { x: 2.2, y: 11.5 },
            { x: 5.5, y: 3.5 },
            { x: 5.5, y: 11.5 },
            { x: 6.5, y: 7.5 },
            { x: 3.5, y: 7.5 }
        ],
        bugHp: 26,
        bugSpeed: 0.72,
        bugDamage: 7,
        bugAttackInterval: 2.2,
        bugInitialCooldown: 1.45,
        bugAggroRange: 3.5,
        bugDeaggroRange: 5.2,
        bugScale: 0.88,
        startToast: '🏀 Round 1 · 6 Défis du Gym'
    },
    2: {
        badgeText: 'R2/3',
        badgeClass: 'bg-amber-800 text-amber-100 border border-amber-400 px-2 py-0.5 rounded font-pixel text-[9px] sm:text-[10px] tracking-wider shadow whitespace-nowrap',
        barClass: 'h-full bg-gradient-to-r from-amber-500 via-orange-500 to-red-600 transition-all duration-300',
        shortName: 'Match intense',
        isBossRound: false,
        scenarioIndices: [1, 2, 4, 5, 6, 7],
        positions: [
            { x: 2.0, y: 3.5 },
            { x: 2.0, y: 12.5 },
            { x: 4.5, y: 7.5 },
            { x: 6.5, y: 2.5 },
            { x: 6.5, y: 12.5 },
            { x: 5.5, y: 7.5 }
        ],
        bugHp: 36,
        bugSpeed: 0.98,
        bugDamage: 10,
        bugAttackInterval: 1.70,
        bugInitialCooldown: 1.2,
        bugAggroRange: 3.9,
        bugDeaggroRange: 5.5,
        bugScale: 0.94,
        startToast: '🔥 Round 2 · Match intense'
    },
    3: {
        badgeText: 'R3/3 · BOSS',
        badgeClass: 'bg-red-900 text-orange-200 border border-orange-400 px-2 py-0.5 rounded font-pixel text-[9px] sm:text-[10px] tracking-wider shadow whitespace-nowrap animate-pulse',
        barClass: 'h-full bg-gradient-to-r from-orange-500 via-red-600 to-rose-500 transition-all duration-300',
        shortName: "Prof d'Éduc",
        isBossRound: true,
        bossHp: 108,
        bossSpeed: 0.84,
        bossEnragedSpeed: 1.04,
        bossDamage: 14,
        bossAttackInterval: 1.75,
        bossEnragedAttackInterval: 1.45,
        bossAggroRange: 5.5,
        bossDeaggroRange: 7.2,
        bossScale: 2.10,
        bossPosition: { x: 1.6, y: 7.5 },
        bossFarPositions: [
            { x: 1.6, y: 7.5 },
            { x: 1.6, y: 5.5 },
            { x: 1.6, y: 9.5 },
            { x: 14.4, y: 7.5 }
        ],
        bossSpriteId: 'gym_teacher',
        bossLabel: "📢 PROF D'ÉDUC",
        bossEnragedLabel: "⚡📢 PROF D'ÉDUC",
        bossThought: "« PLUS VITE ! ENCORE UN TOUR ! »",
        bossColor: '#ea580c',
        bossProjectileType: 'gym_bounce_ball',
        bossProjectileLabel: '🔴 BALLON',
        bossCanKnockdown: true,
        bossKnockdownDuration: 1.6,
        startToast: "📢 Boss : Prof d'Éduc !"
    }
};

// --- Accessoires 3D décoratifs du Gymnase ---
const GYM_PROPS = [
    { type: 'prop', propId: 'gym_cone', x: 1.5, y: 1.5, onDesk: false, scale: 0.42 },
    { type: 'prop', propId: 'gym_cone', x: 1.5, y: 14.2, onDesk: false, scale: 0.42 },
    { type: 'prop', propId: 'gym_cone', x: 14.2, y: 1.5, onDesk: false, scale: 0.42 },
    { type: 'prop', propId: 'gym_cone', x: 14.2, y: 14.2, onDesk: false, scale: 0.42 }
];

// --- Stations du Gymnase : Bouteilles d'eau + Panier de ballons + Bac sensoriel + Lézard (PAS de tente) ---
const GYM_STATIONS = [
    { id: 'water_bottles', type: 'prop', propId: 'water_bottles', x: 6.0, y: 1.6, onDesk: false, scale: 0.56, interactDist: 1.65, mapColor: '#38bdf8', emoji: '💧', shortName: 'Eau' },
    { id: 'basketball_rack', type: 'prop', propId: 'basketball_rack', x: 10.5, y: 1.65, onDesk: false, scale: 0.72, interactDist: 1.75, mapColor: '#f97316', emoji: '🏀', shortName: 'Ballons' },
    { id: 'sensory_bin', type: 'prop', propId: 'sensory_bin', x: 10.3, y: 14.1, onDesk: false, scale: 0.44, interactDist: 1.55, mapColor: '#facc15', emoji: '🧸', shortName: 'Sensoriel' },
    { id: 'weighted_lizard', type: 'prop', propId: 'weighted_lizard', x: GYM_LIZARD_HOME_POS.x, y: GYM_LIZARD_HOME_POS.y, onDesk: false, scale: 0.48, interactDist: 1.55, mapColor: '#22c55e', emoji: '🦎', shortName: 'Lézard' },
    { id: 'pickup_smg', type: 'prop', propId: 'pickup_smg', x: 9.5, y: 7.5, onDesk: false, scale: 0.62, interactDist: 1.85, mapColor: '#f59e0b', emoji: '⚡🔫', shortName: 'Mitraillette' },
    { id: 'level_exit_door', type: 'prop', propId: 'level_exit_door', x: 14.35, y: 12.5, onDesk: false, scale: 0.72, interactDist: 1.9, mapColor: '#4ade80', emoji: '🚪', shortName: 'Sortie → Cour' },
    { id: 'level_exit_door_2', type: 'prop', propId: 'level_exit_door', x: 14.35, y: 3.5, onDesk: false, scale: 0.72, interactDist: 1.9, mapColor: '#4ade80', emoji: '🚪', shortName: 'Sortie → Cour' },
    { id: 'replay_level_sign', type: 'prop', propId: 'replay_level_sign', x: 8.0, y: 7.5, onDesk: false, scale: 0.86, interactDist: 2.2, mapColor: '#22d3ee', emoji: '▶️', shortName: 'Recommencer ?' }
];

// --- Enregistrement du Niveau 2 : Le Gymnase ---
LEVELS[2] = {
    id: 2,
    name: 'Gymnase',
    shortBadge: '🏀 N2',
    headerTitle: 'HYDRO-DOOM : Le Gymnase — Niveau 2',
    enemyNounPlural: 'DÉFIS',
    enemyNounSingular: 'Défi',
    enemyIconR1: '🏀',
    enemyIconR2: '🔥',
    cardButtonLabel: '🃏 Carte Gym',
    cardModalBadge: '🃏 CARTE GYMNASE',
    bossName: "Le Prof d'Éduc",
    bossIntro: {
        subtitle: 'MAÎTRE DU SIFFLET',
        title: "LE PROF D'ÉDUC",
        accent: '#fb923c',
        glow: 'rgba(249, 115, 22, 0.80)'
    },
    bossBarLabel: "📢 PROF D'ÉDUC",
    bossEnragedBarLabel: "⚡📢 PROF D'ÉDUC",
    bossVictoryLine: "<div>📢 <strong>Prof d'Éduc :</strong> Vaincu !</div>",
    bossEnemyLabel: "📢 PROF D'ÉDUC",
    bossEnragedEnemyLabel: "⚡📢 PROF D'ÉDUC",
    bossThought: "« PLUS VITE ! »",
    bossColor: '#ea580c',
    bossProjectileLabel: '🔴 BALLON',
    bossInternalDamage: 20,
    bossAuraType: 'gym',
    hasLizard: true,
    hasSensory: true,
    hasBasketballs: true,
    lizardHomePos: GYM_LIZARD_HOME_POS,
    bossAttackMode: 'gym_bouncers',
    bossSoundType: 'whistle',
    bossShortName: "Prof d'Éduc",
    enrageSpawnsMinions: false,
    hasKnockdownStats: true,
    requiresIntroModal: false,
    toolsVictoryLabel: '🏀 <strong>Outils utilisés :</strong>',
    gameOverTip: '💡 Eau [E], Sensoriel [E], Lézard [E]/[R] ou Clic droit avant 100°C !',
    map: GYM_MAP,
    scenarios: GYM_SCENARIOS,
    roundsConfig: LEVEL2_ROUNDS_CONFIG,
    props: GYM_PROPS,
    stations: GYM_STATIONS,
    playerStart: { x: 13.0, y: 7.5, dirX: -1, dirY: 0, planeX: 0, planeY: 0.66 },
    safeZone: null,
    wallTextures: null,
    deskConfig: null,
    spriteDrawers: null,
    buildTextures: () => buildGymTextures(),
    drawProp: (c, propId, phase, ent) => drawGymProp(c, propId, phase, ent),
    renderBackdrop: (c, w, h, horizonY, heatTint, bossProx) => renderGymBackdrop(c, w, h, horizonY, heatTint, bossProx),
    renderFloorDecals: (c, horizonY, heatTint, bossProx) => renderGymFloorDecals(c, horizonY, heatTint, bossProx),
    renderForegroundHUD: (w, h) => renderGymForegroundHUD(w, h),
    renderMiniMapBase: (mCtx, mw, mh, tile) => renderGymMiniMapBase(mCtx, mw, mh, tile),
    getExtraRenderables: () => [...gameState.gymState.thrownBalls, ...gameState.gymState.groundBalls],
    updateStations: (dt) => updateGymStations(dt),
    resetStations: () => resetGymStations(),
    resetStationsBetweenRounds: () => resetGymBetweenRounds(),
    isStationVisible: (stObj) => {
        const stState = gameState.stationState;
        if (stObj.id === 'pickup_smg') return typeof isGymSmgPickupActive === 'function' ? isGymSmgPickupActive() : false;
        if (stObj.id === 'level_exit_door' || stObj.id === 'level_exit_door_2') return Boolean(gameState.levelCleared);
        if (stObj.id === 'replay_level_sign') return Boolean(gameState.levelReplayIdle);
        if (stObj.id === 'weighted_lizard' && (stState.lizardEquipped || stState.lizardFallAnim > 0.30)) return false;
        return true;
    },
    handleInteract: () => handleGymInteract(),
    getNearestStation: () => getGymNearestStation(),
    getStationPromptLabel: (stObj) => getGymStationPromptLabel(stObj),
    getActiveStationExitPrompt: () => null,
    isPlayerLockedInStation: () => false,
    isPlayerSafeInStation: () => false,
    canShoot: () => !(gameState.stationState.drinkingTimer > 0),
    getLockedMoveHint: () => '',
    round2Modal: {
        emoji: '🏃💥🔴',
        title: 'ROUND 2 / 3',
        desc: 'Match intense ! Attention aux bousculades.',
        tip: '❄️ Chaleur -35% · Eau 💧, Sensoriel, Lézard et Ballons 🏀 !',
        btnText: '🔥 ROUND 2'
    },
    round3Modal: {
        emoji: '📢🔴🏀',
        title: "BOSS · PROF D'ÉDUC",
        desc: "Le Prof d'Éduc lance des ballons qui rebondissent !",
        tip: '🏀 Ballons : +40 dégâts (+12% 🔥) · 🧠 Clic droit : -20 PV.',
        btnText: '📢 COMBATTRE'
    },
    bossAuraThoughts: [
        { minProx: 0.20, posClass: 'top-[12%] left-[4%]', sizeClass: 'text-2xl sm:text-3xl md:text-4xl font-extrabold', textClass: 'text-orange-200', text: '😤 Pas juste !' },
        { minProx: 0.42, posClass: 'bottom-[16%] left-[4%]', sizeClass: 'text-2xl sm:text-3xl md:text-4xl font-extrabold', textClass: 'text-amber-300', text: '🏆 Je vais perdre !' },
        { minProx: 0.62, posClass: 'top-[40%] right-[4%]', sizeClass: 'text-3xl sm:text-4xl md:text-5xl font-extrabold', textClass: 'text-orange-300', text: '💢 Trop vite !' },
        { minProx: 0.78, posClass: 'bottom-[16%] right-[4%]', sizeClass: 'text-3xl sm:text-4xl md:text-5xl font-extrabold', textClass: 'text-red-300', text: '😣 Trop de pression !' }
    ]
};
