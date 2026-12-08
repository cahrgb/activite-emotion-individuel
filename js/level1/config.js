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
// 1..14 = Murs pleine hauteur (tableau, fenêtres, porte, babillard, Coin Calme, bibliothèques, casiers)
// 20..23 = Mobilier mi-hauteur (pupitres, bureau du prof, table ordi, table d'art), 0 = Sol libre
const WORLD_MAP = [
    [1, 1, 1, 1,11, 2, 3,13,14, 4, 7, 1, 1, 1, 6, 1], // Row 0: Avant — Horloge/Règles (4), Tableau 5 cases (5..9), Babillard (10), Porte (14)
    [1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1], // Row 1: Allée avant
    [5, 0, 0, 0, 0, 0, 0,21,21, 0, 0, 0, 0, 0, 0, 1], // Row 2: Bureau du prof (7..8) + Fenêtre (0)
    [5, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 7], // Row 3: Allée avant + Babillard (15)
    [1, 0, 0,20,20, 0, 0, 0, 0, 0,20,20, 0, 0, 0, 7], // Row 4: Rangée 1 de pupitres
    [5, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1], // Row 5: Allée + Bouteilles d'eau (col 14)
    [5, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 7], // Row 6: Allée
    [1, 0, 0,20,20, 0, 0, 0, 0, 0,20,20, 0, 0, 0, 8], // Row 7: Rangée 2 de pupitres + Coin Calme (Bac sensoriel)
    [5, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 8], // Row 8: Vélo rouge (col 1) + Allée centrale + Tente Coin Calme (col 14)
    [5, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 8], // Row 9: Allée centrale + Lézard lourd Coin Calme
    [1, 0, 0,20,20, 0, 0, 0, 0, 0,20,20, 0, 0, 0, 8], // Row 10: Rangée 3 de pupitres
    [5, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1], // Row 11: Allée arrière
    [5, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0,12], // Row 12: Départ joueur (12.5, 7.5) + Armoire (15)
    [1, 0,22,22, 0, 0, 0, 0, 0, 0, 0, 0, 0,23, 0,12], // Row 13: Table ordi (2..3), Table d'art/globe (13)
    [1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1], // Row 14: Passage arrière
    [1, 9, 9, 9, 9, 1,10,10,10,10, 1, 9, 9, 9, 1, 1]  // Row 15: Mur du fond — Bibliothèques (1..4, 11..13) & Casiers (6..9)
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
        badgeText: 'R1/3 · FACILE',
        badgeClass: 'bg-emerald-800 text-emerald-100 border border-emerald-400 px-2 py-0.5 rounded font-pixel text-[9px] sm:text-[10px] tracking-wider shadow whitespace-nowrap',
        barClass: 'h-full bg-gradient-to-r from-cyan-500 to-emerald-400 transition-all duration-300',
        shortName: 'Facile',
        isBossRound: false,
        scenarioIndices: [0, 3, 4, 6, 7],
        positions: [
            { x: 1.5, y: 4.5 },
            { x: 1.5, y: 11.5 },
            { x: 5.5, y: 6.5 },
            { x: 5.5, y: 9.5 },
            { x: 8.5, y: 7.5 }
        ],
        bugHp: 30,
        bugSpeed: 0.75,
        bugDamage: 8,
        bugAttackInterval: 2.1,
        bugInitialCooldown: 1.3,
        bugAggroRange: 3.6,
        bugDeaggroRange: 5.2,
        bugScale: 0.86,
        startToast: '🟢 ROUND 1/3 · FACILE — 5 Bugs à arroser !'
    },
    2: {
        badgeText: 'R2/3 · DIFFICILE',
        badgeClass: 'bg-amber-800 text-amber-100 border border-amber-400 px-2 py-0.5 rounded font-pixel text-[9px] sm:text-[10px] tracking-wider shadow whitespace-nowrap',
        barClass: 'h-full bg-gradient-to-r from-amber-500 via-orange-500 to-red-600 transition-all duration-300',
        shortName: 'Difficile',
        isBossRound: false,
        scenarioIndices: [1, 2, 5, 8, 9, 0, 6, 7],
        positions: [
            { x: 1.5, y: 3.5 },
            { x: 1.5, y: 11.5 },
            { x: 3.5, y: 1.8 },
            { x: 3.5, y: 13.2 },
            { x: 5.5, y: 6.5 },
            { x: 5.5, y: 9.5 },
            { x: 8.5, y: 5.5 },
            { x: 8.5, y: 10.5 }
        ],
        bugHp: 45,
        bugSpeed: 1.28,
        bugDamage: 15,
        bugAttackInterval: 1.35,
        bugInitialCooldown: 0.9,
        bugAggroRange: 4.0,
        bugDeaggroRange: 5.6,
        bugScale: 0.94,
        startToast: '🔥 ROUND 2/3 · DIFFICILE — 8 gros Bugs rapides !'
    },
    3: {
        badgeText: 'R3/3 · EXAMEN FINAL',
        badgeClass: 'bg-blue-950 text-sky-200 border border-blue-400 px-2 py-0.5 rounded font-pixel text-[9px] sm:text-[10px] tracking-wider shadow whitespace-nowrap animate-pulse',
        barClass: 'h-full bg-gradient-to-r from-blue-700 via-indigo-500 to-sky-400 transition-all duration-300',
        shortName: "L'Examen de fin d'année",
        isBossRound: true,
        bossHp: 120,
        bossSpeed: 0.98,
        bossEnragedSpeed: 1.22,
        bossDamage: 20,
        bossAttackInterval: 1.45,
        bossEnragedAttackInterval: 1.25,
        bossAggroRange: 5.8,
        bossDeaggroRange: 7.6,
        bossScale: 2.05,
        bossPosition: { x: 5.5, y: 7.5 },
        startToast: "📝 ROUND 3/3 — AFFRONTE L'EXAMEN DE FIN D'ANNÉE !"
    }
};
// --- Accessoires décoratifs 3D statiques de la salle de classe ---
const CLASSROOM_PROPS = [
    { type: 'prop', propId: 'teacher_items', x: 2.5, y: 7.6, onDesk: true, deskX: 2, deskY: 7, deskTile: 21, deskHeight: 0.38, scale: 0.34 },
    { type: 'prop', propId: 'school_pc', x: 13.5, y: 2.5, onDesk: true, deskX: 13, deskY: 2, deskTile: 22, deskHeight: 0.35, scale: 0.36 },
    { type: 'prop', propId: 'school_pc', x: 13.5, y: 3.5, onDesk: true, deskX: 13, deskY: 3, deskTile: 22, deskHeight: 0.35, scale: 0.36 },
    { type: 'prop', propId: 'globe', x: 13.5, y: 13.5, onDesk: true, deskX: 13, deskY: 13, deskTile: 23, deskHeight: 0.33, scale: 0.35 },
    { type: 'prop', propId: 'plant', x: 1.45, y: 1.45, onDesk: false, scale: 0.62 },
    { type: 'prop', propId: 'recycling_bin', x: 1.55, y: 13.55, onDesk: false, scale: 0.45 }
];

// --- Les 5 moyens externes de la vraie classe (interactifs via E) ---
const CLASSROOM_STATIONS = [
    { id: 'water_bottles', type: 'prop', propId: 'water_bottles', x: 5.3, y: 14.25, onDesk: false, scale: 0.56, interactDist: 1.6, mapColor: '#38bdf8', emoji: '💧', shortName: 'Eau' },
    { id: 'calm_tent', type: 'prop', propId: 'calm_tent', x: 8.6, y: 14.15, onDesk: false, scale: 0.94, interactDist: 1.75, mapColor: '#06b6d4', emoji: '⛺', shortName: 'Tente' },
    { id: 'sensory_bin', type: 'prop', propId: 'sensory_bin', x: 7.35, y: 13.35, onDesk: false, scale: 0.44, interactDist: 1.5, mapColor: '#facc15', emoji: '🧸', shortName: 'Sensoriel' },
    { id: 'weighted_lizard', type: 'prop', propId: 'weighted_lizard', x: LIZARD_HOME_POS.x, y: LIZARD_HOME_POS.y, onDesk: false, scale: 0.48, interactDist: 1.5, mapColor: '#22c55e', emoji: '🦎', shortName: 'Lézard' },
    { id: 'stationary_bike', type: 'prop', propId: 'stationary_bike', x: 8.5, y: 1.65, onDesk: false, scale: 0.74, interactDist: 1.65, mapColor: '#ef4444', emoji: '🚲', shortName: 'Vélo' }
];

// --- Enregistrement du Niveau 1 : Salle de Classe (comportement inchangé) ---
LEVELS[1] = {
    id: 1,
    name: 'Salle de classe',
    shortBadge: '🏫 NIVEAU 1',
    headerTitle: 'HYDRO-DOOM : Salle de Classe — Atelier 1 (FEU = FÂCHÉ)',
    enemyNounPlural: 'BUGS',
    enemyNounSingular: 'Bug',
    enemyIconR1: '🟢',
    enemyIconR2: '🔥',
    cardButtonLabel: '🃏 Carte Bug',
    cardModalBadge: '🃏 CARTE BUG IRRITANT',
    bossName: "L'Examen de fin d'année",
    bossBarLabel: '📝 EXAMEN FINAL',
    bossEnragedBarLabel: '⚡📝 EXAMEN ENRAGÉ',
    bossVictoryLine: "<div>📝 <strong>Examen de fin d'année :</strong> Vaincu !</div>",
    bossEnemyLabel: "📝 EXAMEN DE FIN D'ANNÉE",
    bossEnragedEnemyLabel: "⚡📝 EXAMEN FINAL ENRAGÉ !",
    bossThought: "« Je ne vais jamais y arriver... »",
    bossColor: '#2563eb',
    bossProjectileLabel: "📄 FEUILLE D'EXAMEN",
    bossInternalDamage: 10,
    bossAuraType: 'blue',
    toolsVictoryLabel: '🏫 <strong>Outils de classe utilisés :</strong>',
    gameOverTip: "💡 Utilise la tente ⛺, l'eau 💧, le vélo 🚲 ou tes moyens internes (Clic droit) avant 100°C !",
    map: WORLD_MAP,
    scenarios: BUG_SCENARIOS,
    roundsConfig: ROUNDS_CONFIG,
    props: CLASSROOM_PROPS,
    stations: CLASSROOM_STATIONS,
    playerStart: { x: 12.5, y: 7.5, dirX: -1, dirY: 0, planeX: 0, planeY: 0.66 },
    safeZone: { pos: TENT_SAFE_ZONE_POS, avoidRadius: TENT_AVOID_RADIUS },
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
        if (st.inTent) exitCalmTent();
        if (st.onBike) exitStationaryBike();
        st.sensoryTimer = 0;
        st.drinkingTimer = 0;
        st.waterCooldown = 0;
        st.tentCooldown = 0;
        st.sensoryCooldown = 0;
    },
    isStationVisible: (stObj) => {
        const stState = gameState.stationState;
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
        ? '⛺ Immobile dans la tente — Appuie sur [E] pour sortir'
        : '🚲 Immobile sur le vélo — Appuie sur [E] pour descendre',
    round2Modal: {
        emoji: '⚡🔥👾',
        title: 'ROUND 2 / 3 · DIFFICILE',
        desc: '8 gros Bugs plus rapides et plus tenaces arrivent dans la classe !',
        tip: '❄️ Bonus : ton fusil refroidit de -35% avant la manche. Utilise les outils [E] et tes moyens internes (Clic droit) !',
        btnText: '🔥 LANCER LE ROUND 2'
    },
    round3Modal: {
        emoji: '📝📄❄️',
        title: "ROUND 3 / 3 · L'EXAMEN DE FIN D'ANNÉE",
        desc: "Une pile géante de feuilles d'examen (maths, français et notes en fractions) envahit la classe ! Quand il s'approche, tout devient bleu et le doute t'envahit...",
        tip: "🧠 Astuce Boss : tes moyens internes (Clic droit) refroidissent ton fusil, chassent le doute ET enlèvent 10 PV à l'Examen ! (Bonus -35% de chaleur)",
        btnText: "📝 AFFRONTER L'EXAMEN"
    },
    bossAuraThoughts: [
        { minProx: 0.15, posClass: 'top-[17%] left-[4%]', sizeClass: 'text-sm sm:text-base font-bold', borderClass: 'bg-blue-950/90 border border-sky-400/85 text-sky-100 px-2.5 py-0.5', text: '💭 « Je ne suis pas assez bon... »' },
        { minProx: 0.18, posClass: 'top-[60%] left-[4%]', sizeClass: 'text-sm sm:text-base font-bold', borderClass: 'bg-blue-950/90 border border-sky-400/85 text-sky-100 px-2.5 py-0.5', text: '📉 « Je vais sûrement échouer... »' },
        { minProx: 0.22, posClass: 'top-[46%] right-[4%]', sizeClass: 'text-sm sm:text-base font-bold', borderClass: 'bg-blue-950/90 border border-sky-400/85 text-sky-100 px-2.5 py-0.5', text: '❓ « J\'ai tout oublié... »' },
        { minProx: 0.33, posClass: 'top-[32%] left-[5%]', sizeClass: 'text-sm sm:text-base font-bold', borderClass: 'bg-blue-950/90 border border-sky-400/85 text-sky-100 px-3 py-0.5', text: '😟 « Les autres sont meilleurs que moi... »' },
        { minProx: 0.38, posClass: 'top-[62%] right-[4%]', sizeClass: 'text-sm sm:text-base font-bold', borderClass: 'bg-blue-950/90 border border-sky-400/85 text-sky-100 px-3 py-0.5', text: '📝 « Je ne comprends rien aux fractions... »' },
        { minProx: 0.44, posClass: 'top-[16%] left-[36%]', sizeClass: 'text-base sm:text-lg font-bold shadow-lg', borderClass: 'bg-blue-950/95 border-2 border-sky-300 text-sky-100 px-3 py-1', text: '😰 « Je ne vais jamais y arriver ! »' },
        { minProx: 0.54, posClass: 'top-[44%] left-[5%]', sizeClass: 'text-base sm:text-lg font-bold shadow-lg', borderClass: 'bg-blue-950/95 border-2 border-sky-300 text-sky-100 px-3 py-1', text: '💔 « Je ne suis pas capable... »' },
        { minProx: 0.58, posClass: 'top-[30%] right-[21%]', sizeClass: 'text-base sm:text-lg font-bold shadow-lg', borderClass: 'bg-blue-950/95 border-2 border-sky-300 text-sky-100 px-3 py-1', text: '🌀 « C\'est trop difficile pour moi ! »' },
        { minProx: 0.65, posClass: 'top-[72%] left-[5%]', sizeClass: 'text-base sm:text-lg font-extrabold shadow-[0_0_16px_rgba(59,130,246,0.75)]', borderClass: 'bg-indigo-950/95 border-2 border-blue-300 text-blue-100 px-3.5 py-1', text: '😞 « Je suis nul en maths et en français... »' },
        { minProx: 0.72, posClass: 'top-[76%] right-[5%]', sizeClass: 'text-base sm:text-lg font-extrabold shadow-[0_0_16px_rgba(59,130,246,0.75)]', borderClass: 'bg-indigo-950/95 border-2 border-blue-300 text-blue-100 px-3.5 py-1', text: '❄️ « Je vais avoir une mauvaise note ! »' },
        { minProx: 0.80, posClass: 'top-[22%] left-[25%]', sizeClass: 'text-lg sm:text-xl font-extrabold shadow-[0_0_16px_rgba(59,130,246,0.75)]', borderClass: 'bg-indigo-950/95 border-2 border-blue-300 text-blue-100 px-3.5 py-1', text: '💧 « Pourquoi j\'essaie encore ? »' },
        { minProx: 0.86, posClass: 'top-[83%] left-[18%]', sizeClass: 'text-lg sm:text-xl font-extrabold shadow-[0_0_16px_rgba(59,130,246,0.75)]', borderClass: 'bg-indigo-950/95 border-2 border-blue-300 text-blue-100 px-3.5 py-1', text: '😨 « Tout le monde va voir mes fautes ! »' }
    ]
};
