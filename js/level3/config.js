// --- Scénarios des 10 Inquiétudes uniques de la Cour de Récréation (Niveau 2) ---
const WORRY_SCENARIOS = [
    {
        name: "Peur d'être tout seul",
        shortLabel: "TOUT SEUL ?",
        spriteId: 'lonely_cloud',
        scenario: "« Tout le monde joue déjà en équipe et tu restes seul(e) sur le côté de la cour ! »",
        thought: "« Personne ne veut jouer avec moi... »",
        emoji: "🌧️😔",
        color: "#64748b",
        heatHit: 16,
        aiTrait: 'drift',
        speedMult: 0.90,
        hpMult: 1.0,
        scale: 0.88,
        canKnockdown: false
    },
    {
        name: "Peur de rater son lancer",
        shortLabel: "RATER LE JEU",
        spriteId: 'missed_ball',
        scenario: "« Tu dois attraper ou lancer le ballon devant tout le groupe et tu as peur de te tromper ! »",
        thought: "« Si je rate, tout le monde va le voir ! »",
        emoji: "🏀😰",
        color: "#f97316",
        heatHit: 18,
        aiTrait: 'zigzag',
        speedMult: 1.15,
        hpMult: 0.90,
        scale: 0.86,
        canKnockdown: false
    },
    {
        name: "Peur du regard des autres",
        shortLabel: "TOUS ME REGARDENT",
        spriteId: 'watching_eyes',
        scenario: "« Tu as l'impression que tous les élèves dans la cour ont les yeux tournés vers toi ! »",
        thought: "« Ils sont tous en train de me juger... »",
        emoji: "👀😳",
        color: "#a855f7",
        heatHit: 17,
        aiTrait: 'ranged',
        projectileType: 'worry_gaze',
        projectileLabel: "👀 REGARD FIXE",
        speedMult: 0.85,
        hpMult: 0.85,
        scale: 0.88,
        canKnockdown: false
    },
    {
        name: "Peur de se faire bousculer",
        shortLabel: "BOUSCULADE !",
        spriteId: 'shove_bully_shadow',
        scenario: "« Des élèves courent à toute vitesse près du module et risquent de te bousculer fort ! »",
        thought: "« Attention, je vais me faire pousser par terre ! »",
        emoji: "💥🎒",
        color: "#ef4444",
        heatHit: 22,
        aiTrait: 'charger',
        speedMult: 1.02,
        hpMult: 1.15,
        scale: 0.96,
        canKnockdown: true,
        knockdownDuration: 2.2,
        knockdownCooldown: 6.5
    },
    {
        name: "Peur d'oublier les règles",
        shortLabel: "RÈGLES FLOUES",
        spriteId: 'tangled_whistle',
        scenario: "« Le nouveau jeu de cour commence trop vite et tu n'as pas compris toutes les règles ! »",
        thought: "« Je ne sais pas quoi faire, je vais me tromper ! »",
        emoji: "📯❓",
        color: "#eab308",
        heatHit: 16,
        aiTrait: 'burst',
        speedMult: 1.05,
        hpMult: 0.95,
        scale: 0.86,
        canKnockdown: false
    },
    {
        name: "Peur d'être rejeté du groupe",
        shortLabel: "CERCLE FERMÉ",
        spriteId: 'closed_circle',
        scenario: "« Quand tu t'approches pour demander à jouer, le cercle reste fermé et dit que c'est complet ! »",
        thought: "« Ils ne veulent pas me laisser entrer... »",
        emoji: "🚫🫂",
        color: "#dc2626",
        heatHit: 23,
        aiTrait: 'tank',
        speedMult: 0.82,
        hpMult: 1.45,
        scale: 1.02,
        canKnockdown: false
    },
    {
        name: "Peur des moqueries",
        shortLabel: "CHUCHOTEMENTS",
        spriteId: 'whisper_megaphones',
        scenario: "« Deux élèves chuchotent en riant de ton côté près des balançoires ! »",
        thought: "« Est-ce qu'ils se moquent de moi ?! »",
        emoji: "📣😒",
        color: "#ec4899",
        heatHit: 20,
        aiTrait: 'ranged_strafe',
        projectileType: 'worry_rumor',
        projectileLabel: "📣 CHUCHOTEMENT",
        speedMult: 0.96,
        hpMult: 0.95,
        scale: 0.90,
        canKnockdown: false
    },
    {
        name: "Peur de tomber sur le gravier",
        shortLabel: "CHUTE GRAVIER !",
        spriteId: 'dizzy_gravel_golem',
        scenario: "« Tu trébuches sur la bordure de béton et tu tombes sur le gravier devant la classe ! »",
        thought: "« Aïe, tout le monde m'a vu tomber ! »",
        emoji: "🪨🩹",
        color: "#78716c",
        heatHit: 24,
        aiTrait: 'stomp',
        speedMult: 0.92,
        hpMult: 1.30,
        scale: 1.02,
        canKnockdown: true,
        knockdownDuration: 2.6,
        knockdownCooldown: 6.5
    },
    {
        name: "Peur de manquer de temps",
        shortLabel: "PLUS DE TEMPS !",
        spriteId: 'panic_hourglass',
        scenario: "« La récréation passe trop vite et tu n'as même pas encore eu ton tour ! »",
        thought: "« Il ne reste presque plus de temps ! Vite ! »",
        emoji: "⏳⚡",
        color: "#06b6d4",
        heatHit: 19,
        aiTrait: 'speedster',
        speedMult: 1.38,
        hpMult: 0.85,
        scale: 0.88,
        canKnockdown: false
    },
    {
        name: "Peur du bruit et du chaos",
        shortLabel: "TROP DE CHAOS !",
        spriteId: 'chaos_tornado',
        scenario: "« Tout le monde crie et court dans tous les sens en même temps dans la cour ! »",
        thought: "« C'est trop bruyant, ça tourne dans ma tête ! »",
        emoji: "🌪️🤯",
        color: "#4f46e5",
        heatHit: 24,
        aiTrait: 'cyclone',
        speedMult: 1.12,
        hpMult: 1.20,
        scale: 0.98,
        canKnockdown: true,
        knockdownDuration: 2.8,
        knockdownCooldown: 6.5
    },
    {
        name: "Trop de bruit",
        shortLabel: "TROP DE BRUIT !",
        spriteId: 'too_much_noise',
        scenario: "« Les cris, les jeux et les rires résonnent tellement fort dans la cour que tes oreilles saturent ! »",
        thought: "« C'est beaucoup trop bruyant autour de moi ! »",
        emoji: "📢🤯",
        color: "#7c3aed",
        heatHit: 22,
        aiTrait: 'burst',
        speedMult: 1.06,
        hpMult: 1.10,
        scale: 0.96,
        canKnockdown: false
    }
];

// --- Plan 2D de la Cour de Récréation (16x16, fidèle à la photo) ---
// 1..6 = Bâtiment de l'école (brique brune, fenêtres, murale, cloche, aile ocre, portes)
// 7..9 = Clôture maillée ouverte sur le ciel + arbres verts / maison du voisinage
// 20..22 = Structures de cour mi-hauteur (20: module bleu, 21: glissade orange, 22: banc)
const COURTYARD_MAP = [
    [9, 8, 7, 1, 2, 3, 3, 4, 3, 3, 2, 1, 6, 1, 5, 5],
    [9, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 5],
    [9, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 5],
    [7, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 5],
    [8, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 5],
    [7, 0, 0,20,20, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 5],
    [9, 0,21,20,20, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 6],
    [9, 0, 0,20, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 5],
    [7, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 5],
    [8, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 5],
    [7, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1],
    [9, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1],
    [9, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0,22,22, 0, 0, 7],
    [7, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 7],
    [8, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 8],
    [9, 7, 8, 7, 9, 7, 8, 7, 7, 8, 7, 9, 7, 8, 7, 9]
];

// --- Configuration des 3 Rounds du Niveau 3 (10 Inquiétudes uniques + Boss Cloche d'École) ---
const LEVEL3_ROUNDS_CONFIG = {
    1: {
        badgeText: 'R1/3',
        badgeClass: 'bg-sky-800 text-sky-100 border border-sky-400 px-2 py-0.5 rounded font-pixel text-[9px] sm:text-[10px] tracking-wider shadow whitespace-nowrap',
        barClass: 'h-full bg-gradient-to-r from-sky-400 to-emerald-400 transition-all duration-300',
        shortName: 'Début de récré',
        isBossRound: false,
        scenarioIndices: [0, 1, 2, 3, 4],
        positions: [
            { x: 2.2, y: 4.5 },
            { x: 2.2, y: 11.5 },
            { x: 4.5, y: 12.5 },
            { x: 8.2, y: 2.5 },
            { x: 8.2, y: 12.5 }
        ],
        bugHp: 38,
        bugSpeed: 0.93,
        bugDamage: 11,
        bugAttackInterval: 1.85,
        bugInitialCooldown: 1.15,
        bugAggroRange: 4.5,
        bugDeaggroRange: 6.4,
        bugScale: 0.88,
        startToast: '🌳 Round 1 · 5 Inquiétudes'
    },
    2: {
        badgeText: 'R2/3',
        badgeClass: 'bg-amber-800 text-amber-100 border border-amber-400 px-2 py-0.5 rounded font-pixel text-[9px] sm:text-[10px] tracking-wider shadow whitespace-nowrap',
        barClass: 'h-full bg-gradient-to-r from-amber-500 via-orange-500 to-red-600 transition-all duration-300',
        shortName: 'Cour agitée',
        isBossRound: false,
        scenarioIndices: [5, 6, 7, 8, 9, 10],
        positions: [
            { x: 2.0, y: 3.5 },
            { x: 2.0, y: 12.5 },
            { x: 4.0, y: 7.5 },
            { x: 8.2, y: 2.5 },
            { x: 8.2, y: 12.5 },
            { x: 6.0, y: 7.5 }
        ],
        bugHp: 52,
        bugSpeed: 1.26,
        bugDamage: 16,
        bugAttackInterval: 1.32,
        bugInitialCooldown: 0.9,
        bugAggroRange: 4.9,
        bugDeaggroRange: 6.8,
        bugScale: 0.94,
        startToast: '🌪️ Round 2 · 6 Inquiétudes'
    },
    3: {
        badgeText: 'R3/3 · BOSS',
        badgeClass: 'bg-red-900 text-amber-200 border border-amber-400 px-2 py-0.5 rounded font-pixel text-[9px] sm:text-[10px] tracking-wider shadow whitespace-nowrap animate-pulse',
        barClass: 'h-full bg-gradient-to-r from-amber-500 via-red-600 to-rose-500 transition-all duration-300',
        shortName: "La Cloche d'École",
        isBossRound: true,
        bossHp: 152,
        bossSpeed: 1.04,
        bossEnragedSpeed: 1.32,
        bossDamage: 20,
        bossAttackInterval: 1.38,
        bossEnragedAttackInterval: 1.14,
        bossAggroRange: 6.6,
        bossDeaggroRange: 8.6,
        bossScale: 2.15,
        bossPosition: { x: 1.6, y: 7.5 },
        bossFarPositions: [
            { x: 1.6, y: 7.5 },
            { x: 1.6, y: 5.5 },
            { x: 1.6, y: 9.5 },
            { x: 14.2, y: 7.5 }
        ],
        bossSpriteId: 'school_bell',
        bossLabel: '🔔 LA CLOCHE',
        bossEnragedLabel: '⚡🔔 LA CLOCHE',
        bossThought: "« DRIIING ! La récré est finie ! »",
        bossColor: '#d97706',
        bossProjectileType: 'bell_wave',
        bossProjectileLabel: '🔔 VAGUE',
        bossCanKnockdown: true,
        bossKnockdownDuration: 2.2,
        enrageMinions: [
            { scIdx: 8, pos: { x: 2.5, y: 2.5 } },
            { scIdx: 9, pos: { x: 2.5, y: 13.0 } }
        ],
        startToast: '🔔 Boss : La Cloche !'
    }
};

// --- Accessoires 3D statiques de la cour de récréation ---
const COURTYARD_PROPS = [
    { type: 'prop', propId: 'play_canopy', x: 5.8, y: 3.5, onDesk: true, deskX: 5, deskY: 3, deskTile: 20, deskHeight: 0.56, scale: 0.52 },
    { type: 'prop', propId: 'flagpole_mast', x: 1.35, y: 3.15, onDesk: false, scale: 1.05 },
    { type: 'prop', propId: 'courtyard_tree', x: 1.55, y: 1.45, onDesk: false, scale: 0.98 },
    { type: 'prop', propId: 'courtyard_tree', x: 13.7, y: 1.55, onDesk: false, scale: 0.96 },
    { type: 'prop', propId: 'yard_bin', x: 1.6, y: 13.6, onDesk: false, scale: 0.44 }
];

// --- Unique moyen externe du Niveau 2 : les Balançoires (occupées la majorité du temps) ---
const COURTYARD_STATIONS = [
    { id: 'courtyard_swings', type: 'prop', propId: 'courtyard_swings', x: 5.8, y: 8.2, onDesk: false, scale: 1.48, interactDist: 2.15, mapColor: '#ef4444', emoji: '🪁', shortName: 'Balançoires' },
    { id: 'pickup_cannon', type: 'prop', propId: 'pickup_cannon', x: 9.5, y: 7.5, onDesk: false, scale: 0.62, interactDist: 1.85, mapColor: '#ef4444', emoji: '🌊💥', shortName: 'Méga-Canon' },
    { id: 'level_exit_door', type: 'prop', propId: 'level_exit_door', x: 1.45, y: 12.5, onDesk: false, scale: 0.72, interactDist: 1.9, mapColor: '#4ade80', emoji: '🚪', shortName: 'École → Hub' },
    { id: 'level_exit_door_2', type: 'prop', propId: 'level_exit_door', x: 6.5, y: 14.35, onDesk: false, scale: 0.72, interactDist: 1.9, mapColor: '#4ade80', emoji: '🚪', shortName: 'École → Hub' },
    { id: 'replay_level_sign', type: 'prop', propId: 'replay_level_sign', x: 9.5, y: 7.5, onDesk: false, scale: 0.86, interactDist: 2.2, mapColor: '#22d3ee', emoji: '▶️', shortName: 'Recommencer ?' }
];

// --- Banque de questions obligatoires au début du Niveau 3 (sur les moyens internes) ---
const LEVEL3_INTRO_QUESTIONS = [
    {
        question: "Pourquoi tes moyens internes (Clic droit) sont-ils utiles dans la cour ?",
        options: [
            { text: "Ils sont toujours en moi, même si les balançoires sont occupées", correct: true },
            { text: "Il faut qu'un adulte me les prête dans un sac", correct: false },
            { text: "Ils marchent seulement en classe", correct: false }
        ]
    },
    {
        question: "Si les balançoires sont occupées et que ta colère monte, que faire ?",
        options: [
            { text: "Ouvrir la roue (Clic droit) pour respirer, presser mes mains ou compter", correct: true },
            { text: "Pousser les enfants des balançoires", correct: false },
            { text: "Ne rien faire du tout", correct: false }
        ]
    },
    {
        question: "Quelle différence entre les balançoires et un moyen interne ?",
        options: [
            { text: "Le moyen interne est toujours disponible en moi", correct: true },
            { text: "Le moyen interne ne calme jamais mon corps", correct: false },
            { text: "Les balançoires sont dans ma tête", correct: false }
        ]
    }
];

// --- Enregistrement du Niveau 3 : Cour de récréation (inchangée) ---
LEVELS[3] = {
    id: 3,
    name: 'Cour de récréation',
    shortBadge: '🌳 N3',
    headerTitle: 'HYDRO-DOOM : Cour de Récré — Niveau 3',
    enemyNounPlural: 'INQUIÉTUDES',
    enemyNounSingular: 'Inquiétude',
    enemyIconR1: '😰',
    enemyIconR2: '🌪️',
    cardButtonLabel: '🃏 Carte Inquiétude',
    cardModalBadge: '🃏 CARTE INQUIÉTUDE',
    bossName: "La Cloche d'École",
    bossIntro: {
        subtitle: 'TONNERRE DE LA COUR',
        title: "LA CLOCHE D'ÉCOLE",
        accent: '#fbbf24',
        glow: 'rgba(245, 158, 11, 0.82)'
    },
    bossBarLabel: '🔔 CLOCHE',
    bossEnragedBarLabel: '⚡🔔 CLOCHE',
    bossVictoryLine: "<div>🔔 <strong>La Cloche :</strong> Apaisée !</div>",
    bossEnemyLabel: '🔔 LA CLOCHE',
    bossEnragedEnemyLabel: '⚡🔔 LA CLOCHE',
    bossThought: "« DRIIING ! C'est déjà fini ! »",
    bossColor: '#d97706',
    bossProjectileLabel: '🔔 VAGUE',
    bossInternalDamage: 22,
    bossAuraType: 'bell',
    hasLizard: false,
    hasSensory: false,
    hasBasketballs: false,
    bossAttackMode: 'bell_waves',
    bossSoundType: 'bell',
    bossShortName: 'Cloche',
    enrageSpawnsMinions: false,
    hasKnockdownStats: true,
    requiresIntroModal: true,
    toolsVictoryLabel: '🪁 <strong>Balançoires :</strong>',
    gameOverTip: '💡 Utilise Clic droit (moyens internes) avant 100°C !',
    map: COURTYARD_MAP,
    scenarios: WORRY_SCENARIOS,
    roundsConfig: LEVEL3_ROUNDS_CONFIG,
    props: COURTYARD_PROPS,
    stations: COURTYARD_STATIONS,
    playerStart: { x: 13.0, y: 7.5, dirX: -1, dirY: 0, planeX: 0, planeY: 0.66 },
    safeZone: null,
    wallTextures: null,
    deskConfig: null,
    spriteDrawers: null,
    buildTextures: () => buildCourtyardTextures(),
    drawProp: (c, propId, phase, ent) => drawCourtyardProp(c, propId, phase, ent),
    renderBackdrop: (c, w, h, horizonY, heatTint, bossProx) => renderCourtyardBackdrop(c, w, h, horizonY, heatTint, bossProx),
    renderFloorDecals: (c, horizonY, heatTint, bossProx) => renderCourtyardFloorDecals(c, horizonY, heatTint, bossProx),
    renderForegroundHUD: (w, h) => renderCourtyardForegroundHUD(w, h),
    renderMiniMapBase: (mCtx, mw, mh, tile) => renderCourtyardMiniMapBase(mCtx, mw, mh, tile),
    updateStations: (dt) => updateCourtyardStations(dt),
    resetStations: () => resetCourtyardStations(),
    resetStationsBetweenRounds: () => {
        if (gameState.swingState.onSwing) {
            exitCourtyardSwing(true);
        }
    },
    isStationVisible: (stObj) => {
        if (stObj.id === 'pickup_cannon') return typeof isCourtyardCannonPickupActive === 'function' ? isCourtyardCannonPickupActive() : false;
        if (stObj.id === 'level_exit_door' || stObj.id === 'level_exit_door_2') return Boolean(gameState.levelCleared);
        if (stObj.id === 'replay_level_sign') return Boolean(gameState.levelReplayIdle);
        return !(stObj.id === 'courtyard_swings' && gameState.swingState.onSwing);
    },
    handleInteract: () => handleCourtyardInteract(),
    getNearestStation: () => getCourtyardNearestStation(),
    getStationPromptLabel: (stObj) => getCourtyardStationPromptLabel(stObj),
    getActiveStationExitPrompt: () => gameState.swingState.onSwing
        ? `[E] 🪁 Descendre (${Math.ceil(gameState.swingState.swingTimer)}s)`
        : null,
    isPlayerLockedInStation: () => gameState.swingState.onSwing,
    isPlayerSafeInStation: () => false,
    canShoot: () => !gameState.swingState.onSwing,
    getLockedMoveHint: () => '🪁 [E] pour descendre',
    round2Modal: {
        emoji: '🌪️🪨⚡',
        title: 'ROUND 2 / 3',
        desc: '5 nouvelles inquiétudes (attention aux chutes) !',
        tip: '🧠 À terre ? Clic droit pour te relever · Chaleur -35%.',
        btnText: '🌪️ ROUND 2'
    },
    round3Modal: {
        emoji: '🔔⚡🏫',
        title: 'BOSS · LA CLOCHE',
        desc: 'La Cloche envoie des vagues au sol !',
        tip: '⬆️ Espace : sauter par-dessus · 🧠 Clic droit : -22 PV.',
        btnText: '🔔 COMBATTRE'
    },
    bossAuraThoughts: [
        { minProx: 0.20, posClass: 'top-[12%] left-[4%]', sizeClass: 'text-2xl sm:text-3xl md:text-4xl font-extrabold', textClass: 'text-amber-200', text: '🔔 Trop fort !' },
        { minProx: 0.42, posClass: 'bottom-[16%] left-[4%]', sizeClass: 'text-2xl sm:text-3xl md:text-4xl font-extrabold', textClass: 'text-orange-300', text: '⏳ Pas fini !' },
        { minProx: 0.62, posClass: 'top-[40%] right-[4%]', sizeClass: 'text-3xl sm:text-4xl md:text-5xl font-extrabold', textClass: 'text-amber-300', text: '🌀 Trop de bruit !' },
        { minProx: 0.78, posClass: 'bottom-[16%] right-[4%]', sizeClass: 'text-3xl sm:text-4xl md:text-5xl font-extrabold', textClass: 'text-yellow-300', text: '😣 Pas prêt !' }
    ]
};
