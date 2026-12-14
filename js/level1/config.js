// --- Scénarios officiels des Bugs Irritants (Atelier 1 — 10 Bugs pour 5e et 6e année) ---
const BUG_SCENARIOS = [
    {
        name: "Bug du Dessin Effacé",
        shortLabel: "DESSIN EFFACÉ",
        spriteId: 'erased_drawing',
        scenario: "« Ton coéquipier efface une partie de ton dessin sans faire exprès ! »",
        thought: "« Mon travail est gâché ! »",
        emoji: "🎨🧽",
        color: "#f97316",
        heatHit: 18
    },
    {
        name: "Bug du Crash Ordi",
        shortLabel: "ORDI PLANTÉ",
        spriteId: 'crashed_pc',
        scenario: "« L'ordinateur plante juste avant la sauvegarde de ton travail ! »",
        thought: "« Mon travail est gâché ! Tout est perdu ! »",
        emoji: "💻💥",
        color: "#ef4444",
        heatHit: 25
    },
    {
        name: "Bug de l'Injustice",
        shortLabel: "ACCUSÉ À TORT",
        spriteId: 'unfair_scale',
        scenario: "« On t'accuse de quelque chose que tu n'as pas fait ! »",
        thought: "« C'est injuste ! »",
        emoji: "⚖️😠",
        color: "#dc2626",
        heatHit: 24
    },
    {
        name: "Bug de Triche",
        shortLabel: "RÈGLE BRISÉE",
        spriteId: 'broken_rule',
        scenario: "« Un joueur triche à répétition pendant le jeu collectif ! »",
        thought: "« Il ne respecte pas les règles ! »",
        emoji: "🎲🚫",
        color: "#eab308",
        heatHit: 16
    },
    {
        name: "Bug du Bruit Constant",
        shortLabel: "PAROLE COUPÉE",
        spriteId: 'cut_off_speech',
        scenario: "« On te coupe la parole trois fois de suite alors que tu expliques ton idée ! »",
        thought: "« C'est injuste ! Personne ne m'écoute ! »",
        emoji: "📢😤",
        color: "#fb7185",
        heatHit: 15
    },
    {
        name: "Bug de la Rumeur",
        shortLabel: "FAUSSE RUMEUR",
        spriteId: 'false_rumor',
        scenario: "« Quelqu'un raconte une fausse rumeur sur toi pendant la récréation ! »",
        thought: "« C'est injuste ! Pourquoi ils disent ça ?! »",
        emoji: "🗣️💢",
        color: "#ec4899",
        heatHit: 22
    },
    {
        name: "Bug du Travail Solo",
        shortLabel: "ÉQUIPIER PASSIF",
        spriteId: 'lazy_partner',
        scenario: "« Ton partenaire d'équipe te laisse faire tout le travail tout seul ! »",
        thought: "« Ce n'est pas juste, je fais tout ! »",
        emoji: "🎒😒",
        color: "#f59e0b",
        heatHit: 19
    },
    {
        name: "Bug de l'Emprunt Forcé",
        shortLabel: "OBJET PRIS",
        spriteId: 'stolen_item',
        scenario: "« Un élève prend ton matériel préféré dans ton pupitre sans te demander ! »",
        thought: "« Il ne respecte pas mes affaires ! »",
        emoji: "✏️😠",
        color: "#ea580c",
        heatHit: 18
    },
    {
        name: "Bug de la Moquerie",
        shortLabel: "RIRE MOQUEUR",
        spriteId: 'mocking_laugh',
        scenario: "« Deux élèves ricanent quand tu te trompes en répondant au tableau ! »",
        thought: "« Ils se moquent de moi ! »",
        emoji: "🫵😡",
        color: "#e11d48",
        heatHit: 23
    },
    {
        name: "Bug de la Punition Collective",
        shortLabel: "PUNITION DE GROUPE",
        spriteId: 'group_punishment',
        scenario: "« Toute la classe perd 5 minutes de récréation à cause de deux élèves bruyants ! »",
        thought: "« C'est tellement injuste ! Je n'ai rien fait ! »",
        emoji: "⏱️🤬",
        color: "#b91c1c",
        heatHit: 24
    }
];
// --- Plan 2D de la Salle de Classe 5e/6e année (16x16) ---
// 1..14 = Murs pleine hauteur (tableau, fenêtres, porte, babillard, Coin Calme, bibliothèques)
// 20..23 = Mobilier mi-hauteur (pupitres, bureau du prof, table ordi, table d'art), 0 = Sol libre
const WORLD_MAP = [
    [1, 1, 1, 1,11, 2, 3,13,14, 4, 7, 1, 1, 1, 6, 1], // Row 0: Avant — Horloge/Règles (4), Tableau 5 cases (5..9), Babillard (10), Porte (14)
    [1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1], // Row 1: Allée avant
    [5, 0, 0, 0, 0, 0, 0,21,21, 0, 0, 0, 0, 0, 0, 1], // Row 2: Bureau du prof (7..8) + Fenêtre (0)
    [5, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 7], // Row 3: Allée avant + Babillard (15)
    [1, 0, 0,20,20, 0, 0, 0, 0, 0,20,20, 0, 0, 0, 7], // Row 4: Rangée 1 de pupitres + Bouteilles d'eau (col 4)
    [5, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1], // Row 5: Allée
    [5, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 7], // Row 6: Allée
    [1, 0, 0,20,20, 0, 0, 0, 0, 0,20,20, 0, 0, 0, 8], // Row 7: Rangée 2 de pupitres + Coin Calme (Bac sensoriel)
    [5, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 8], // Row 8: Vélo rouge (col 1) + Allée centrale + Tente Coin Calme (col 14)
    [5, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 8], // Row 9: Allée centrale + Lézard lourd Coin Calme
    [1, 0, 0,20,20, 0, 0, 0, 0, 0,20,20, 0, 0, 0, 8], // Row 10: Rangée 3 de pupitres
    [5, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1], // Row 11: Allée arrière
    [5, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0,12], // Row 12: Départ joueur (12.5, 7.5) + Armoire (15)
    [1, 0,22,22, 0, 0, 0, 0, 0, 0, 0, 0, 0,23, 0,12], // Row 13: Table ordi (2..3), Table d'art/globe (13)
    [1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1], // Row 14: Passage arrière
    [1, 9, 9, 9, 9, 1, 1, 7, 7, 1, 1, 9, 9, 9, 1, 1]  // Row 15: Mur du fond — Bibliothèques (1..4, 11..13) & Babillards (7..8)
];

// --- Constantes du lézard lourd ---
const LIZARD_HOME_POS = { x: 9.85, y: 13.55 };
const LIZARD_DURATION = 5.0;
const LIZARD_FALL_ANIM_DURATION = 0.65;

// --- Zone de calme de la tente (évitée par les ennemis) ---
const TENT_SAFE_ZONE_POS = { x: 8.6, y: 14.15 };
const TENT_AVOID_RADIUS = 3.2;

// --- Configuration des 3 Rounds (Round 1 Facile, Round 2 Difficile, Round 3 Boss) ---
const ROUNDS_CONFIG = {
    1: {
        badgeText: 'R1/3',
        badgeClass: 'bg-emerald-800 text-emerald-100 border border-emerald-400 px-2 py-0.5 rounded font-pixel text-[9px] sm:text-[10px] tracking-wider shadow whitespace-nowrap',
        barClass: 'h-full bg-gradient-to-r from-cyan-500 to-emerald-400 transition-all duration-300',
        shortName: 'Facile',
        isBossRound: false,
        scenarioIndices: [0, 3, 4, 6, 7],
        positions: [
            { x: 5.5, y: 6.5 },
            { x: 8.5, y: 4.5 },
            { x: 11.5, y: 6.5 },
            { x: 11.5, y: 11.5 },
            { x: 6.5, y: 2.5 }
        ],
        bugHp: 22,
        bugSpeed: 0.62,
        bugDamage: 6,
        bugAttackInterval: 2.45,
        bugInitialCooldown: 1.6,
        bugAggroRange: 3.2,
        bugDeaggroRange: 4.8,
        bugScale: 0.86,
        startToast: '🟢 Round 1 · 5 Bugs'
    },
    2: {
        badgeText: 'R2/3',
        badgeClass: 'bg-amber-800 text-amber-100 border border-amber-400 px-2 py-0.5 rounded font-pixel text-[9px] sm:text-[10px] tracking-wider shadow whitespace-nowrap',
        barClass: 'h-full bg-gradient-to-r from-amber-500 via-orange-500 to-red-600 transition-all duration-300',
        shortName: 'Difficile',
        isBossRound: false,
        scenarioIndices: [1, 2, 5, 8, 9, 6],
        positions: [
            { x: 1.5, y: 3.5 },
            { x: 1.5, y: 11.5 },
            { x: 3.5, y: 1.8 },
            { x: 3.5, y: 13.2 },
            { x: 5.5, y: 6.5 },
            { x: 5.5, y: 9.5 }
        ],
        bugHp: 32,
        bugSpeed: 0.92,
        bugDamage: 10,
        bugAttackInterval: 1.75,
        bugInitialCooldown: 1.25,
        bugAggroRange: 3.6,
        bugDeaggroRange: 5.2,
        bugScale: 0.94,
        startToast: '🔥 Round 2 · 6 Bugs'
    },
    3: {
        badgeText: 'R3/3 · BOSS',
        badgeClass: 'bg-blue-950 text-sky-200 border border-blue-400 px-2 py-0.5 rounded font-pixel text-[9px] sm:text-[10px] tracking-wider shadow whitespace-nowrap animate-pulse',
        barClass: 'h-full bg-gradient-to-r from-blue-700 via-indigo-500 to-sky-400 transition-all duration-300',
        shortName: "L'Examen de fin d'année",
        isBossRound: true,
        bossHp: 95,
        bossSpeed: 0.80,
        bossEnragedSpeed: 0.98,
        bossDamage: 14,
        bossAttackInterval: 1.80,
        bossEnragedAttackInterval: 1.50,
        bossAggroRange: 5.2,
        bossDeaggroRange: 6.8,
        bossScale: 2.05,
        bossPosition: { x: 1.5, y: 7.5 },
        bossFarPositions: [
            { x: 1.5, y: 7.5 },
            { x: 1.5, y: 5.5 },
            { x: 1.5, y: 9.5 },
            { x: 12.5, y: 7.5 },
            { x: 14.2, y: 7.5 }
        ],
        startToast: '📝 Boss : Examen !'
    }
};
// --- Accessoires décoratifs 3D statiques de la salle de classe ---
const CLASSROOM_PROPS = [
    { type: 'prop', propId: 'teacher_items', x: 2.5, y: 7.6, onDesk: true, deskX: 2, deskY: 7, deskTile: 21, deskHeight: 0.38, scale: 0.34 },
    { type: 'prop', propId: 'school_pc', x: 13.5, y: 2.5, onDesk: true, deskX: 13, deskY: 2, deskTile: 22, deskHeight: 0.35, scale: 0.36 },
    { type: 'prop', propId: 'school_pc', x: 13.5, y: 3.5, onDesk: true, deskX: 13, deskY: 3, deskTile: 22, deskHeight: 0.35, scale: 0.36 },
    { type: 'prop', propId: 'globe', x: 13.5, y: 13.5, onDesk: true, deskX: 13, deskY: 13, deskTile: 23, deskHeight: 0.33, scale: 0.35 },
    { type: 'prop', propId: 'plant', x: 1.45, y: 1.45, onDesk: false, scale: 0.62 },
    { type: 'prop', propId: 'recycling_bin', x: 1.55, y: 12.45, onDesk: false, scale: 0.45 }
];

// --- Les 5 moyens externes de la vraie classe (interactifs via E) + Fusil à eau (Vague 1) ---
const CLASSROOM_STATIONS = [
    { id: 'water_gun_pickup', type: 'prop', propId: 'water_gun_pickup', x: 8.5, y: 7.5, onDesk: false, scale: 0.62, interactDist: 1.85, mapColor: '#22d3ee', emoji: '🔫', shortName: 'Fusil à eau' },
    { id: 'water_bottles', type: 'prop', propId: 'water_bottles', x: 4.5, y: 4.5, onDesk: true, deskX: 4, deskY: 4, deskTile: 20, deskHeight: 0.32, scale: 0.38, interactDist: 1.7, mapColor: '#38bdf8', emoji: '💧', shortName: 'Eau' },
    { id: 'calm_tent', type: 'prop', propId: 'calm_tent', x: 8.6, y: 14.15, onDesk: false, scale: 0.94, interactDist: 1.75, mapColor: '#06b6d4', emoji: '⛺', shortName: 'Tente' },
    { id: 'sensory_bin', type: 'prop', propId: 'sensory_bin', x: 7.35, y: 13.35, onDesk: false, scale: 0.44, interactDist: 1.5, mapColor: '#facc15', emoji: '🧸', shortName: 'Sensoriel' },
    { id: 'weighted_lizard', type: 'prop', propId: 'weighted_lizard', x: LIZARD_HOME_POS.x, y: LIZARD_HOME_POS.y, onDesk: false, scale: 0.48, interactDist: 1.5, mapColor: '#22c55e', emoji: '🦎', shortName: 'Lézard' },
    { id: 'stationary_bike', type: 'prop', propId: 'stationary_bike', x: 8.5, y: 1.65, onDesk: false, scale: 0.74, interactDist: 1.65, mapColor: '#ef4444', emoji: '🚲', shortName: 'Vélo' },
    { id: 'level_exit_door', type: 'prop', propId: 'level_exit_door', x: 1.45, y: 14.5, onDesk: false, scale: 0.72, interactDist: 1.9, mapColor: '#4ade80', emoji: '🚪', shortName: 'Sortie → Gym' },
    { id: 'replay_level_sign', type: 'prop', propId: 'replay_level_sign', x: 6.5, y: 7.5, onDesk: false, scale: 0.86, interactDist: 2.2, mapColor: '#22d3ee', emoji: '▶️', shortName: 'Recommencer ?' }
];

// --- Enregistrement du Niveau 1 : Salle de Classe (comportement inchangé) ---
LEVELS[1] = {
    id: 1,
    name: 'Salle de classe',
    shortBadge: '🏫 N1',
    headerTitle: 'HYDRO-DOOM : Salle de Classe — Atelier 1 (FEU = FÂCHÉ)',
    enemyNounPlural: 'BUGS',
    enemyNounSingular: 'Bug',
    enemyIconR1: '🟢',
    enemyIconR2: '🔥',
    cardButtonLabel: '🃏 Carte Bug',
    cardModalBadge: '🃏 CARTE BUG IRRITANT',
    bossName: "L'Examen de fin d'année",
    bossIntro: {
        subtitle: 'TERREUR DE LA CLASSE',
        title: "L'EXAMEN DE FIN D'ANNÉE",
        accent: '#60a5fa',
        glow: 'rgba(59, 130, 246, 0.80)'
    },
    bossBarLabel: '📝 EXAMEN',
    bossEnragedBarLabel: '⚡📝 EXAMEN',
    bossVictoryLine: "<div>📝 <strong>Examen :</strong> Vaincu !</div>",
    bossEnemyLabel: '📝 EXAMEN',
    bossEnragedEnemyLabel: '⚡📝 EXAMEN',
    bossThought: "« Je ne vais jamais y arriver... »",
    bossColor: '#2563eb',
    bossProjectileLabel: '📄 FEUILLE',
    bossInternalDamage: 18,
    bossAuraType: 'blue',
    hasLizard: true,
    hasSensory: true,
    hasBasketballs: false,
    lizardHomePos: LIZARD_HOME_POS,
    bossAttackMode: 'sheets',
    bossSoundType: 'horn',
    bossShortName: 'Examen',
    enrageSpawnsMinions: true,
    hasKnockdownStats: false,
    requiresIntroModal: false,
    toolsVictoryLabel: '🏫 <strong>Outils utilisés :</strong>',
    gameOverTip: '💡 Outils [E] ou Clic droit avant 100°C !',
    map: WORLD_MAP,
    scenarios: BUG_SCENARIOS,
    roundsConfig: ROUNDS_CONFIG,
    props: CLASSROOM_PROPS,
    stations: CLASSROOM_STATIONS,
    playerStart: { x: 2.25, y: 14.15, dirX: 0.681, dirY: -0.732, planeX: -0.483, planeY: -0.449 },
    safeZone: { pos: TENT_SAFE_ZONE_POS, avoidRadius: TENT_AVOID_RADIUS },
    getExtraBoxes: () => buildClassroomDoorBoxes(),
    getExtraDoors: () => buildClassroomSwingingDoors(),
    wallTextures: null,
    deskConfig: null,
    spriteDrawers: null,
    buildTextures: () => buildClassroomTextures(),
    drawProp: (c, propId, phase, ent) => drawClassroomProp(c, propId, phase, ent),
    renderBackdrop: (c, w, h, horizonY, heatTint, bossProx) => renderClassroomBackdrop(c, w, h, horizonY, heatTint, bossProx),
    renderFloorDecals: (c, horizonY, heatTint, bossProx) => renderClassroomFloorDecals(c, horizonY, heatTint, bossProx),
    renderForegroundHUD: (w, h) => renderClassroomForegroundHUD(w, h),
    renderMiniMapBase: (mCtx, mw, mh, tile) => renderClassroomMiniMapBase(mCtx, mw, mh, tile),
    updateStations: (dt) => updateClassroomStations(dt),
    resetStations: () => resetClassroomStations(),
    resetStationsBetweenRounds: () => {
        const st = gameState.stationState;
        if (st.inTent) exitCalmTent(true);
        if (st.onBike) exitStationaryBike();
        st.sensoryTimer = 0;
        st.drinkingTimer = 0;
        st.waterCooldown = 0;
        st.tentCooldown = 0;
        st.sensoryCooldown = 0;
    },
    isStationVisible: (stObj) => {
        const stState = gameState.stationState;
        if (stObj.id === 'level_exit_door') {
            return Boolean(gameState.levelCleared);
        }
        if (stObj.id === 'replay_level_sign') {
            return Boolean(gameState.levelReplayIdle);
        }
        if (stObj.id === 'water_gun_pickup') {
            return gameState.activeLevelId === 1 && gameState.currentRound === 1 && !gameState.hasWaterGun;
        }
        if (stObj.id === 'weighted_lizard' && (stState.lizardEquipped || stState.lizardFallAnim > 0.30)) return false;
        if (stObj.id === 'calm_tent' && stState.inTent) return false;
        if (stObj.id === 'stationary_bike' && stState.onBike) return false;
        return true;
    },
    handleInteract: () => handleClassroomInteract(),
    getNearestStation: () => getClassroomNearestStation(),
    getStationPromptLabel: (stObj) => getClassroomStationPromptLabel(stObj),
    getActiveStationExitPrompt: () => {
        const st = gameState.stationState;
        if (st.inTent) return `[E] ⛺ Sortir (${Math.ceil(st.tentTimer)}s)`;
        if (st.onBike) return '[E] 🚲 Descendre';
        return null;
    },
    isPlayerLockedInStation: () => gameState.stationState.inTent || gameState.stationState.onBike,
    isPlayerSafeInStation: () => gameState.stationState.inTent,
    canShoot: () => !(gameState.stationState.inTent || gameState.stationState.onBike || gameState.stationState.drinkingTimer > 0),
    getLockedMoveHint: () => gameState.stationState.inTent
        ? '⛺ [E] pour sortir'
        : '🚲 [E] pour descendre',
    round2Modal: {
        emoji: '⚡🔥👾',
        title: 'ROUND 2 / 3',
        desc: '6 Bugs plus rapides arrivent !',
        tip: '❄️ Chaleur -35% · Utilise [E] et Clic droit.',
        btnText: '🔥 ROUND 2'
    },
    round3Modal: {
        emoji: '📝📄❄️',
        title: "BOSS · L'EXAMEN",
        desc: "L'Examen apparaît au bout de la classe !",
        tip: '🧠 Clic droit : -chaleur et -18 PV au Boss.',
        btnText: '📝 COMBATTRE'
    },
    bossAuraThoughts: [
        { minProx: 0.20, posClass: 'top-[12%] left-[4%]', sizeClass: 'text-2xl sm:text-3xl md:text-4xl font-extrabold', textClass: 'text-sky-200', text: '💭 Pas capable...' },
        { minProx: 0.40, posClass: 'bottom-[16%] left-[4%]', sizeClass: 'text-2xl sm:text-3xl md:text-4xl font-extrabold', textClass: 'text-sky-300', text: '📉 Je vais rater...' },
        { minProx: 0.60, posClass: 'top-[40%] right-[4%]', sizeClass: 'text-3xl sm:text-4xl md:text-5xl font-extrabold', textClass: 'text-blue-200', text: "❓ J'ai tout oublié..." },
        { minProx: 0.78, posClass: 'bottom-[16%] right-[4%]', sizeClass: 'text-3xl sm:text-4xl md:text-5xl font-extrabold', textClass: 'text-cyan-200', text: '😰 Trop dur !' }
    ]
};
