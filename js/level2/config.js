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

// --- Configuration des 3 Rounds du Niveau 2 (10 Inquiétudes uniques + Boss Cloche d'École) ---
const LEVEL2_ROUNDS_CONFIG = {
    1: {
        badgeText: 'R1/3 · RÉCRÉATION',
        badgeClass: 'bg-sky-800 text-sky-100 border border-sky-400 px-2 py-0.5 rounded font-pixel text-[9px] sm:text-[10px] tracking-wider shadow whitespace-nowrap',
        barClass: 'h-full bg-gradient-to-r from-sky-400 to-emerald-400 transition-all duration-300',
        shortName: 'Début de récré',
        isBossRound: false,
        scenarioIndices: [0, 1, 2, 3, 4],
        positions: [
            { x: 2.2, y: 4.5 },
            { x: 2.2, y: 11.5 },
            { x: 4.5, y: 12.5 },
            { x: 9.0, y: 3.5 },
            { x: 8.8, y: 11.5 }
        ],
        bugHp: 34,
        bugSpeed: 0.85,
        bugDamage: 9,
        bugAttackInterval: 2.0,
        bugInitialCooldown: 1.3,
        bugAggroRange: 4.2,
        bugDeaggroRange: 6.0,
        bugScale: 0.88,
        startToast: '🌳 ROUND 1/3 — 5 Inquiétudes uniques dans la cour !'
    },
    2: {
        badgeText: 'R2/3 · TEMPÊTE',
        badgeClass: 'bg-amber-800 text-amber-100 border border-amber-400 px-2 py-0.5 rounded font-pixel text-[9px] sm:text-[10px] tracking-wider shadow whitespace-nowrap',
        barClass: 'h-full bg-gradient-to-r from-amber-500 via-orange-500 to-red-600 transition-all duration-300',
        shortName: 'Cour agitée',
        isBossRound: false,
        scenarioIndices: [5, 6, 7, 8, 9],
        positions: [
            { x: 2.0, y: 3.5 },
            { x: 2.0, y: 12.5 },
            { x: 4.0, y: 7.5 },
            { x: 9.2, y: 3.2 },
            { x: 9.2, y: 12.0 }
        ],
        bugHp: 46,
        bugSpeed: 1.18,
        bugDamage: 14,
        bugAttackInterval: 1.45,
        bugInitialCooldown: 1.0,
        bugAggroRange: 4.6,
        bugDeaggroRange: 6.4,
        bugScale: 0.94,
        startToast: '🌪️ ROUND 2/3 — 5 nouvelles Inquiétudes (attention aux chutes !)'
    },
    3: {
        badgeText: "R3/3 · CLOCHE D'ÉCOLE",
        badgeClass: 'bg-red-900 text-amber-200 border border-amber-400 px-2 py-0.5 rounded font-pixel text-[9px] sm:text-[10px] tracking-wider shadow whitespace-nowrap animate-pulse',
        barClass: 'h-full bg-gradient-to-r from-amber-500 via-red-600 to-rose-500 transition-all duration-300',
        shortName: "La Cloche d'École",
        isBossRound: true,
        bossHp: 135,
        bossSpeed: 0.95,
        bossEnragedSpeed: 1.22,
        bossDamage: 18,
        bossAttackInterval: 1.50,
        bossEnragedAttackInterval: 1.25,
        bossAggroRange: 6.2,
        bossDeaggroRange: 8.2,
        bossScale: 2.15,
        bossPosition: { x: 3.2, y: 7.8 },
        bossSpriteId: 'school_bell',
        bossLabel: "🔔 LA CLOCHE D'ÉCOLE",
        bossEnragedLabel: "⚡🔔 CLOCHE ASSOURDISSANTE !",
        bossThought: "« DRIIING ! La récré est finie ! »",
        bossColor: '#d97706',
        bossProjectileType: 'bell_wave',
        bossProjectileLabel: '🔔 ONDE DRING !',
        bossCanKnockdown: true,
        bossKnockdownDuration: 2.4,
        enrageMinions: [
            { scIdx: 8, pos: { x: 2.5, y: 2.5 } },
            { scIdx: 9, pos: { x: 2.5, y: 13.0 } }
        ],
        startToast: "🔔 ROUND 3/3 — AFFRONTE LA CLOCHE D'ÉCOLE !"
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
    { id: 'courtyard_swings', type: 'prop', propId: 'courtyard_swings', x: 5.8, y: 8.2, onDesk: false, scale: 1.48, interactDist: 2.15, mapColor: '#ef4444', emoji: '🪁', shortName: 'Balançoires' }
];

// --- Banque de questions obligatoires au début du Niveau 2 (sur les moyens internes) ---
const LEVEL2_INTRO_QUESTIONS = [
    {
        question: "Pourquoi tes moyens internes (Clic droit) sont-ils si précieux dans la cour ?",
        options: [
            { text: "Parce que je les transporte toujours dans mon corps et ma tête, même quand les balançoires sont occupées !", correct: true },
            { text: "Parce qu'il faut attendre qu'un adulte me les prête dans un sac", correct: false },
            { text: "Parce qu'ils fonctionnent seulement à l'intérieur de la classe", correct: false }
        ]
    },
    {
        question: "Que peux-tu faire tout de suite si les balançoires sont occupées et que ta colère ou ton inquiétude monte ?",
        options: [
            { text: "Ouvrir ma roue des moyens internes (Clic droit) pour respirer, presser mes mains ou compter", correct: true },
            { text: "Pousser les enfants qui sont déjà sur les balançoires", correct: false },
            { text: "Rester immobile et ne rien faire du tout", correct: false }
        ]
    },
    {
        question: "Quelle est la différence entre un moyen externe (les balançoires) et un moyen interne ?",
        options: [
            { text: "Le moyen externe dépend d'un objet autour de moi, alors que le moyen interne est toujours disponible en moi", correct: true },
            { text: "Le moyen interne ne sert jamais à calmer mon corps", correct: false },
            { text: "Le moyen externe est invisible dans ma tête", correct: false }
        ]
    }
];

// --- Enregistrement du Niveau 2 : Cour de récréation ---
LEVELS[2] = {
    id: 2,
    name: 'Cour de récréation',
    shortBadge: '🌳 NIVEAU 2',
    headerTitle: 'HYDRO-DOOM : Cour de Récré — Atelier 2 (INQUIÉTUDES & MOYENS INTERNES)',
    enemyNounPlural: 'INQUIÉTUDES',
    enemyNounSingular: 'Inquiétude',
    enemyIconR1: '😰',
    enemyIconR2: '🌪️',
    cardButtonLabel: '🃏 Carte Inquiétude',
    cardModalBadge: '🃏 CARTE INQUIÉTUDE',
    bossName: "La Cloche d'École",
    bossBarLabel: "🔔 CLOCHE D'ÉCOLE",
    bossEnragedBarLabel: '⚡🔔 CLOCHE ASSOURDISSANTE',
    bossVictoryLine: "<div>🔔 <strong>La Cloche d'École :</strong> Apaisée !</div>",
    bossEnemyLabel: "🔔 LA CLOCHE D'ÉCOLE",
    bossEnragedEnemyLabel: "⚡🔔 CLOCHE ASSOURDISSANTE !",
    bossThought: "« DRIIING ! C'est déjà fini ! »",
    bossColor: '#d97706',
    bossProjectileLabel: '🔔 ONDE DRING !',
    bossInternalDamage: 12,
    bossAuraType: 'bell',
    toolsVictoryLabel: '🪁 <strong>Tours de balançoire utilisés :</strong>',
    gameOverTip: "💡 Dans la cour, les balançoires sont souvent occupées : utilise tes moyens internes (Clic droit) avant 100°C !",
    map: COURTYARD_MAP,
    scenarios: WORRY_SCENARIOS,
    roundsConfig: LEVEL2_ROUNDS_CONFIG,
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
    isStationVisible: (stObj) => !(stObj.id === 'courtyard_swings' && gameState.swingState.onSwing),
    handleInteract: () => handleCourtyardInteract(),
    getNearestStation: () => getCourtyardNearestStation(),
    getStationPromptLabel: (stObj) => getCourtyardStationPromptLabel(stObj),
    getActiveStationExitPrompt: () => gameState.swingState.onSwing
        ? `[E] 🪁 Descendre de la balançoire (${Math.ceil(gameState.swingState.swingTimer)}s)`
        : null,
    isPlayerLockedInStation: () => gameState.swingState.onSwing,
    isPlayerSafeInStation: () => false,
    canShoot: () => !gameState.swingState.onSwing,
    getLockedMoveHint: () => '🪁 Sur la balançoire — Appuie sur [E] pour descendre',
    round2Modal: {
        emoji: '🌪️🪨⚡',
        title: 'ROUND 2 / 3 · TEMPÊTE DANS LA COUR',
        desc: "5 nouvelles inquiétudes plus intenses arrivent ! Attention : certaines secouent le gravier et peuvent te mettre à terre quelques secondes !",
        tip: "💡 Astuce : si tu tombes à terre, ouvre la roue des moyens internes (Clic droit) pour te calmer et te relever tout de suite ! (Bonus -35% de chaleur)",
        btnText: '🌪️ LANCER LE ROUND 2'
    },
    round3Modal: {
        emoji: '🔔⚡🏫',
        title: "ROUND 3 / 3 · LA CLOCHE D'ÉCOLE",
        desc: "L'immense Cloche d'École se met à sonner à tue-tête ! Elle lance des ondes DRING ! et peut te mettre à terre par son vacarme si tu restes trop près...",
        tip: "🧠 Astuce Boss : tes moyens internes (Clic droit) te relèvent si tu es à terre, refroidissent ton fusil ET enlèvent 12 PV à la Cloche ! (Bonus -35% de chaleur)",
        btnText: '🔔 AFFRONTER LA CLOCHE'
    },
    bossAuraThoughts: [
        { minProx: 0.15, posClass: 'top-[17%] left-[4%]', sizeClass: 'text-sm sm:text-base font-bold', borderClass: 'bg-amber-950/90 border border-amber-400/85 text-amber-100 px-2.5 py-0.5', text: '🔔 « DRIIING ! C\'est déjà fini ?! »' },
        { minProx: 0.22, posClass: 'top-[58%] left-[4%]', sizeClass: 'text-sm sm:text-base font-bold', borderClass: 'bg-amber-950/90 border border-amber-400/85 text-amber-100 px-2.5 py-0.5', text: '👂 « C\'est trop fort dans mes oreilles ! »' },
        { minProx: 0.30, posClass: 'top-[44%] right-[4%]', sizeClass: 'text-sm sm:text-base font-bold', borderClass: 'bg-amber-950/90 border border-amber-400/85 text-amber-100 px-2.5 py-0.5', text: '🏃 « Vite, je vais rater le rang ! »' },
        { minProx: 0.38, posClass: 'top-[31%] left-[5%]', sizeClass: 'text-sm sm:text-base font-bold', borderClass: 'bg-orange-950/90 border border-orange-400/85 text-orange-100 px-3 py-0.5', text: '⏳ « Je n\'ai pas fini de jouer ! »' },
        { minProx: 0.46, posClass: 'top-[62%] right-[4%]', sizeClass: 'text-sm sm:text-base font-bold', borderClass: 'bg-orange-950/90 border border-orange-400/85 text-orange-100 px-3 py-0.5', text: '🌀 « Tout le monde court partout ! »' },
        { minProx: 0.54, posClass: 'top-[16%] left-[34%]', sizeClass: 'text-base sm:text-lg font-bold shadow-lg', borderClass: 'bg-red-950/95 border-2 border-amber-300 text-amber-100 px-3 py-1', text: '😣 « Je ne suis pas prêt(e) à rentrer ! »' },
        { minProx: 0.62, posClass: 'top-[44%] left-[5%]', sizeClass: 'text-base sm:text-lg font-bold shadow-lg', borderClass: 'bg-red-950/95 border-2 border-amber-300 text-amber-100 px-3 py-1', text: '💥 « Ce bruit me fait perdre l\'équilibre ! »' },
        { minProx: 0.72, posClass: 'top-[72%] left-[5%]', sizeClass: 'text-base sm:text-lg font-extrabold shadow-[0_0_16px_rgba(245,158,11,0.75)]', borderClass: 'bg-red-950/95 border-2 border-yellow-300 text-yellow-100 px-3.5 py-1', text: '🫧 « Je n\'ai pas eu le temps de me calmer... »' },
        { minProx: 0.80, posClass: 'top-[23%] left-[24%]', sizeClass: 'text-lg sm:text-xl font-extrabold shadow-[0_0_16px_rgba(245,158,11,0.75)]', borderClass: 'bg-red-950/95 border-2 border-yellow-300 text-yellow-100 px-3.5 py-1', text: '😤 « C\'est injuste, j\'attendais mon tour ! »' },
        { minProx: 0.86, posClass: 'top-[82%] left-[18%]', sizeClass: 'text-lg sm:text-xl font-extrabold shadow-[0_0_16px_rgba(245,158,11,0.75)]', borderClass: 'bg-red-950/95 border-2 border-yellow-300 text-yellow-100 px-3.5 py-1', text: '🧠 « Respire ! Tes moyens internes sont avec toi ! »' }
    ]
};
