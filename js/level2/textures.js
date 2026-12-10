/***********************************************************************
 * TEXTURES PROCÉDURALES 64x64 DU GYMNASE (NIVEAU 2)
 ***********************************************************************/
const WALL_TEXTURES_L2 = {};
const DESK_CONFIG_L2 = {};

function makeGymTex(drawFn) {
    const c = document.createElement('canvas');
    c.width = TEX_SIZE;
    c.height = TEX_SIZE;
    const tctx = c.getContext('2d');
    tctx.imageSmoothingEnabled = false;
    drawFn(tctx);
    return c;
}

function drawGymWallBase(tctx) {
    // Haut crème/béton peint + bande supérieure bleue + tapis muraux bleus
    tctx.fillStyle = '#e2dcd0';
    tctx.fillRect(0, 0, 64, 34);
    tctx.fillStyle = '#1e3a8a';
    tctx.fillRect(0, 0, 64, 4);
    tctx.fillStyle = '#cbd5e1';
    tctx.fillRect(0, 32, 64, 2);

    // Tapis de protection muraux bleus (panneaux verticaux)
    tctx.fillStyle = '#1d4ed8';
    tctx.fillRect(0, 34, 64, 28);
    tctx.fillStyle = '#2563eb';
    for (let px = 2; px < 64; px += 16) {
        tctx.fillRect(px, 36, 12, 24);
    }
    tctx.fillStyle = '#0f172a';
    tctx.fillRect(0, 62, 64, 2);
}

function buildGymTextures() {
    if (WALL_TEXTURES_L2[1]) return;

    // 1 : Mur standard du gymnase avec tapis protecteurs bleus
    WALL_TEXTURES_L2[1] = makeGymTex((tctx) => {
        drawGymWallBase(tctx);
    });

    // 2 : Panier de basketball mural (panneau blanc + carré rouge + anneau orange)
    WALL_TEXTURES_L2[2] = makeGymTex((tctx) => {
        drawGymWallBase(tctx);
        // Support métallique
        tctx.fillStyle = '#475569';
        tctx.fillRect(30, 4, 4, 10);
        // Panneau blanc
        tctx.fillStyle = '#f8fafc';
        tctx.fillRect(14, 10, 36, 22);
        tctx.fillStyle = '#0f172a';
        tctx.fillRect(14, 10, 36, 1);
        tctx.fillRect(14, 31, 36, 1);
        tctx.fillRect(14, 10, 1, 22);
        tctx.fillRect(49, 10, 1, 22);
        // Carré rouge du tireur
        tctx.fillStyle = '#dc2626';
        tctx.fillRect(25, 18, 14, 10);
        tctx.fillStyle = '#f8fafc';
        tctx.fillRect(27, 20, 10, 6);
        // Anneau orange + filet blanc
        tctx.fillStyle = '#f97316';
        tctx.fillRect(26, 28, 12, 3);
        tctx.fillStyle = '#e2e8f0';
        for (let nx = 27; nx <= 36; nx += 3) {
            tctx.fillRect(nx, 31, 2, 7);
        }
    });

    // 3 : Tableau de score électronique du gymnase
    WALL_TEXTURES_L2[3] = makeGymTex((tctx) => {
        drawGymWallBase(tctx);
        tctx.fillStyle = '#0f172a';
        tctx.fillRect(6, 7, 52, 24);
        tctx.fillStyle = '#334155';
        tctx.fillRect(8, 9, 48, 20);
        // Chiffres LED rouges/verts
        tctx.fillStyle = '#ef4444';
        tctx.fillRect(12, 13, 12, 10);
        tctx.fillStyle = '#22c55e';
        tctx.fillRect(40, 13, 12, 10);
        tctx.fillStyle = '#fde047';
        tctx.fillRect(28, 11, 8, 5);
        tctx.fillStyle = '#f8fafc';
        tctx.fillRect(30, 19, 4, 4);
    });

    // 4 : Espaliers de gym en bois
    WALL_TEXTURES_L2[4] = makeGymTex((tctx) => {
        drawGymWallBase(tctx);
        tctx.fillStyle = '#92400e';
        tctx.fillRect(10, 6, 5, 56);
        tctx.fillRect(49, 6, 5, 56);
        tctx.fillStyle = '#d97706';
        for (let ry = 10; ry <= 56; ry += 7) {
            tctx.fillRect(14, ry, 36, 3);
        }
    });

    // 5 : Fenêtres hautes grillagées du gymnase
    WALL_TEXTURES_L2[5] = makeGymTex((tctx) => {
        drawGymWallBase(tctx);
        tctx.fillStyle = '#334155';
        tctx.fillRect(6, 8, 52, 18);
        tctx.fillStyle = '#7dd3fc';
        tctx.fillRect(8, 10, 22, 14);
        tctx.fillRect(34, 10, 22, 14);
        tctx.fillStyle = '#bae6fd';
        tctx.fillRect(10, 12, 8, 6);
        tctx.fillRect(36, 12, 8, 6);
    });

    // 6 : Portes doubles de sortie du gymnase (avec barre antipanique)
    WALL_TEXTURES_L2[6] = makeGymTex((tctx) => {
        drawGymWallBase(tctx);
        tctx.fillStyle = '#1e293b';
        tctx.fillRect(10, 14, 44, 48);
        tctx.fillStyle = '#b91c1c';
        tctx.fillRect(12, 16, 19, 44);
        tctx.fillRect(33, 16, 19, 44);
        tctx.fillStyle = '#93c5fd';
        tctx.fillRect(18, 22, 7, 12);
        tctx.fillRect(39, 22, 7, 12);
        // Barres horizontales gris métal
        tctx.fillStyle = '#e2e8f0';
        tctx.fillRect(13, 39, 17, 3);
        tctx.fillRect(34, 39, 17, 3);
    });

    // 7 : Gradins en bois repliés le long du mur
    WALL_TEXTURES_L2[7] = makeGymTex((tctx) => {
        drawGymWallBase(tctx);
        const colors = ['#d97706', '#b45309', '#92400e'];
        for (let row = 0; row < 4; row++) {
            tctx.fillStyle = colors[row % colors.length];
            tctx.fillRect(2, 34 + row * 7, 60, 5);
            tctx.fillStyle = '#451a03';
            tctx.fillRect(2, 39 + row * 7, 60, 2);
        }
    });

    // --- Obstacles mi-hauteur du gymnase ---
    // 20 : Tapis de gymnastique bleu épais
    DESK_CONFIG_L2[20] = {
        height: 0.20,
        topColor: '#2563eb',
        rimColor: '#93c5fd',
        texture: makeGymTex((tctx) => {
            tctx.fillStyle = '#1d4ed8';
            tctx.fillRect(0, 0, 64, 64);
            tctx.fillStyle = '#3b82f6';
            tctx.fillRect(4, 12, 56, 40);
            tctx.fillStyle = '#1e40af';
            tctx.fillRect(0, 0, 64, 6);
            tctx.fillRect(0, 58, 64, 6);
        })
    };

    // 21 : Banc suédois / banc d'équipe en bois
    DESK_CONFIG_L2[21] = {
        height: 0.25,
        topColor: '#d97706',
        rimColor: '#78350f',
        texture: makeGymTex((tctx) => {
            tctx.fillStyle = '#b45309';
            tctx.fillRect(0, 0, 64, 24);
            tctx.fillStyle = '#78350f';
            tctx.fillRect(0, 24, 64, 6);
            tctx.fillStyle = '#334155';
            tctx.fillRect(8, 30, 8, 34);
            tctx.fillRect(48, 30, 8, 34);
        })
    };

    // 22 : Cheval-sautoir (cuir brun + socle bois/métal)
    DESK_CONFIG_L2[22] = {
        height: 0.44,
        topColor: '#9a3412',
        rimColor: '#fdba74',
        texture: makeGymTex((tctx) => {
            tctx.fillStyle = '#7c2d12';
            tctx.fillRect(4, 0, 56, 26);
            tctx.fillStyle = '#9a3412';
            tctx.fillRect(6, 4, 52, 16);
            tctx.fillStyle = '#d97706';
            tctx.fillRect(10, 26, 44, 12);
            tctx.fillStyle = '#475569';
            tctx.fillRect(14, 38, 8, 26);
            tctx.fillRect(42, 38, 8, 26);
        })
    };
}

if (LEVELS[2]) {
    LEVELS[2].wallTextures = WALL_TEXTURES_L2;
    LEVELS[2].deskConfig = DESK_CONFIG_L2;
}
