/***********************************************************************
 * TEXTURES PROCÉDURALES 64x64 — PROLOGUE : ARRIVÉE À L'ÉCOLE (AUTOBUS → CASIER)
 ***********************************************************************/
const MORNING_WALL_TEXTURES = {};
const MORNING_DESK_CONFIG = {};

function makeMorningTex(drawFn) {
    const c = document.createElement('canvas');
    c.width = TEX_SIZE;
    c.height = TEX_SIZE;
    const tctx = c.getContext('2d');
    tctx.imageSmoothingEnabled = false;
    drawFn(tctx);
    return c;
}

function drawSchoolBrickWall(tctx) {
    tctx.fillStyle = '#9a3412';
    tctx.fillRect(0, 0, 64, 64);
    tctx.fillStyle = '#b45309';
    for (let row = 0; row < 8; row++) {
        const y = row * 8;
        const offset = (row % 2) * 8;
        for (let x = -8; x < 64; x += 16) {
            tctx.fillStyle = (row + x) % 3 === 0 ? '#a13d19' : '#b84b22';
            tctx.fillRect(x + offset + 1, y + 1, 14, 6);
        }
    }
    // Bande de pierre en haut et en bas
    tctx.fillStyle = '#d6d3d1';
    tctx.fillRect(0, 0, 64, 5);
    tctx.fillStyle = '#a8a29e';
    tctx.fillRect(0, 58, 64, 6);
}

function drawCorridorWall(tctx) {
    tctx.fillStyle = '#f1f5f9';
    tctx.fillRect(0, 0, 64, 42);
    tctx.fillStyle = '#38bdf8';
    tctx.fillRect(0, 12, 64, 4);
    tctx.fillStyle = '#cbd5e1';
    tctx.fillRect(0, 42, 64, 18);
    tctx.fillStyle = '#475569';
    tctx.fillRect(0, 60, 64, 4);
}

function buildMorningTextures() {
    if (MORNING_WALL_TEXTURES[1]) return;

    // 1 : Mur de briques extérieur de l'école
    MORNING_WALL_TEXTURES[1] = makeMorningTex(drawSchoolBrickWall);

    // 2 : Plaque « GYMNASE » dans le corridor (avec flèche vers la gauche)
    MORNING_WALL_TEXTURES[2] = makeMorningTex((tctx) => {
        drawCorridorWall(tctx);
        tctx.fillStyle = '#7c2d12';
        tctx.fillRect(6, 14, 52, 18);
        tctx.strokeStyle = '#fb923c';
        tctx.lineWidth = 2;
        tctx.strokeRect(7, 15, 50, 16);
        tctx.fillStyle = '#fed7aa';
        tctx.font = 'bold 8px monospace';
        tctx.textAlign = 'center';
        tctx.textBaseline = 'middle';
        tctx.fillText('GYMNASE', 32, 23);
        tctx.fillStyle = '#f97316';
        tctx.fillRect(18, 36, 28, 6);
    });

    // 3 : Fenêtre extérieure de l'école
    MORNING_WALL_TEXTURES[3] = makeMorningTex((tctx) => {
        drawSchoolBrickWall(tctx);
        tctx.fillStyle = '#e2e8f0';
        tctx.fillRect(10, 12, 44, 34);
        tctx.fillStyle = '#7dd3fc';
        tctx.fillRect(13, 15, 38, 28);
        tctx.fillStyle = '#e2e8f0';
        tctx.fillRect(31, 15, 2, 28);
        tctx.fillRect(13, 28, 38, 2);
        tctx.fillStyle = 'rgba(255,255,255,0.45)';
        tctx.fillRect(15, 17, 12, 5);
    });

    // 4 : Clôture / arbres bordant la cour avant
    MORNING_WALL_TEXTURES[4] = makeMorningTex((tctx) => {
        tctx.fillStyle = '#bae6fd';
        tctx.fillRect(0, 0, 64, 30);
        tctx.fillStyle = '#15803d';
        tctx.fillRect(0, 16, 64, 24);
        tctx.fillStyle = '#166534';
        for (let x = 4; x < 64; x += 14) {
            tctx.beginPath();
            tctx.arc(x + 4, 18, 9, 0, Math.PI * 2);
            tctx.fill();
        }
        // Clôture métallique
        tctx.fillStyle = '#64748b';
        tctx.fillRect(0, 36, 64, 28);
        tctx.fillStyle = '#94a3b8';
        for (let x = 0; x < 64; x += 8) {
            tctx.fillRect(x, 36, 2, 28);
        }
        tctx.fillRect(0, 42, 64, 2);
        tctx.fillRect(0, 56, 64, 2);
    });

    // 5 : Intérieur du Gymnase (parquet + mur sport + panneau basket visible à travers la porte)
    MORNING_WALL_TEXTURES[5] = makeMorningTex((tctx) => {
        tctx.fillStyle = '#fef3c7';
        tctx.fillRect(0, 0, 64, 34);
        tctx.fillStyle = '#1d4ed8';
        tctx.fillRect(0, 34, 64, 30);
        // Panneau & panier de basket au fond
        tctx.fillStyle = '#f8fafc';
        tctx.fillRect(20, 10, 24, 16);
        tctx.strokeStyle = '#ea580c';
        tctx.lineWidth = 2;
        tctx.strokeRect(20, 10, 24, 16);
        tctx.strokeRect(27, 17, 10, 7);
        tctx.fillStyle = '#ea580c';
        tctx.fillRect(26, 25, 12, 3);
        tctx.strokeStyle = '#e2e8f0';
        tctx.lineWidth = 1;
        tctx.beginPath();
        tctx.moveTo(28, 28); tctx.lineTo(30, 35);
        tctx.moveTo(36, 28); tctx.lineTo(34, 35);
        tctx.stroke();
    });

    // 6 : CASIER FISSURÉ (Porte secrète #1 — semble être un casier bleu mais avec fissure & éclat cyan)
    MORNING_WALL_TEXTURES[6] = makeMorningTex((tctx) => {
        drawCorridorWall(tctx);
        for (let i = 0; i < 3; i++) {
            const lx = 3 + i * 20;
            tctx.fillStyle = i === 1 ? '#1e40af' : '#1d4ed8';
            tctx.fillRect(lx, 6, 18, 54);
            tctx.strokeStyle = '#1e3a8a';
            tctx.lineWidth = 1;
            tctx.strokeRect(lx, 6, 18, 54);
            tctx.fillStyle = '#0f172a';
            tctx.fillRect(lx + 4, 12, 10, 2);
            tctx.fillRect(lx + 4, 16, 10, 2);
            tctx.fillStyle = '#cbd5e1';
            tctx.fillRect(lx + 13, 30, 3, 7);
        }
        // Indice subtil : fissure sombre et petit reflet cyan dans le casier central
        tctx.strokeStyle = '#090d16';
        tctx.lineWidth = 1.6;
        tctx.beginPath();
        tctx.moveTo(29, 20);
        tctx.lineTo(33, 28);
        tctx.lineTo(28, 37);
        tctx.lineTo(34, 46);
        tctx.stroke();
        tctx.fillStyle = '#22d3ee';
        tctx.fillRect(31, 33, 2, 3);
    });

    // 7 : Mur de corridor d'école
    MORNING_WALL_TEXTURES[7] = makeMorningTex(drawCorridorWall);

    // 8 : Rangée de casiers bleus standard
    MORNING_WALL_TEXTURES[8] = makeMorningTex((tctx) => {
        drawCorridorWall(tctx);
        for (let i = 0; i < 3; i++) {
            const lx = 3 + i * 20;
            tctx.fillStyle = '#1d4ed8';
            tctx.fillRect(lx, 6, 18, 54);
            tctx.strokeStyle = '#1e3a8a';
            tctx.lineWidth = 1;
            tctx.strokeRect(lx, 6, 18, 54);
            // Fentes d'aération
            tctx.fillStyle = '#0f172a';
            tctx.fillRect(lx + 4, 12, 10, 2);
            tctx.fillRect(lx + 4, 16, 10, 2);
            // Poignée
            tctx.fillStyle = '#cbd5e1';
            tctx.fillRect(lx + 13, 30, 3, 7);
        }
    });

    // 9 : MON CASIER (mis en évidence en cyan/doré avec étoile)
    MORNING_WALL_TEXTURES[9] = makeMorningTex((tctx) => {
        drawCorridorWall(tctx);
        // Casier central doré/cyan brillant
        tctx.fillStyle = '#0284c7';
        tctx.fillRect(4, 6, 18, 54);
        tctx.fillRect(42, 6, 18, 54);

        tctx.fillStyle = '#06b6d4';
        tctx.fillRect(22, 4, 20, 56);
        tctx.strokeStyle = '#facc15';
        tctx.lineWidth = 2;
        tctx.strokeRect(23, 5, 18, 54);

        // Fentes + étoile + poignée
        tctx.fillStyle = '#0f172a';
        tctx.fillRect(26, 11, 12, 2);
        tctx.fillRect(26, 15, 12, 2);
        tctx.fillStyle = '#fef08a';
        tctx.font = 'bold 10px monospace';
        tctx.textAlign = 'center';
        tctx.fillText('★', 32, 29);
        tctx.fillStyle = '#facc15';
        tctx.fillRect(36, 33, 3, 8);
    });

    // 10 : Babillard de corridor
    MORNING_WALL_TEXTURES[10] = makeMorningTex((tctx) => {
        drawCorridorWall(tctx);
        tctx.fillStyle = '#92400e';
        tctx.fillRect(6, 10, 52, 32);
        tctx.fillStyle = '#d97706';
        tctx.fillRect(9, 13, 46, 26);
        tctx.fillStyle = '#fef08a';
        tctx.fillRect(13, 16, 12, 10);
        tctx.fillStyle = '#bae6fd';
        tctx.fillRect(29, 18, 14, 12);
        tctx.fillStyle = '#fecdd3';
        tctx.fillRect(45, 15, 8, 12);
    });

    // 11 : Plaque / encadrement de classe dans le corridor (« CLASSE »)
    MORNING_WALL_TEXTURES[11] = makeMorningTex((tctx) => {
        drawCorridorWall(tctx);
        // Encadrement bois + panneau bleu « CLASSE »
        tctx.fillStyle = '#1e3a8a';
        tctx.fillRect(8, 14, 48, 18);
        tctx.strokeStyle = '#facc15';
        tctx.lineWidth = 2;
        tctx.strokeRect(9, 15, 46, 16);
        tctx.fillStyle = '#fef08a';
        tctx.font = 'bold 9px monospace';
        tctx.textAlign = 'center';
        tctx.textBaseline = 'middle';
        tctx.fillText('CLASSE', 32, 23);
        // Flèche vers la porte ouverte
        tctx.fillStyle = '#22c55e';
        tctx.fillRect(20, 36, 24, 6);
    });

    // 12 : Pilier architectural d'entrée (brique + pilastre pierre + fenêtre latérale)
    MORNING_WALL_TEXTURES[12] = makeMorningTex((tctx) => {
        drawSchoolBrickWall(tctx);
        // Pilastre de pierre claire encadrant l'entrée
        tctx.fillStyle = '#e7e5e4';
        tctx.fillRect(6, 0, 52, 64);
        tctx.fillStyle = '#d6d3d1';
        tctx.fillRect(6, 0, 3, 64);
        tctx.fillRect(55, 0, 3, 64);
        // Bandeau bleu d'entrée en haut (aligné avec le linteau ÉCOLE)
        tctx.fillStyle = '#1e3a8a';
        tctx.fillRect(0, 0, 64, 16);
        tctx.fillStyle = '#facc15';
        tctx.fillRect(0, 15, 64, 2);
        // Grande fenêtre latérale vitrée
        tctx.fillStyle = '#1e3a8a';
        tctx.fillRect(14, 21, 36, 36);
        tctx.fillStyle = '#7dd3fc';
        tctx.fillRect(17, 24, 30, 30);
        tctx.fillStyle = 'rgba(255,255,255,0.45)';
        tctx.fillRect(19, 26, 9, 26);
        // Soubassement pierre
        tctx.fillStyle = '#a8a29e';
        tctx.fillRect(0, 58, 64, 6);
    });

    // Helper pour dessiner un vantail vitré semi-transparent (gauche ou droit)
    const makeGlassDoorLeaf = (isLeft) => {
        const tex = makeMorningTex((tctx) => {
            // Laisse y=0..16 transparent pour le linteau fixe au-dessus
            // Cadre extérieur aluminium bleu-marine
            tctx.fillStyle = '#1e3a8a';
            tctx.fillRect(0, 16, 64, 48);
            // Vitre semi-transparente (on voit le corridor à travers !)
            tctx.clearRect(6, 20, 52, 26);
            tctx.fillStyle = 'rgba(125, 211, 252, 0.34)';
            tctx.fillRect(6, 20, 52, 26);
            // Reflet diagonal subtil sur la vitre
            tctx.fillStyle = 'rgba(255, 255, 255, 0.28)';
            tctx.fillRect(10, 22, 8, 22);
            // Panneau inférieur métallique bleu
            tctx.fillStyle = '#1d4ed8';
            tctx.fillRect(4, 46, 56, 16);
            // Plaque de protection inox en bas
            tctx.fillStyle = '#94a3b8';
            tctx.fillRect(4, 57, 56, 5);
            // Barre poussoir horizontale argentée
            tctx.fillStyle = '#e2e8f0';
            tctx.fillRect(8, 41, 48, 4);
            tctx.fillStyle = '#64748b';
            tctx.fillRect(8, 45, 48, 1);
            // Poignée verticale côté centre (bord droit pour porte gauche, bord gauche pour porte droite)
            tctx.fillStyle = '#f8fafc';
            const handleX = isLeft ? 54 : 6;
            tctx.fillRect(handleX, 34, 4, 12);
            // Joint central noir entre les deux portes
            tctx.fillStyle = '#0f172a';
            tctx.fillRect(isLeft ? 62 : 0, 16, 2, 48);
        });
        tex.hasTransparency = true;
        return tex;
    };

    // 13 : PANNEAU D'ENTRETIEN FISSURÉ (Porte secrète #2 dans le corridor de la Cour)
    MORNING_WALL_TEXTURES[13] = makeMorningTex((tctx) => {
        drawCorridorWall(tctx);
        // Trappe d'entretien encastrée dans le mur
        tctx.fillStyle = '#cbd5e1';
        tctx.fillRect(14, 10, 36, 48);
        tctx.strokeStyle = '#64748b';
        tctx.lineWidth = 2;
        tctx.strokeRect(14, 10, 36, 48);
        // Jointures et petite lueur ambre/rouge derrière la trappe
        tctx.fillStyle = '#475569';
        tctx.fillRect(18, 18, 28, 3);
        tctx.fillRect(18, 24, 28, 3);
        tctx.fillStyle = '#f59e0b';
        tctx.fillRect(43, 33, 3, 5);
        tctx.strokeStyle = '#0f172a';
        tctx.lineWidth = 1.4;
        tctx.beginPath();
        tctx.moveTo(22, 34);
        tctx.lineTo(28, 42);
        tctx.lineTo(25, 50);
        tctx.stroke();
    });

    // 14 : Mur intérieur des salles cachées (technique sombre + bande lumineuse cyan)
    MORNING_WALL_TEXTURES[14] = makeMorningTex((tctx) => {
        tctx.fillStyle = '#1e293b';
        tctx.fillRect(0, 0, 64, 64);
        tctx.fillStyle = '#0f172a';
        tctx.fillRect(0, 0, 64, 8);
        tctx.fillRect(0, 52, 64, 12);
        tctx.fillStyle = '#06b6d4';
        tctx.fillRect(0, 26, 64, 3);
        tctx.fillStyle = '#334155';
        for (let px = 4; px < 64; px += 16) {
            tctx.fillRect(px, 12, 12, 10);
            tctx.fillRect(px, 34, 12, 14);
        }
    });

    // 15 : Aperçu extérieur Cour de Récré (ciel bleu, arbres verts et clôture au bout du corridor)
    MORNING_WALL_TEXTURES[15] = makeMorningTex((tctx) => {
        tctx.fillStyle = '#38bdf8';
        tctx.fillRect(0, 0, 64, 34);
        tctx.fillStyle = '#bae6fd';
        tctx.fillRect(0, 22, 64, 12);
        // Arbres verts
        tctx.fillStyle = '#15803d';
        tctx.beginPath();
        tctx.arc(16, 28, 12, 0, Math.PI * 2);
        tctx.arc(48, 26, 13, 0, Math.PI * 2);
        tctx.fill();
        // Sol cour + clôture
        tctx.fillStyle = '#16a34a';
        tctx.fillRect(0, 34, 64, 30);
        tctx.fillStyle = '#64748b';
        for (let x = 2; x < 64; x += 8) {
            tctx.fillRect(x, 30, 1.5, 22);
        }
        tctx.fillRect(0, 36, 64, 1.5);
        tctx.fillRect(0, 48, 64, 1.5);
    });

    // 16 : Mur de brique extérieur côté cour
    MORNING_WALL_TEXTURES[16] = makeMorningTex(drawSchoolBrickWall);

    // 18 : MON CASIER OUVERT (avec sac à dos, boîte à lunch et cahiers déposés dedans !)
    MORNING_WALL_TEXTURES[18] = makeMorningTex((tctx) => {
        drawCorridorWall(tctx);
        // Casiers voisins fermés
        tctx.fillStyle = '#0284c7';
        tctx.fillRect(4, 6, 16, 54);
        tctx.fillRect(44, 6, 16, 54);

        // Intérieur sombre du casier ouvert au centre
        tctx.fillStyle = '#0f172a';
        tctx.fillRect(20, 5, 24, 55);
        tctx.strokeStyle = '#38bdf8';
        tctx.lineWidth = 2;
        tctx.strokeRect(20, 5, 24, 55);

        // Tablette du haut : boîte à lunch rouge + cahiers empilés
        tctx.fillStyle = '#64748b';
        tctx.fillRect(21, 22, 22, 2);
        tctx.fillStyle = '#ef4444';
        tctx.fillRect(23, 13, 10, 9);
        tctx.fillStyle = '#facc15';
        tctx.fillRect(34, 15, 8, 7);
        tctx.fillStyle = '#38bdf8';
        tctx.fillRect(34, 11, 8, 4);

        // Crochet & sac à dos suspendu au milieu
        tctx.fillStyle = '#22c55e';
        tctx.fillRect(24, 27, 16, 20);
        tctx.fillStyle = '#15803d';
        tctx.fillRect(26, 36, 12, 8);
        // Chaussures / affaires en bas
        tctx.fillStyle = '#f8fafc';
        tctx.fillRect(23, 52, 8, 6);
        tctx.fillRect(33, 52, 8, 6);

        // Tranche de la porte ouverte sur le côté gauche
        tctx.fillStyle = '#06b6d4';
        tctx.fillRect(16, 5, 4, 55);
    });

    // 19 : Intérieur de la salle de classe ouverte (mur crème + tableau vert visible par la porte !)
    MORNING_WALL_TEXTURES[19] = makeMorningTex((tctx) => {
        // Mur crème lumineux de la classe (cohérent avec Niveau 1)
        tctx.fillStyle = '#f5efe4';
        tctx.fillRect(0, 0, 64, 44);
        tctx.fillStyle = '#93c5fd';
        tctx.fillRect(0, 5, 64, 3);
        // Tableau vert au milieu
        tctx.fillStyle = '#92400e';
        tctx.fillRect(4, 12, 56, 28);
        tctx.fillStyle = '#14532d';
        tctx.fillRect(7, 15, 50, 22);
        // Texte craie sur le tableau
        tctx.fillStyle = '#fde68a';
        tctx.font = 'bold 7px monospace';
        tctx.textAlign = 'center';
        tctx.fillText('BIENVENUE', 32, 24);
        tctx.fillStyle = '#ffffff';
        tctx.fillRect(14, 30, 36, 2);
        // Lambris bois clair + plinthe
        tctx.fillStyle = '#c9935b';
        tctx.fillRect(0, 44, 64, 17);
        tctx.fillStyle = '#6b4220';
        tctx.fillRect(0, 61, 64, 3);
    });

    // =========================================================================
    // AUTOBUS SCOLAIRE 3D MARCHABLE (murs fins AABB + fenêtres transparentes)
    // =========================================================================
    const makeBusTex = (tw, th, drawFn, hasAlpha = false) => {
        const c = document.createElement('canvas');
        c.width = tw;
        c.height = th;
        const tctx = c.getContext('2d');
        tctx.imageSmoothingEnabled = false;
        drawFn(tctx, tw, th);
        if (hasAlpha) c.hasTransparency = true;
        return c;
    };

    const cutGlassWindow = (tctx, wx, wy, ww, wh, isInterior = false) => {
        tctx.fillStyle = isInterior ? '#1e293b' : '#0f172a';
        tctx.fillRect(wx, wy, ww, wh);
        tctx.clearRect(wx + 2, wy + 2, ww - 4, wh - 4);
        tctx.fillStyle = isInterior ? 'rgba(186, 230, 253, 0.14)' : 'rgba(186, 230, 253, 0.22)';
        tctx.fillRect(wx + 2, wy + 2, ww - 4, wh - 4);
        // Reflet subtil en coin
        tctx.fillStyle = 'rgba(255, 255, 255, 0.20)';
        tctx.fillRect(wx + 4, wy + 4, Math.max(3, Math.floor((ww - 8) * 0.30)), 3);
        // Barre de fenêtre coulissante
        tctx.fillStyle = '#0f172a';
        tctx.fillRect(wx + 2, wy + Math.floor(wh * 0.52), ww - 4, 1.5);
    };

    const drawBusWheelHiRes = (tctx, cx, bottomY, r) => {
        const cy = bottomY - r;
        tctx.fillStyle = '#090d16';
        tctx.beginPath();
        tctx.arc(cx, cy, r + 3, Math.PI, 0);
        tctx.lineTo(cx + r + 3, bottomY - 4);
        tctx.lineTo(cx - r - 3, bottomY - 4);
        tctx.closePath();
        tctx.fill();
        tctx.fillStyle = '#111827';
        tctx.beginPath();
        tctx.arc(cx, cy, r, 0, Math.PI * 2);
        tctx.fill();
        tctx.fillStyle = '#eab308';
        tctx.beginPath();
        tctx.arc(cx, cy, r * 0.50, 0, Math.PI * 2);
        tctx.fill();
        tctx.fillStyle = '#1e293b';
        tctx.beginPath();
        tctx.arc(cx, cy, r * 0.22, 0, Math.PI * 2);
        tctx.fill();
    };

    // 1a. Pare-brise AVANT extérieur (96x96)
    const frontExt = makeBusTex(96, 96, (tctx) => {
        tctx.fillStyle = '#facc15';
        tctx.fillRect(0, 0, 96, 88);
        tctx.fillStyle = '#fef08a';
        tctx.fillRect(0, 0, 96, 7);
        tctx.fillStyle = '#ef4444';
        tctx.fillRect(5, 9, 9, 7);
        tctx.fillRect(82, 9, 9, 7);
        tctx.fillStyle = '#f59e0b';
        tctx.fillRect(15, 9, 7, 7);
        tctx.fillRect(74, 9, 7, 7);
        tctx.fillStyle = '#0f172a';
        tctx.fillRect(24, 8, 48, 10);
        tctx.fillStyle = '#fef08a';
        tctx.font = 'bold 8px monospace';
        tctx.textAlign = 'center';
        tctx.textBaseline = 'middle';
        tctx.fillText('ÉCOLIERS', 48, 13);
        // 2 panneaux pare-brise transparents
        cutGlassWindow(tctx, 7, 21, 39, 30, false);
        cutGlassWindow(tctx, 50, 21, 39, 30, false);
        tctx.fillStyle = '#0f172a';
        tctx.fillRect(46, 21, 4, 30);
        // Essuie-glaces
        tctx.fillRect(18, 45, 16, 2);
        tctx.fillRect(60, 45, 16, 2);
        // Bas de cabine sous pare-brise
        tctx.fillStyle = '#eab308';
        tctx.fillRect(0, 52, 96, 34);
        tctx.fillStyle = '#0f172a';
        tctx.fillRect(0, 82, 96, 7);
    }, true);

    // 1b. Pare-brise AVANT intérieur (96x96, miroir de frontExt)
    const frontInt = makeBusTex(96, 96, (tctx) => {
        tctx.fillStyle = '#334155';
        tctx.fillRect(0, 0, 96, 21);
        tctx.fillStyle = '#0f172a';
        tctx.fillRect(0, 18, 96, 3);
        // Pare-soleil conducteur (côté gauche en regardant devant -> x: 56..86 car u=1 est north/droite, u=0 est south/gauche!)
        tctx.fillStyle = '#0f172a';
        tctx.fillRect(10, 4, 28, 7);
        // Rétroviseur intérieur centré
        tctx.fillStyle = '#0f172a';
        tctx.fillRect(36, 7, 24, 8);
        tctx.fillStyle = '#38bdf8';
        tctx.fillRect(38, 9, 20, 4);
        // 2 panneaux pare-brise transparents (exactement alignés sur frontExt!)
        cutGlassWindow(tctx, 7, 21, 39, 30, true);
        cutGlassWindow(tctx, 50, 21, 39, 30, true);
        tctx.fillStyle = '#0f172a';
        tctx.fillRect(46, 21, 4, 30);
        // Tableau de bord / cloison basse intérieure
        tctx.fillStyle = '#1e293b';
        tctx.fillRect(0, 51, 96, 45);
        tctx.fillStyle = '#0f172a';
        tctx.fillRect(0, 51, 96, 4);
    }, true);

    // 2a. Face ARRIÈRE extérieure (96x96, 3 vitres transparentes)
    const rearExt = makeBusTex(96, 96, (tctx) => {
        tctx.fillStyle = '#facc15';
        tctx.fillRect(0, 0, 96, 86);
        tctx.fillStyle = '#fef08a';
        tctx.fillRect(0, 0, 96, 7);
        tctx.fillStyle = '#ef4444';
        tctx.fillRect(6, 9, 9, 7);
        tctx.fillRect(81, 9, 9, 7);
        tctx.fillStyle = '#f59e0b';
        tctx.fillRect(16, 9, 7, 7);
        tctx.fillRect(73, 9, 7, 7);
        tctx.fillStyle = '#0f172a';
        tctx.fillRect(24, 8, 48, 10);
        tctx.fillStyle = '#fef08a';
        tctx.font = 'bold 8px monospace';
        tctx.textAlign = 'center';
        tctx.textBaseline = 'middle';
        tctx.fillText('AUTOBUS', 48, 13);
        tctx.strokeStyle = '#1e293b';
        tctx.lineWidth = 2;
        tctx.strokeRect(34, 21, 28, 57);
        cutGlassWindow(tctx, 8, 22, 22, 24, false);
        cutGlassWindow(tctx, 37, 22, 22, 24, false);
        cutGlassWindow(tctx, 66, 22, 22, 24, false);
        tctx.fillStyle = '#0f172a';
        tctx.fillRect(55, 52, 4, 8);
        tctx.fillRect(0, 51, 96, 4);
        tctx.fillRect(0, 59, 96, 2.5);
        tctx.fillStyle = '#ef4444';
        tctx.fillRect(9, 65, 11, 7);
        tctx.fillRect(76, 65, 11, 7);
        tctx.fillStyle = '#f59e0b';
        tctx.fillRect(22, 66, 7, 5);
        tctx.fillRect(67, 66, 7, 5);
        tctx.fillStyle = '#0f172a';
        tctx.fillRect(2, 79, 92, 8);
        tctx.fillStyle = '#111827';
        tctx.fillRect(8, 86, 14, 10);
        tctx.fillRect(74, 86, 14, 10);
    }, true);

    // 2b. Face ARRIÈRE intérieure (96x96, mêmes 3 vitres transparentes)
    const rearInt = makeBusTex(96, 96, (tctx) => {
        tctx.fillStyle = '#eab308';
        tctx.fillRect(0, 0, 96, 52);
        tctx.fillStyle = '#fef08a';
        tctx.fillRect(0, 0, 96, 5);
        tctx.fillStyle = '#334155';
        tctx.fillRect(0, 52, 96, 44);
        tctx.strokeStyle = '#0f172a';
        tctx.lineWidth = 2;
        tctx.strokeRect(34, 21, 28, 60);
        cutGlassWindow(tctx, 8, 22, 22, 24, true);
        cutGlassWindow(tctx, 37, 22, 22, 24, true);
        cutGlassWindow(tctx, 66, 22, 22, 24, true);
        // Poignée rouge d'issue de secours
        tctx.fillStyle = '#ef4444';
        tctx.fillRect(54, 54, 5, 9);
    }, true);

    // 3a. Flanc TROTTOIR extérieur (224x96, y=7.71..9.89 derrière la porte droite)
    const curbWins = [12, 54, 96, 138, 180];
    const curbExt = makeBusTex(224, 96, (tctx) => {
        tctx.fillStyle = '#facc15';
        tctx.fillRect(0, 0, 224, 83);
        tctx.fillStyle = '#fef08a';
        tctx.fillRect(0, 0, 224, 7);
        tctx.fillStyle = '#eab308';
        tctx.fillRect(0, 7, 224, 3);
        tctx.fillStyle = '#0f172a';
        tctx.fillRect(0, 50, 224, 4);
        tctx.fillRect(0, 58, 224, 2.5);
        tctx.fillStyle = '#ca8a04';
        tctx.fillRect(0, 75, 224, 8);
        curbWins.forEach((wx) => cutGlassWindow(tctx, wx, 16, 32, 29, false));
        tctx.fillStyle = '#0f172a';
        tctx.font = 'bold 6px monospace';
        tctx.textAlign = 'center';
        tctx.fillText('ÉCOLIERS', 112, 68);
        tctx.fillStyle = '#ef4444';
        tctx.fillRect(4, 66, 7, 4);
        drawBusWheelHiRes(tctx, 62, 96, 15);
    }, true);

    // 3b. Flanc TROTTOIR intérieur (224x96, miroir exact : x_int = 224 - wx - 32)
    const curbInt = makeBusTex(224, 96, (tctx) => {
        tctx.fillStyle = '#eab308';
        tctx.fillRect(0, 0, 224, 50);
        tctx.fillStyle = '#fef08a';
        tctx.fillRect(0, 0, 224, 5);
        tctx.fillStyle = '#334155';
        tctx.fillRect(0, 50, 224, 46);
        tctx.fillStyle = '#0f172a';
        tctx.fillRect(0, 48, 224, 3);
        curbWins.forEach((wx) => cutGlassWindow(tctx, 224 - wx - 32, 16, 32, 29, true));
    }, true);

    // 4a. Flanc RUE / CONDUCTEUR extérieur (304x96, y=6.81..9.89)
    const streetWins = [
        { x: 10, w: 36 },
        { x: 56, w: 32 },
        { x: 96, w: 32 },
        { x: 136, w: 32 },
        { x: 176, w: 32 },
        { x: 216, w: 32 },
        { x: 256, w: 32 }
    ];
    const streetExt = makeBusTex(304, 96, (tctx) => {
        tctx.fillStyle = '#facc15';
        tctx.fillRect(0, 0, 304, 83);
        tctx.fillStyle = '#fef08a';
        tctx.fillRect(0, 0, 304, 7);
        tctx.fillStyle = '#eab308';
        tctx.fillRect(0, 7, 304, 3);
        tctx.fillStyle = '#0f172a';
        tctx.fillRect(0, 50, 304, 4);
        tctx.fillRect(0, 58, 304, 2.5);
        tctx.fillStyle = '#ca8a04';
        tctx.fillRect(0, 75, 304, 8);
        streetWins.forEach((wObj) => cutGlassWindow(tctx, wObj.x, 16, wObj.w, 29, false));

        // Panneau octogonal rouge ARRÊT sous la fenêtre du conducteur
        tctx.fillStyle = '#dc2626';
        tctx.beginPath();
        tctx.moveTo(24, 46);
        tctx.lineTo(44, 46);
        tctx.lineTo(50, 52);
        tctx.lineTo(50, 66);
        tctx.lineTo(44, 72);
        tctx.lineTo(24, 72);
        tctx.lineTo(18, 66);
        tctx.lineTo(18, 52);
        tctx.closePath();
        tctx.fill();
        tctx.strokeStyle = '#ffffff';
        tctx.lineWidth = 2;
        tctx.stroke();
        tctx.fillStyle = '#ffffff';
        tctx.font = 'bold 8px monospace';
        tctx.textAlign = 'center';
        tctx.textBaseline = 'middle';
        tctx.fillText('ARRÊT', 34, 59);

        tctx.fillStyle = '#0f172a';
        tctx.font = 'bold 6px monospace';
        tctx.fillText('ÉCOLIERS', 162, 68);
        tctx.fillStyle = '#ef4444';
        tctx.fillRect(293, 66, 7, 4);
        drawBusWheelHiRes(tctx, 224, 96, 15);
    }, true);

    // 4b. Flanc RUE intérieur (304x96, miroir exact : x_int = 304 - wObj.x - wObj.w)
    const streetInt = makeBusTex(304, 96, (tctx) => {
        tctx.fillStyle = '#eab308';
        tctx.fillRect(0, 0, 304, 50);
        tctx.fillStyle = '#fef08a';
        tctx.fillRect(0, 0, 304, 5);
        tctx.fillStyle = '#334155';
        tctx.fillRect(0, 50, 304, 46);
        tctx.fillStyle = '#0f172a';
        tctx.fillRect(0, 48, 304, 3);
        streetWins.forEach((wObj) => cutGlassWindow(tctx, 304 - wObj.x - wObj.w, 16, wObj.w, 29, true));
    }, true);

    // 5a. Vantail de porte pliante avant-droite (48x80, 2 vitres transparentes)
    const doorLeaf = makeBusTex(48, 80, (tctx) => {
        tctx.fillStyle = '#eab308';
        tctx.fillRect(0, 0, 48, 80);
        tctx.strokeStyle = '#0f172a';
        tctx.lineWidth = 3;
        tctx.strokeRect(1.5, 1.5, 45, 77);
        cutGlassWindow(tctx, 8, 7, 32, 31, false);
        cutGlassWindow(tctx, 8, 43, 32, 26, false);
    }, true);

    // 5b. Linteau au-dessus de la porte avant-droite (96x20)
    const doorTransom = makeBusTex(96, 20, (tctx) => {
        tctx.fillStyle = '#facc15';
        tctx.fillRect(0, 0, 96, 20);
        tctx.fillStyle = '#fef08a';
        tctx.fillRect(0, 0, 96, 6);
        tctx.fillStyle = '#0f172a';
        tctx.fillRect(0, 17, 96, 3);
        // Feu rouge de sécurité porte ouverte
        tctx.fillStyle = '#ef4444';
        tctx.fillRect(40, 4, 16, 9);
    });

    // 6. Capot moteur avant (96x64 & 80x64)
    const hoodFront = makeBusTex(96, 64, (tctx) => {
        tctx.fillStyle = '#facc15';
        tctx.fillRect(0, 0, 96, 54);
        tctx.fillStyle = '#fef08a';
        tctx.fillRect(0, 0, 96, 5);
        tctx.fillStyle = '#0f172a';
        tctx.fillRect(26, 8, 44, 34);
        tctx.fillStyle = '#475569';
        for (let gy = 12; gy <= 38; gy += 5) {
            tctx.fillRect(29, gy, 38, 2);
        }
        tctx.fillStyle = '#1e293b';
        tctx.beginPath();
        tctx.arc(13, 24, 9, 0, Math.PI * 2);
        tctx.arc(83, 24, 9, 0, Math.PI * 2);
        tctx.fill();
        tctx.fillStyle = '#fef9c3';
        tctx.beginPath();
        tctx.arc(13, 24, 6.5, 0, Math.PI * 2);
        tctx.arc(83, 24, 6.5, 0, Math.PI * 2);
        tctx.fill();
        tctx.fillStyle = '#f59e0b';
        tctx.fillRect(7, 36, 12, 4);
        tctx.fillRect(77, 36, 12, 4);
        tctx.fillStyle = '#0f172a';
        tctx.fillRect(0, 44, 96, 11);
        tctx.fillStyle = '#111827';
        tctx.fillRect(6, 54, 15, 10);
        tctx.fillRect(75, 54, 15, 10);
    }, true);

    const drawHoodSide = (tctx) => {
        tctx.fillStyle = '#facc15';
        tctx.fillRect(0, 0, 80, 50);
        tctx.fillStyle = '#fef08a';
        tctx.fillRect(0, 0, 80, 5);
        tctx.fillStyle = '#ca8a04';
        tctx.fillRect(0, 42, 80, 8);
        tctx.fillStyle = '#0f172a';
        for (let i = 0; i < 4; i++) {
            tctx.fillRect(30, 12 + i * 5, 20, 2);
        }
        tctx.fillStyle = '#0f172a';
        tctx.fillRect(0, 42, 16, 11);
        tctx.fillRect(64, 42, 16, 11);
        tctx.fillStyle = '#f59e0b';
        tctx.fillRect(36, 28, 8, 5);
        drawBusWheelHiRes(tctx, 40, 64, 18);
    };

    const hoodCurb = makeBusTex(80, 64, drawHoodSide, true);
    const hoodStreet = makeBusTex(80, 64, drawHoodSide, true);

    // 7. Vrais bancs d'autobus en L (coussin sur pieds + dossier avec barre chromée), tableau de bord & montants
    const seatCushionTex = makeBusTex(64, 48, (tctx) => {
        // Coussin vert rembourré en haut (y: 0..22), espace ouvert transparent dessous (y: 22..48)
        tctx.fillStyle = '#15803d';
        tctx.fillRect(0, 0, 64, 18);
        tctx.fillStyle = '#14532d';
        tctx.fillRect(0, 14, 64, 5);
        tctx.strokeStyle = '#052e16';
        tctx.lineWidth = 2;
        tctx.strokeRect(1, 1, 62, 18);
        // Cadre métallique sous le coussin
        tctx.fillStyle = '#475569';
        tctx.fillRect(2, 19, 60, 4);
        // Deux pieds métalliques jusqu'au plancher
        tctx.fillStyle = '#94a3b8';
        tctx.fillRect(10, 23, 6, 25);
        tctx.fillRect(48, 23, 6, 25);
        tctx.fillStyle = '#334155';
        tctx.fillRect(10, 23, 2, 25);
        tctx.fillRect(48, 23, 2, 25);
    }, true);

    const seatBackTex = makeBusTex(64, 64, (tctx) => {
        tctx.fillStyle = '#14532d';
        tctx.fillRect(0, 5, 64, 59);
        // Panneau central rembourré + coutures verticales
        tctx.fillStyle = '#166534';
        tctx.fillRect(5, 9, 54, 46);
        tctx.strokeStyle = '#052e16';
        tctx.lineWidth = 1.8;
        tctx.strokeRect(1, 5, 62, 58);
        tctx.beginPath();
        tctx.moveTo(22, 9);
        tctx.lineTo(22, 55);
        tctx.moveTo(42, 9);
        tctx.lineTo(42, 55);
        tctx.stroke();
        // Barre chromée supérieure
        tctx.fillStyle = '#cbd5e1';
        tctx.fillRect(0, 0, 64, 5);
        tctx.fillStyle = '#64748b';
        tctx.fillRect(0, 4, 64, 1.5);
    });

    const dashTex = makeBusTex(64, 64, (tctx) => {
        tctx.fillStyle = '#1e293b';
        tctx.fillRect(0, 0, 64, 64);
        tctx.fillStyle = '#0f172a';
        tctx.fillRect(0, 0, 64, 8);
        tctx.fillStyle = '#334155';
        tctx.fillRect(6, 12, 52, 22);
        // Cadrans lumineux
        tctx.fillStyle = '#38bdf8';
        tctx.beginPath();
        tctx.arc(20, 23, 6, 0, Math.PI * 2);
        tctx.fill();
        tctx.fillStyle = '#22c55e';
        tctx.beginPath();
        tctx.arc(36, 23, 4, 0, Math.PI * 2);
        tctx.fill();
        tctx.fillStyle = '#facc15';
        tctx.fillRect(46, 19, 8, 8);
    });

    const frameTex = makeBusTex(16, 64, (tctx) => {
        tctx.fillStyle = '#eab308';
        tctx.fillRect(0, 0, 16, 64);
        tctx.fillStyle = '#0f172a';
        tctx.fillRect(0, 0, 4, 64);
        tctx.fillRect(12, 0, 4, 64);
    });

    LEVELS[0].busTextures = {
        frontExt,
        frontInt,
        rearExt,
        rearInt,
        curbExt,
        curbInt,
        streetExt,
        streetInt,
        doorLeaf,
        doorTransom,
        hoodFront,
        hoodCurb,
        hoodStreet,
        seatCushionTex,
        seatBackTex,
        dashTex,
        frameTex
    };

    // =========================================================================
    // PORTES BATTANTES 3D (ENTRÉE ÉCOLE + PORTE DE CLASSE) & CADRES
    // =========================================================================
    const schoolDoorTex = makeBusTex(64, 80, (tctx) => {
        // Cadre extérieur aluminium bleu marine
        tctx.fillStyle = '#1e3a8a';
        tctx.fillRect(0, 0, 64, 80);
        // Vitre supérieure transparente (on voit le corridor à travers!)
        tctx.clearRect(7, 6, 50, 39);
        tctx.fillStyle = 'rgba(125, 211, 252, 0.24)';
        tctx.fillRect(7, 6, 50, 39);
        // Reflet diagonal subtil
        tctx.fillStyle = 'rgba(255, 255, 255, 0.24)';
        tctx.fillRect(11, 9, 9, 33);
        // Barre poussoir argentée
        tctx.fillStyle = '#e2e8f0';
        tctx.fillRect(8, 48, 48, 4);
        tctx.fillStyle = '#64748b';
        tctx.fillRect(8, 52, 48, 1.5);
        // Panneau inférieur métallique bleu + plaque inox en bas
        tctx.fillStyle = '#1d4ed8';
        tctx.fillRect(5, 55, 54, 17);
        tctx.fillStyle = '#94a3b8';
        tctx.fillRect(4, 72, 56, 7);
        // Poignée verticale côté bout battant (x=52..57) + charnières discrètes à gauche
        tctx.fillStyle = '#f8fafc';
        tctx.fillRect(52, 34, 5, 16);
        tctx.fillStyle = '#0f172a';
        tctx.fillRect(0, 12, 3, 7);
        tctx.fillRect(0, 62, 3, 7);
    }, true);

    const schoolTransomExt = makeBusTex(128, 24, (tctx) => {
        tctx.fillStyle = '#1e3a8a';
        tctx.fillRect(0, 0, 128, 24);
        tctx.fillStyle = '#facc15';
        tctx.fillRect(0, 1, 128, 2);
        tctx.fillRect(0, 21, 128, 2.5);
        tctx.fillStyle = '#fef08a';
        tctx.font = 'bold 13px monospace';
        tctx.textAlign = 'center';
        tctx.textBaseline = 'middle';
        tctx.fillText('ÉCOLE', 64, 12);
    });

    const schoolTransomInt = makeBusTex(128, 24, (tctx) => {
        tctx.fillStyle = '#1e3a8a';
        tctx.fillRect(0, 0, 128, 24);
        tctx.fillStyle = '#38bdf8';
        tctx.fillRect(0, 21, 128, 3);
    });

    const schoolJambTex = makeBusTex(16, 64, (tctx) => {
        tctx.fillStyle = '#1e3a8a';
        tctx.fillRect(0, 0, 16, 64);
        tctx.fillStyle = '#38bdf8';
        tctx.fillRect(2, 0, 2, 64);
        tctx.fillStyle = '#a8a29e';
        tctx.fillRect(0, 58, 16, 6);
    });

    const drawClassDoorWoodBase = (tctx) => {
        // Chêne verni chaud + veinage vertical discret
        tctx.fillStyle = '#b45309';
        tctx.fillRect(0, 0, 64, 80);
        tctx.fillStyle = '#c26a1b';
        tctx.fillRect(4, 3, 56, 74);
        tctx.fillStyle = '#92400e';
        for (let gx = 10; gx < 60; gx += 12) {
            tctx.fillRect(gx, 3, 1.5, 74);
        }
        tctx.strokeStyle = '#78350f';
        tctx.lineWidth = 3;
        tctx.strokeRect(1.5, 1.5, 61, 77);
        // Panneau mouluré bas + plaque de protection inox
        tctx.fillStyle = '#92400e';
        tctx.fillRect(10, 48, 44, 19);
        tctx.fillStyle = '#b45309';
        tctx.fillRect(13, 51, 38, 13);
        tctx.fillStyle = '#94a3b8';
        tctx.fillRect(3, 71, 58, 8);
        // Grande vitre verticale transparente pour voir la classe à travers!
        tctx.fillStyle = '#78350f';
        tctx.fillRect(15, 11, 32, 34);
        tctx.clearRect(17, 13, 28, 30);
        tctx.fillStyle = 'rgba(186, 230, 253, 0.18)';
        tctx.fillRect(17, 13, 28, 30);
        tctx.fillStyle = 'rgba(255, 255, 255, 0.22)';
        tctx.fillRect(19, 15, 5, 26);
        // Poignée levier argentée à droite + charnières à gauche
        tctx.fillStyle = '#e2e8f0';
        tctx.fillRect(51, 41, 8, 4);
        tctx.fillRect(50, 39, 3, 8);
        tctx.fillStyle = '#475569';
        tctx.fillRect(0, 12, 3, 6);
        tctx.fillRect(0, 60, 3, 6);
    };

    const classDoorFront = makeBusTex(64, 80, (tctx) => {
        drawClassDoorWoodBase(tctx);
        // Plaque "104" au-dessus de la vitre côté couloir
        tctx.fillStyle = '#1e3a8a';
        tctx.fillRect(21, 3, 22, 7);
        tctx.fillStyle = '#fef08a';
        tctx.font = 'bold 6px monospace';
        tctx.textAlign = 'center';
        tctx.textBaseline = 'middle';
        tctx.fillText('104', 32, 6.5);
    }, true);

    const classDoorBack = makeBusTex(64, 80, (tctx) => {
        drawClassDoorWoodBase(tctx);
    }, true);

    const classTransomTex = makeBusTex(64, 24, (tctx) => {
        tctx.fillStyle = '#f1f5f9';
        tctx.fillRect(0, 0, 64, 24);
        tctx.fillStyle = '#38bdf8';
        tctx.fillRect(0, 6, 64, 3);
        // Panneau « CLASSE 104 »
        tctx.fillStyle = '#1e3a8a';
        tctx.fillRect(8, 3, 48, 12);
        tctx.strokeStyle = '#facc15';
        tctx.lineWidth = 1.5;
        tctx.strokeRect(9, 4, 46, 10);
        tctx.fillStyle = '#fef08a';
        tctx.font = 'bold 6.5px monospace';
        tctx.textAlign = 'center';
        tctx.textBaseline = 'middle';
        tctx.fillText('CLASSE 104', 32, 9);
        // Linteau bois
        tctx.fillStyle = '#78350f';
        tctx.fillRect(0, 18, 64, 6);
    });

    const classJambTex = makeBusTex(16, 64, (tctx) => {
        tctx.fillStyle = '#78350f';
        tctx.fillRect(0, 0, 16, 64);
        tctx.fillStyle = '#92400e';
        tctx.fillRect(3, 0, 10, 64);
        tctx.fillStyle = '#475569';
        tctx.fillRect(0, 60, 16, 4);
    });

    // Portes et linteaux des corridors Gymnase (N2) & Cour de Récré (N3)
    const makeCorridorGateDoor = (accentHex, isLocked) => makeBusTex(64, 80, (tctx) => {
        tctx.fillStyle = '#334155';
        tctx.fillRect(0, 0, 64, 80);
        tctx.clearRect(8, 6, 48, 36);
        tctx.fillStyle = isLocked ? 'rgba(220, 38, 38, 0.25)' : 'rgba(125, 211, 252, 0.20)';
        tctx.fillRect(8, 6, 48, 36);
        tctx.fillStyle = accentHex;
        tctx.fillRect(0, 44, 64, 6);
        tctx.fillStyle = '#1e293b';
        tctx.fillRect(6, 52, 52, 24);
        if (isLocked) {
            // Barres de sécurité diagonales (X) + barre de verrouillage horizontale
            tctx.strokeStyle = '#991b1b';
            tctx.lineWidth = 4.5;
            tctx.beginPath();
            tctx.moveTo(8, 8); tctx.lineTo(56, 40);
            tctx.moveTo(56, 8); tctx.lineTo(8, 40);
            tctx.stroke();
            tctx.strokeStyle = '#f87171';
            tctx.lineWidth = 2;
            tctx.beginPath();
            tctx.moveTo(8, 8); tctx.lineTo(56, 40);
            tctx.moveTo(56, 8); tctx.lineTo(8, 40);
            tctx.stroke();

            // Barre de fer horizontale + cadenas doré au centre + bandeau BARRÉ
            tctx.fillStyle = '#475569';
            tctx.fillRect(4, 21, 56, 6);
            tctx.fillStyle = '#0f172a';
            tctx.fillRect(23, 12, 18, 22);
            tctx.strokeStyle = '#facc15';
            tctx.lineWidth = 2;
            tctx.beginPath();
            tctx.arc(32, 17, 4.5, Math.PI, 0);
            tctx.stroke();
            tctx.fillStyle = '#facc15';
            tctx.fillRect(26, 17, 12, 11);
            tctx.fillStyle = '#0f172a';
            tctx.fillRect(30.5, 20, 3, 5);

            tctx.fillStyle = '#991b1b';
            tctx.fillRect(10, 56, 44, 14);
            tctx.strokeStyle = '#f87171';
            tctx.lineWidth = 1.5;
            tctx.strokeRect(10, 56, 44, 14);
            tctx.fillStyle = '#fef08a';
            tctx.font = 'bold 8px monospace';
            tctx.textAlign = 'center';
            tctx.textBaseline = 'middle';
            tctx.fillText('BARRE', 32, 63.5);
        } else {
            tctx.fillStyle = '#e2e8f0';
            tctx.fillRect(50, 34, 5, 14);
        }
    }, true);

    const makeHubTransom = (tw, bgHex, borderHex, labelText, textHex) => makeBusTex(tw, 24, (tctx) => {
        tctx.fillStyle = '#f1f5f9';
        tctx.fillRect(0, 0, tw, 24);
        tctx.fillStyle = bgHex;
        tctx.fillRect(6, 3, tw - 12, 14);
        tctx.strokeStyle = borderHex;
        tctx.lineWidth = 1.5;
        tctx.strokeRect(7, 4, tw - 14, 12);
        tctx.fillStyle = textHex;
        tctx.font = 'bold 8px monospace';
        tctx.textAlign = 'center';
        tctx.textBaseline = 'middle';
        tctx.fillText(labelText, tw * 0.5, 10.5);
        tctx.fillStyle = '#334155';
        tctx.fillRect(0, 19, tw, 5);
    });

    const gymGateDoorLocked = makeCorridorGateDoor('#ea580c', true);
    const gymGateDoorUnlocked = makeCorridorGateDoor('#ea580c', false);
    const gymGateTransom = makeHubTransom(64, '#7c2d12', '#fb923c', 'GYMNASE N2', '#fed7aa');
    const gymGateTransomLocked = makeHubTransom(64, '#450a0a', '#ef4444', 'GYM BARRE', '#fecaca');
    const gymDoubleDoorTex = makeCorridorGateDoor('#f97316', false);
    const gymDoubleTransom = makeHubTransom(128, '#9a3412', '#fb923c', 'ENTREE GYMNASE N2', '#fef08a');

    const courtyardGateDoorLocked = makeCorridorGateDoor('#0284c7', true);
    const courtyardGateDoorUnlocked = makeCorridorGateDoor('#0284c7', false);
    const courtyardGateTransom = makeHubTransom(128, '#0c4a6e', '#38bdf8', 'COUR DE RECRE N3', '#bae6fd');
    const courtyardGateTransomLocked = makeHubTransom(128, '#450a0a', '#ef4444', 'COUR BARREE', '#fecaca');
    const courtyardExitDoorTex = makeCorridorGateDoor('#16a34a', false);
    const courtyardExitTransom = makeHubTransom(128, '#14532d', '#4ade80', 'SORTIE COUR N3', '#bbf7d0');

    // Haie / obstacle bas d'entraînement au saut avant d'entrer dans le Niveau 3
    const jumpHurdleTex = makeBusTex(128, 32, (tctx) => {
        // Base jaune vif + bandes diagonales noir/ardoise
        tctx.fillStyle = '#facc15';
        tctx.fillRect(0, 0, 128, 32);
        tctx.fillStyle = '#0f172a';
        for (let sx = -32; sx < 160; sx += 20) {
            tctx.beginPath();
            tctx.moveTo(sx, 0);
            tctx.lineTo(sx + 10, 0);
            tctx.lineTo(sx - 6, 32);
            tctx.lineTo(sx - 16, 32);
            tctx.closePath();
            tctx.fill();
        }
        // Cadre supérieur & inférieur métallique
        tctx.fillStyle = '#1e293b';
        tctx.fillRect(0, 0, 128, 4);
        tctx.fillRect(0, 28, 128, 4);
        // Cartouche central "SAUTER [ESPACE]"
        tctx.fillStyle = 'rgba(15, 23, 42, 0.92)';
        tctx.fillRect(22, 7, 84, 18);
        tctx.strokeStyle = '#38bdf8';
        tctx.lineWidth = 1.5;
        tctx.strokeRect(22.5, 7.5, 83, 17);
        tctx.fillStyle = '#fef08a';
        tctx.font = 'bold 9px monospace';
        tctx.textAlign = 'center';
        tctx.textBaseline = 'middle';
        tctx.fillText('SAUTER [ESPACE]', 64, 16.5);
    });

    LEVELS[0].doorTextures = {
        schoolDoorTex,
        schoolTransomExt,
        schoolTransomInt,
        schoolJambTex,
        classDoorFront,
        classDoorBack,
        classTransomTex,
        classJambTex,
        gymGateDoorLocked,
        gymGateDoorUnlocked,
        gymGateTransom,
        gymGateTransomLocked,
        gymDoubleDoorTex,
        gymDoubleTransom,
        courtyardGateDoorLocked,
        courtyardGateDoorUnlocked,
        courtyardGateTransom,
        courtyardGateTransomLocked,
        courtyardExitDoorTex,
        courtyardExitTransom,
        jumpHurdleTex
    };

    LEVELS[0].wallTextures = MORNING_WALL_TEXTURES;
    LEVELS[0].deskConfig = MORNING_DESK_CONFIG;
}
