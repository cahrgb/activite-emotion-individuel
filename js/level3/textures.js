/***********************************************************************
 * TEXTURES PROCÉDURALES 64x64 DE LA COUR DE RÉCRÉATION (NIVEAU 2)
 ***********************************************************************/
const WALL_TEXTURES_L3 = {};
const DESK_CONFIG_L3 = {};

function makeCourtyardTex(drawFn, hasTransparency = false) {
    const c = document.createElement('canvas');
    c.width = TEX_SIZE;
    c.height = TEX_SIZE;
    const tctx = c.getContext('2d');
    tctx.imageSmoothingEnabled = false;
    drawFn(tctx);
    c.hasTransparency = hasTransparency;
    return c;
}

function drawBrickSchoolBase(tctx, brickMain = '#4e342b', brickDark = '#3a251e', brickAlt = '#5d4035', mortar = '#271914') {
    // Bordure du toit gris foncé
    tctx.fillStyle = '#52525b';
    tctx.fillRect(0, 0, 64, 4);
    tctx.fillStyle = '#3f3f46';
    tctx.fillRect(0, 4, 64, 2);

    // Corps principal en briques
    tctx.fillStyle = mortar;
    tctx.fillRect(0, 6, 64, 49);

    for (let row = 0; row < 12; row++) {
        const y = 6 + row * 4;
        const offset = (row % 2) * 4;
        for (let bx = -offset; bx < 64; bx += 8) {
            const hash = (row * 7 + Math.floor((bx + 8) / 8) * 13) % 5;
            tctx.fillStyle = hash === 0 ? brickDark : (hash === 1 ? brickAlt : brickMain);
            tctx.fillRect(bx, y, 7, 3);
        }
    }

    // Fondation en béton blanc/gris clair au bas du mur
    tctx.fillStyle = '#d4d4d8';
    tctx.fillRect(0, 55, 64, 9);
    tctx.fillStyle = '#a1a1aa';
    tctx.fillRect(0, 55, 64, 1);
    tctx.fillStyle = '#e4e4e7';
    tctx.fillRect(0, 56, 64, 2);
}

function drawSchoolWindow(tctx, x, y, w, h) {
    tctx.fillStyle = '#e2e8f0';
    tctx.fillRect(x - 1, y - 1, w + 2, h + 2);
    tctx.fillStyle = '#1e3a8a';
    tctx.fillRect(x, y, w, h);
    tctx.fillStyle = '#60a5fa';
    tctx.fillRect(x + 2, y + 2, w - 4, h - 4);
    tctx.fillStyle = '#bfdbfe';
    tctx.fillRect(x + 3, y + 3, Math.max(2, Math.floor((w - 6) * 0.45)), Math.max(2, Math.floor((h - 6) * 0.45)));
    // Croisillons blancs
    tctx.fillStyle = '#f8fafc';
    tctx.fillRect(x + Math.floor(w / 2), y + 1, 1, h - 2);
    tctx.fillRect(x + 1, y + Math.floor(h / 2), w - 2, 1);
}

function drawChainLinkFenceLayer(tctx) {
    // Poteaux métalliques gris de la clôture
    tctx.fillStyle = '#94a3b8';
    tctx.fillRect(2, 27, 3, 37);
    tctx.fillRect(59, 27, 3, 37);
    tctx.fillStyle = '#cbd5e1';
    tctx.fillRect(0, 28, 64, 2);
    tctx.fillRect(0, 61, 64, 2);

    // Maillage losange de la clôture (transparent entre les fils)
    tctx.strokeStyle = 'rgba(203, 213, 225, 0.85)';
    tctx.lineWidth = 1;
    for (let x = -36; x < 96; x += 6) {
        tctx.beginPath();
        tctx.moveTo(x, 30);
        tctx.lineTo(x + 32, 62);
        tctx.moveTo(x + 32, 30);
        tctx.lineTo(x, 62);
        tctx.stroke();
    }
}

function buildCourtyardTextures() {
    if (WALL_TEXTURES_L3[1]) return;

    // 1 : Mur de brique brun foncé de l'école
    WALL_TEXTURES_L3[1] = makeCourtyardTex((tctx) => {
        drawBrickSchoolBase(tctx);
    });

    // 2 : Brique brun foncé + deux étages de fenêtres bleues à carreaux
    WALL_TEXTURES_L3[2] = makeCourtyardTex((tctx) => {
        drawBrickSchoolBase(tctx);
        drawSchoolWindow(tctx, 18, 12, 28, 16);
        drawSchoolWindow(tctx, 18, 34, 28, 16);
    });

    // 3 : Brique brun foncé + murale colorée en bas (comme derrière les balançoires sur la photo)
    WALL_TEXTURES_L3[3] = makeCourtyardTex((tctx) => {
        drawBrickSchoolBase(tctx);
        drawSchoolWindow(tctx, 22, 11, 20, 14);
        // Panneau murale colorée
        tctx.fillStyle = '#1e293b';
        tctx.fillRect(2, 33, 60, 21);
        tctx.fillStyle = '#38bdf8';
        tctx.fillRect(4, 35, 56, 17);
        // Collines vertes & vagues colorées
        tctx.fillStyle = '#22c55e';
        tctx.fillRect(4, 44, 56, 8);
        tctx.fillStyle = '#facc15';
        tctx.beginPath();
        tctx.arc(14, 40, 5, 0, Math.PI * 2);
        tctx.fill();
        tctx.fillStyle = '#f97316';
        tctx.fillRect(24, 41, 10, 11);
        tctx.fillStyle = '#ec4899';
        tctx.fillRect(36, 39, 9, 13);
        tctx.fillStyle = '#a855f7';
        tctx.fillRect(47, 42, 11, 10);
    });

    // 4 : Façade avec boîtier de la cloche d'école en hauteur
    WALL_TEXTURES_L3[4] = makeCourtyardTex((tctx) => {
        drawBrickSchoolBase(tctx);
        drawSchoolWindow(tctx, 18, 32, 28, 17);
        // Support et cloche murale d'école
        tctx.fillStyle = '#0f172a';
        tctx.fillRect(24, 10, 16, 14);
        tctx.fillStyle = '#fbbf24';
        tctx.beginPath();
        tctx.arc(32, 16, 6, 0, Math.PI * 2);
        tctx.fill();
        tctx.fillStyle = '#dc2626';
        tctx.fillRect(30, 22, 4, 4);
    });

    // 5 : Aile droite de l'école en brique orange/ocre avec fenêtres horizontales
    WALL_TEXTURES_L3[5] = makeCourtyardTex((tctx) => {
        drawBrickSchoolBase(tctx, '#b8683a', '#9a5029', '#cc7d48', '#6b3417');
        drawSchoolWindow(tctx, 6, 13, 52, 12);
        drawSchoolWindow(tctx, 6, 34, 52, 12);
    });

    // 6 : Porte d'entrée de l'école
    WALL_TEXTURES_L3[6] = makeCourtyardTex((tctx) => {
        drawBrickSchoolBase(tctx);
        // Auvent gris
        tctx.fillStyle = '#334155';
        tctx.fillRect(10, 14, 44, 5);
        // Cadre porte double
        tctx.fillStyle = '#1e293b';
        tctx.fillRect(14, 19, 36, 43);
        tctx.fillStyle = '#475569';
        tctx.fillRect(16, 21, 15, 39);
        tctx.fillRect(33, 21, 15, 39);
        // Vitres
        tctx.fillStyle = '#93c5fd';
        tctx.fillRect(19, 25, 9, 14);
        tctx.fillRect(36, 25, 9, 14);
        // Poignées argent
        tctx.fillStyle = '#e2e8f0';
        tctx.fillRect(29, 41, 2, 5);
        tctx.fillRect(33, 41, 2, 5);
        // Seuil béton
        tctx.fillStyle = '#cbd5e1';
        tctx.fillRect(10, 60, 44, 4);
    });

    // 7 : Clôture maillée + grand arbre feuillu vert (haut transparent pour le ciel)
    WALL_TEXTURES_L3[7] = makeCourtyardTex((tctx) => {
        // Tronc et cime d'arbre vert
        tctx.fillStyle = '#5c4033';
        tctx.fillRect(28, 30, 8, 30);
        tctx.fillStyle = '#166534';
        tctx.beginPath();
        tctx.arc(32, 22, 18, 0, Math.PI * 2);
        tctx.fill();
        tctx.fillStyle = '#15803d';
        tctx.beginPath();
        tctx.arc(22, 24, 13, 0, Math.PI * 2);
        tctx.arc(42, 24, 13, 0, Math.PI * 2);
        tctx.fill();
        tctx.fillStyle = '#22c55e';
        tctx.beginPath();
        tctx.arc(30, 16, 11, 0, Math.PI * 2);
        tctx.fill();
        drawChainLinkFenceLayer(tctx);
    }, true);

    // 8 : Clôture maillée + maison du voisinage au loin (haut transparent pour le ciel)
    WALL_TEXTURES_L3[8] = makeCourtyardTex((tctx) => {
        // Petite maison derrière la clôture
        tctx.fillStyle = '#e2e8f0';
        tctx.fillRect(14, 31, 36, 27);
        tctx.fillStyle = '#475569';
        tctx.beginPath();
        tctx.moveTo(10, 32);
        tctx.lineTo(32, 18);
        tctx.lineTo(54, 32);
        tctx.closePath();
        tctx.fill();
        tctx.fillStyle = '#60a5fa';
        tctx.fillRect(21, 37, 8, 8);
        tctx.fillRect(36, 37, 8, 8);
        drawChainLinkFenceLayer(tctx);
    }, true);

    // 9 : Clôture maillée + haie d'arbres denses verts (haut transparent pour le ciel)
    WALL_TEXTURES_L3[9] = makeCourtyardTex((tctx) => {
        tctx.fillStyle = '#14532d';
        tctx.beginPath();
        tctx.arc(16, 26, 16, 0, Math.PI * 2);
        tctx.arc(46, 28, 15, 0, Math.PI * 2);
        tctx.fill();
        tctx.fillStyle = '#166534';
        tctx.fillRect(0, 26, 64, 32);
        tctx.fillStyle = '#22c55e';
        tctx.beginPath();
        tctx.arc(28, 22, 13, 0, Math.PI * 2);
        tctx.arc(52, 24, 10, 0, Math.PI * 2);
        tctx.fill();
        drawChainLinkFenceLayer(tctx);
    }, true);

    // --- Obstacles mi-hauteur de la cour ---
    // 20 : Module de jeux bleu (gauche du gravier sur la photo)
    DESK_CONFIG_L3[20] = {
        height: 0.56,
        topColor: '#1d4ed8',
        rimColor: '#93c5fd',
        texture: makeCourtyardTex((tctx) => {
            tctx.fillStyle = '#2563eb';
            tctx.fillRect(0, 0, 64, 64);
            // Poteaux métalliques gris + barreaux jaunes/rouges
            tctx.fillStyle = '#cbd5e1';
            tctx.fillRect(2, 0, 5, 64);
            tctx.fillRect(57, 0, 5, 64);
            tctx.fillStyle = '#1e40af';
            tctx.fillRect(10, 10, 44, 24);
            tctx.fillStyle = '#facc15';
            for (let rx = 14; rx <= 50; rx += 9) {
                tctx.fillRect(rx, 14, 3, 18);
            }
            tctx.fillStyle = '#ef4444';
            tctx.fillRect(10, 38, 44, 6);
            tctx.fillStyle = '#93c5fd';
            tctx.fillRect(10, 46, 44, 18);
        })
    };

    // 21 : Glissade orange vif
    DESK_CONFIG_L3[21] = {
        height: 0.34,
        topColor: '#fb923c',
        rimColor: '#ea580c',
        texture: makeCourtyardTex((tctx) => {
            tctx.fillStyle = '#ea580c';
            tctx.fillRect(0, 0, 64, 64);
            tctx.fillStyle = '#f97316';
            tctx.fillRect(6, 4, 52, 36);
            tctx.fillStyle = '#fdba74';
            tctx.fillRect(12, 8, 40, 14);
            tctx.fillStyle = '#94a3b8';
            tctx.fillRect(6, 40, 6, 24);
            tctx.fillRect(52, 40, 6, 24);
        })
    };

    // 22 : Banc de cour bois & béton
    DESK_CONFIG_L3[22] = {
        height: 0.24,
        topColor: '#b45309',
        rimColor: '#78350f',
        texture: makeCourtyardTex((tctx) => {
            tctx.fillStyle = '#a16207';
            tctx.fillRect(0, 0, 64, 26);
            tctx.fillStyle = '#78350f';
            tctx.fillRect(0, 26, 64, 6);
            tctx.fillStyle = '#94a3b8';
            tctx.fillRect(8, 32, 10, 32);
            tctx.fillRect(46, 32, 10, 32);
        })
    };
}

if (LEVELS[3]) {
    LEVELS[3].wallTextures = WALL_TEXTURES_L3;
    LEVELS[3].deskConfig = DESK_CONFIG_L3;
}
