/***********************************************************************
 * TEXTURES PROCÉDURALES 64x64 & OBJETS 3D DE LA SALLE DE CLASSE
 ***********************************************************************/
const WALL_TEXTURES = {};
const DESK_CONFIG = {};

function makeClassroomTex(drawFn) {
    const c = document.createElement('canvas');
    c.width = TEX_SIZE;
    c.height = TEX_SIZE;
    const tctx = c.getContext('2d');
    tctx.imageSmoothingEnabled = false;
    drawFn(tctx);
    return c;
}

function drawClassroomWallBase(tctx) {
    // Mur crème lumineux + bande pastel + lambris chêne clair + plinthe
    tctx.fillStyle = '#f5efe4';
    tctx.fillRect(0, 0, 64, 44);

    tctx.fillStyle = '#e5dccb';
    tctx.fillRect(0, 0, 64, 3);

    tctx.fillStyle = '#93c5fd';
    tctx.fillRect(0, 5, 64, 3);
    tctx.fillStyle = '#60a5fa';
    tctx.fillRect(0, 8, 64, 1);

    // Moulure horizontale
    tctx.fillStyle = '#d49a62';
    tctx.fillRect(0, 42, 64, 2);
    tctx.fillStyle = '#926232';
    tctx.fillRect(0, 44, 64, 1);

    // Lambris en bois clair
    tctx.fillStyle = '#c9935b';
    tctx.fillRect(0, 45, 64, 16);
    tctx.fillStyle = '#a46e38';
    for (let lx = 0; lx < 64; lx += 8) {
        tctx.fillRect(lx, 45, 1, 16);
    }

    // Plinthe foncée
    tctx.fillStyle = '#6b4220';
    tctx.fillRect(0, 61, 64, 3);
}

function drawChalkboardTile(tctx, opts) {
    drawClassroomWallBase(tctx);

    // Bandeau d'alphabet au-dessus du tableau
    tctx.fillStyle = '#fef3c7';
    tctx.fillRect(0, 3, 64, 8);
    tctx.fillStyle = '#d97706';
    tctx.fillRect(0, 3, 64, 1);
    tctx.fillRect(0, 10, 64, 1);
    tctx.fillStyle = '#1e3a8a';
    tctx.font = 'bold 6px monospace';
    tctx.textAlign = 'center';
    tctx.textBaseline = 'middle';
    tctx.fillText(opts.alpha, 32, 7);

    // Cadre supérieur & inférieur du tableau vert
    tctx.fillStyle = '#92400e';
    tctx.fillRect(0, 11, 64, 3);
    tctx.fillRect(0, 40, 64, 3);

    // Ardoise verte
    tctx.fillStyle = '#14532d';
    tctx.fillRect(0, 14, 64, 26);
    tctx.fillStyle = 'rgba(255, 255, 255, 0.05)';
    tctx.fillRect(6, 17, 18, 8);
    tctx.fillRect(36, 26, 20, 9);

    // Cadre gauche / droit aux extrémités du tableau
    if (opts.leftBorder) {
        tctx.fillStyle = '#f5efe4';
        tctx.fillRect(0, 3, 4, 39);
        tctx.fillStyle = '#92400e';
        tctx.fillRect(3, 11, 3, 32);
    }
    if (opts.rightBorder) {
        tctx.fillStyle = '#f5efe4';
        tctx.fillRect(60, 3, 4, 39);
        tctx.fillStyle = '#92400e';
        tctx.fillRect(58, 11, 3, 32);
    }

    // Rebords à craie en bois
    tctx.fillStyle = '#b45309';
    tctx.fillRect(opts.leftBorder ? 3 : 0, 42, opts.leftBorder || opts.rightBorder ? 61 : 64, 2);

    if (opts.drawContent) opts.drawContent(tctx);
}

function buildClassroomTextures() {
    if (WALL_TEXTURES[1]) return;

    // 1 : Mur crème avec lambris
    WALL_TEXTURES[1] = makeClassroomTex(drawClassroomWallBase);

    // 2, 3, 13, 14, 4 : Grand tableau vert continu sur 5 cases
    WALL_TEXTURES[2] = makeClassroomTex((tctx) => drawChalkboardTile(tctx, {
        alpha: 'A B C D',
        leftBorder: true,
        drawContent: (c) => {
            c.fillStyle = '#fde68a';
            c.font = 'bold 6px monospace';
            c.textAlign = 'center';
            c.fillText('ATELIER 1', 35, 19);
            c.fillStyle = '#fb923c';
            c.font = 'bold 11px monospace';
            c.fillText('FEU', 34, 30);
            // Petite flamme à la craie
            c.fillStyle = '#facc15';
            c.beginPath();
            c.arc(52, 30, 3, 0, Math.PI * 2);
            c.fill();
        }
    }));

    WALL_TEXTURES[3] = makeClassroomTex((tctx) => drawChalkboardTile(tctx, {
        alpha: 'E F G H',
        drawContent: (c) => {
            c.fillStyle = '#f8fafc';
            c.font = 'bold 10px monospace';
            c.textAlign = 'center';
            c.fillText('= FACHE', 32, 24);
            c.fillStyle = '#fca5a5';
            c.font = 'bold 7px monospace';
            c.fillText('100 C!', 32, 34);
            // Craie blanche posée sur le rebord
            c.fillStyle = '#ffffff';
            c.fillRect(14, 41, 10, 2);
        }
    }));

    WALL_TEXTURES[13] = makeClassroomTex((tctx) => drawChalkboardTile(tctx, {
        alpha: 'I J K L',
        drawContent: (c) => {
            // Thermomètre dessiné à la craie
            c.strokeStyle = '#f8fafc';
            c.lineWidth = 1.5;
            c.strokeRect(11, 17, 6, 17);
            c.fillStyle = '#ef4444';
            c.fillRect(12, 23, 4, 11);
            c.beginPath();
            c.arc(14, 35, 4, 0, Math.PI * 2);
            c.fill();
            c.fillStyle = '#f8fafc';
            c.font = 'bold 7px monospace';
            c.textAlign = 'left';
            c.fillText('JAUGE', 23, 24);
            c.fillStyle = '#fde047';
            c.fillText('0 -> 10', 22, 34);
        }
    }));

    WALL_TEXTURES[14] = makeClassroomTex((tctx) => drawChalkboardTile(tctx, {
        alpha: 'M N O P',
        drawContent: (c) => {
            c.fillStyle = '#67e8f9';
            c.font = 'bold 7px monospace';
            c.textAlign = 'center';
            c.fillText('CALME:', 32, 21);
            c.fillStyle = '#ffffff';
            c.font = 'bold 10px monospace';
            c.fillText('4s-6s', 32, 32);
            // Effaceur jaune/bleu posé sur le rebord
            c.fillStyle = '#facc15';
            c.fillRect(38, 40, 12, 2);
            c.fillStyle = '#0284c7';
            c.fillRect(38, 42, 12, 1);
        }
    }));

    WALL_TEXTURES[4] = makeClassroomTex((tctx) => drawChalkboardTile(tctx, {
        alpha: 'Q R S T',
        rightBorder: true,
        drawContent: (c) => {
            c.fillStyle = '#a5f3fc';
            c.font = 'bold 7px monospace';
            c.textAlign = 'center';
            c.fillText('SOUFFLE', 29, 21);
            c.fillStyle = '#4ade80';
            c.font = 'bold 9px monospace';
            c.fillText('COOL!', 29, 32);
            // Goutte d'eau à la craie
            c.fillStyle = '#38bdf8';
            c.beginPath();
            c.arc(48, 30, 3, 0, Math.PI * 2);
            c.fill();
        }
    }));

    // 5 : Grande fenêtre ensoleillée donnant sur la cour d'école
    WALL_TEXTURES[5] = makeClassroomTex((tctx) => {
        drawClassroomWallBase(tctx);
        // Cadre extérieur blanc
        tctx.fillStyle = '#ffffff';
        tctx.fillRect(4, 6, 56, 41);
        tctx.fillStyle = '#cbd5e1';
        tctx.strokeRect(4, 6, 56, 41);

        // Ciel bleu + soleil + nuages
        const sky = tctx.createLinearGradient(0, 9, 0, 44);
        sky.addColorStop(0, '#38bdf8');
        sky.addColorStop(1, '#bae6fd');
        tctx.fillStyle = sky;
        tctx.fillRect(7, 9, 50, 35);

        tctx.fillStyle = '#fde047';
        tctx.beginPath();
        tctx.arc(48, 16, 4.5, 0, Math.PI * 2);
        tctx.fill();

        tctx.fillStyle = '#ffffff';
        tctx.beginPath();
        tctx.arc(17, 19, 4, 0, Math.PI * 2);
        tctx.arc(22, 18, 5, 0, Math.PI * 2);
        tctx.arc(27, 19, 3.5, 0, Math.PI * 2);
        tctx.fill();

        // Cour & arbres verts
        tctx.fillStyle = '#15803d';
        tctx.beginPath();
        tctx.arc(16, 39, 8, 0, Math.PI * 2);
        tctx.arc(28, 41, 7, 0, Math.PI * 2);
        tctx.arc(44, 38, 9, 0, Math.PI * 2);
        tctx.fill();
        tctx.fillStyle = '#4ade80';
        tctx.fillRect(7, 40, 50, 4);

        // Store enroulé en haut
        tctx.fillStyle = '#fef3c7';
        tctx.fillRect(7, 9, 50, 4);
        tctx.fillStyle = '#e5e7eb';
        tctx.fillRect(7, 13, 50, 1);

        // Reflets sur la vitre
        tctx.fillStyle = 'rgba(255,255,255,0.28)';
        tctx.fillRect(11, 16, 4, 18);
        tctx.fillRect(38, 19, 3, 14);

        // Croisillons 2x2 blancs
        tctx.fillStyle = '#ffffff';
        tctx.fillRect(31, 9, 2, 35);
        tctx.fillRect(7, 26, 50, 2);

        // Rebord de fenêtre en bois
        tctx.fillStyle = '#b47b44';
        tctx.fillRect(2, 46, 60, 3);
    });

    // 6 : Couloir d'école & casiers bleus vus derrière la vraie porte battante 3D (Col 14)
    WALL_TEXTURES[6] = makeClassroomTex((tctx) => {
        // Plafond gris du couloir
        tctx.fillStyle = '#cbd5e1';
        tctx.fillRect(0, 0, 64, 14);
        // Mur blanc-gris du couloir avec bande bleue
        tctx.fillStyle = '#f1f5f9';
        tctx.fillRect(0, 14, 64, 34);
        tctx.fillStyle = '#38bdf8';
        tctx.fillRect(0, 20, 64, 3);
        // 3 casiers bleus d'école vus dans le corridor
        for (let i = 0; i < 3; i++) {
            const lx = 5 + i * 19;
            tctx.fillStyle = '#1d4ed8';
            tctx.fillRect(lx, 17, 16, 37);
            tctx.strokeStyle = '#1e3a8a';
            tctx.lineWidth = 1;
            tctx.strokeRect(lx, 17, 16, 37);
            tctx.fillStyle = '#0f172a';
            tctx.fillRect(lx + 3, 21, 10, 1.5);
            tctx.fillRect(lx + 3, 24, 10, 1.5);
            tctx.fillStyle = '#cbd5e1';
            tctx.fillRect(lx + 12, 34, 2, 5);
        }
        // Plancher linoléum gris du couloir
        tctx.fillStyle = '#64748b';
        tctx.fillRect(0, 54, 64, 10);
        // Ombre du chambranle intérieur
        tctx.fillStyle = 'rgba(15, 23, 42, 0.28)';
        tctx.fillRect(0, 0, 4, 64);
        tctx.fillRect(60, 0, 4, 64);
    });

    // 7 : Babillard en liège avec dessins et travaux d'élèves
    WALL_TEXTURES[7] = makeClassroomTex((tctx) => {
        drawClassroomWallBase(tctx);
        tctx.fillStyle = '#92400e';
        tctx.fillRect(3, 9, 58, 34);
        tctx.fillStyle = '#c28e54';
        tctx.fillRect(6, 12, 52, 28);

        // Feuilles colorées épinglées
        tctx.fillStyle = '#fef08a';
        tctx.fillRect(9, 15, 13, 15);
        tctx.fillStyle = '#64748b';
        tctx.fillRect(11, 18, 9, 1);
        tctx.fillRect(11, 21, 9, 1);
        tctx.fillRect(11, 24, 7, 1);
        tctx.fillStyle = '#ef4444';
        tctx.fillRect(15, 14, 2, 2);

        tctx.fillStyle = '#e0f2fe';
        tctx.fillRect(25, 14, 15, 17);
        tctx.fillStyle = '#22c55e';
        tctx.fillRect(27, 24, 11, 5);
        tctx.fillStyle = '#facc15';
        tctx.fillRect(35, 16, 3, 3);
        tctx.fillStyle = '#2563eb';
        tctx.fillRect(32, 13, 2, 2);

        tctx.fillStyle = '#fbcfe8';
        tctx.fillRect(43, 16, 12, 13);
        tctx.fillStyle = '#16a34a';
        tctx.fillRect(48, 15, 2, 2);

        tctx.fillStyle = '#bbf7d0';
        tctx.fillRect(14, 31, 18, 7);
        tctx.fillStyle = '#f97316';
        tctx.fillRect(22, 30, 2, 2);
    });

    // 8 : Mur Coin Calme bleu pastel + fanions + affiche respiration
    WALL_TEXTURES[8] = makeClassroomTex((tctx) => {
        tctx.fillStyle = '#dbeafe';
        tctx.fillRect(0, 0, 64, 44);
        tctx.fillStyle = '#93c5fd';
        tctx.fillRect(0, 42, 64, 3);
        tctx.fillStyle = '#bfdbfe';
        tctx.fillRect(0, 45, 64, 16);
        tctx.fillStyle = '#93c5fd';
        for (let lx = 0; lx < 64; lx += 8) tctx.fillRect(lx, 45, 1, 16);
        tctx.fillStyle = '#475569';
        tctx.fillRect(0, 61, 64, 3);

        // Guirlande de fanions pastel
        tctx.fillStyle = '#64748b';
        tctx.fillRect(0, 3, 64, 1);
        const flagColors = ['#38bdf8', '#a7f3d0', '#fde68a', '#ddd6fe'];
        for (let i = 0; i < 4; i++) {
            const fx = 4 + i * 15;
            tctx.fillStyle = flagColors[i];
            tctx.beginPath();
            tctx.moveTo(fx, 4);
            tctx.lineTo(fx + 11, 4);
            tctx.lineTo(fx + 5.5, 12);
            tctx.closePath();
            tctx.fill();
        }

        // Affiche "CALME"
        tctx.fillStyle = '#ffffff';
        tctx.fillRect(15, 15, 34, 25);
        tctx.fillStyle = '#0284c7';
        tctx.fillRect(17, 17, 30, 21);
        tctx.fillStyle = '#e0f2fe';
        tctx.font = 'bold 6px monospace';
        tctx.textAlign = 'center';
        tctx.fillText('COIN', 32, 24);
        tctx.fillStyle = '#fde047';
        tctx.fillText('CALME', 32, 31);
        tctx.fillStyle = '#67e8f9';
        tctx.fillRect(30, 33, 4, 3);
    });

    // 9 : Bibliothèque de classe en bois à 4 étagères
    WALL_TEXTURES[9] = makeClassroomTex((tctx) => {
        tctx.fillStyle = '#f5efe4';
        tctx.fillRect(0, 0, 64, 4);
        tctx.fillStyle = '#78350f';
        tctx.fillRect(2, 4, 60, 60);

        const bookColors = ['#ef4444', '#3b82f6', '#22c55e', '#eab308', '#a855f7', '#f97316', '#06b6d4'];
        const shelves = [7, 22, 37];
        shelves.forEach((sy, sIdx) => {
            tctx.fillStyle = '#451a03';
            tctx.fillRect(5, sy, 54, 12);
            let bx = 7;
            let bIdx = sIdx * 3;
            while (bx < 54) {
                const bw = 3 + ((bIdx * 7) % 3);
                const bh = 8 + ((bIdx * 5) % 4);
                tctx.fillStyle = bookColors[bIdx % bookColors.length];
                tctx.fillRect(bx, sy + 12 - bh, bw, bh);
                tctx.fillStyle = 'rgba(255,255,255,0.45)';
                tctx.fillRect(bx, sy + 12 - bh + 2, bw, 1);
                bx += bw + 1;
                bIdx++;
            }
        });

        // 4e étagère : bacs de lecture colorés
        tctx.fillStyle = '#451a03';
        tctx.fillRect(5, 52, 54, 10);
        [['#38bdf8', 7], ['#fb923c', 24], ['#4ade80', 41]].forEach(([col, rx]) => {
            tctx.fillStyle = col;
            tctx.fillRect(rx, 54, 15, 8);
            tctx.fillStyle = '#ffffff';
            tctx.fillRect(rx + 4, 56, 7, 3);
        });
    });

    // 10 : Casiers d'école bleus-ardoise (2 casiers par tuile)
    WALL_TEXTURES[10] = makeClassroomTex((tctx) => {
        tctx.fillStyle = '#f5efe4';
        tctx.fillRect(0, 0, 64, 6);
        tctx.fillStyle = '#334155';
        tctx.fillRect(1, 6, 62, 58);

        [2, 33].forEach((lx) => {
            tctx.fillStyle = '#64748b';
            tctx.fillRect(lx, 8, 29, 54);
            tctx.fillStyle = '#94a3b8';
            tctx.fillRect(lx, 8, 2, 54);

            // Fentes d'aération haut et bas
            tctx.fillStyle = '#1e293b';
            for (let vy = 12; vy <= 16; vy += 2) tctx.fillRect(lx + 6, vy, 17, 1);
            for (let vy = 52; vy <= 56; vy += 2) tctx.fillRect(lx + 6, vy, 17, 1);

            // Plaque nom blanche
            tctx.fillStyle = '#f8fafc';
            tctx.fillRect(lx + 10, 20, 9, 3);

            // Poignée métallique
            tctx.fillStyle = '#cbd5e1';
            tctx.fillRect(lx + 23, 31, 3, 7);
            tctx.fillStyle = '#0f172a';
            tctx.fillRect(lx + 24, 33, 1, 3);
        });
    });

    // 11 : Horloge murale + Affiche règles / thermomètre des émotions
    WALL_TEXTURES[11] = makeClassroomTex((tctx) => {
        drawClassroomWallBase(tctx);
        // Horloge ronde
        tctx.fillStyle = '#1e293b';
        tctx.beginPath();
        tctx.arc(32, 18, 9, 0, Math.PI * 2);
        tctx.fill();
        tctx.fillStyle = '#ffffff';
        tctx.beginPath();
        tctx.arc(32, 18, 7.2, 0, Math.PI * 2);
        tctx.fill();
        // Aiguilles (10:10)
        tctx.strokeStyle = '#0f172a';
        tctx.lineWidth = 1.5;
        tctx.beginPath();
        tctx.moveTo(32, 18);
        tctx.lineTo(28, 15);
        tctx.moveTo(32, 18);
        tctx.lineTo(37, 15);
        tctx.stroke();

        // Affiche des règles + échelle des émotions
        tctx.fillStyle = '#ffffff';
        tctx.fillRect(14, 29, 36, 13);
        tctx.strokeStyle = '#64748b';
        tctx.lineWidth = 1;
        tctx.strokeRect(14, 29, 36, 13);
        tctx.fillStyle = '#22c55e';
        tctx.fillRect(16, 38, 7, 3);
        tctx.fillStyle = '#eab308';
        tctx.fillRect(24, 38, 7, 3);
        tctx.fillStyle = '#f97316';
        tctx.fillRect(32, 38, 7, 3);
        tctx.fillStyle = '#ef4444';
        tctx.fillRect(40, 38, 8, 3);
        tctx.fillStyle = '#1e293b';
        tctx.font = 'bold 5px monospace';
        tctx.textAlign = 'center';
        tctx.fillText('REGLES', 32, 35);
    });

    // 12 : Armoire de matériel d'arts et fournitures
    WALL_TEXTURES[12] = makeClassroomTex((tctx) => {
        tctx.fillStyle = '#f5efe4';
        tctx.fillRect(0, 0, 64, 4);
        tctx.fillStyle = '#92400e';
        tctx.fillRect(4, 4, 56, 60);

        // Vitrine haute avec pots de peinture
        tctx.fillStyle = '#451a03';
        tctx.fillRect(8, 8, 48, 19);
        tctx.fillStyle = '#92400e';
        tctx.fillRect(8, 17, 48, 2);
        ['#ef4444', '#38bdf8', '#facc15', '#4ade80'].forEach((col, i) => {
            tctx.fillStyle = col;
            tctx.fillRect(11 + i * 11, 11, 6, 6);
        });
        tctx.fillStyle = '#fef3c7';
        tctx.fillRect(12, 21, 16, 5);
        tctx.fillStyle = '#bae6fd';
        tctx.fillRect(33, 21, 18, 5);

        // Doubles portes inférieures
        tctx.fillStyle = '#b45309';
        tctx.fillRect(8, 30, 23, 31);
        tctx.fillRect(33, 30, 23, 31);
        tctx.fillStyle = '#e2e8f0';
        tctx.fillRect(27, 42, 2, 4);
        tctx.fillRect(35, 42, 2, 4);
    });

    // --- MOBILIER MI-HAUTEUR (20..23) ---
    DESK_CONFIG[20] = {
        height: 0.32,
        topColor: '#e6c08a',
        rimColor: '#926232',
        texture: makeClassroomTex((tctx) => {
            // Fond ombré sous le pupitre (ton plancher ombré pour montrer les pattes)
            tctx.fillStyle = '#a49885';
            tctx.fillRect(0, 0, 64, 64);
            tctx.fillStyle = '#8b7f6c';
            tctx.fillRect(4, 24, 56, 40);

            // Bordure bois du dessus
            tctx.fillStyle = '#d4a36a';
            tctx.fillRect(0, 0, 64, 7);
            tctx.fillStyle = '#926232';
            tctx.fillRect(0, 6, 64, 2);

            // Casier ouvert avec cahiers colorés
            tctx.fillStyle = '#334155';
            tctx.fillRect(4, 8, 56, 17);
            tctx.fillStyle = '#0f172a';
            tctx.fillRect(7, 10, 50, 12);
            tctx.fillStyle = '#38bdf8';
            tctx.fillRect(10, 14, 16, 7);
            tctx.fillStyle = '#f43f5e';
            tctx.fillRect(28, 15, 14, 6);
            tctx.fillStyle = '#facc15';
            tctx.fillRect(44, 16, 10, 5);

            // Pattes tubulaires chromées
            tctx.fillStyle = '#cbd5e1';
            tctx.fillRect(6, 25, 5, 36);
            tctx.fillRect(53, 25, 5, 36);
            tctx.fillStyle = '#1e293b';
            tctx.fillRect(5, 60, 7, 4);
            tctx.fillRect(52, 60, 7, 4);
        })
    };

    DESK_CONFIG[21] = {
        height: 0.38,
        topColor: '#a46d3b',
        rimColor: '#5c3718',
        texture: makeClassroomTex((tctx) => {
            tctx.fillStyle = '#7c7060';
            tctx.fillRect(0, 0, 64, 64);

            // Rebord chêne du bureau du prof
            tctx.fillStyle = '#854d0e';
            tctx.fillRect(0, 0, 64, 7);
            tctx.fillStyle = '#5c3718';
            tctx.fillRect(0, 6, 64, 2);

            // Panneau central & deux caissons à tiroirs
            tctx.fillStyle = '#925827';
            tctx.fillRect(18, 8, 28, 40);

            [2, 46].forEach((dx) => {
                tctx.fillStyle = '#78350f';
                tctx.fillRect(dx, 8, 16, 56);
                [11, 28, 45].forEach((dy) => {
                    tctx.fillStyle = '#a16207';
                    tctx.fillRect(dx + 2, dy, 12, 14);
                    tctx.fillStyle = '#facc15';
                    tctx.fillRect(dx + 6, dy + 6, 4, 2);
                });
            });
        })
    };

    DESK_CONFIG[22] = {
        height: 0.35,
        topColor: '#cbd5e1',
        rimColor: '#64748b',
        texture: makeClassroomTex((tctx) => {
            tctx.fillStyle = '#9b8f7d';
            tctx.fillRect(0, 0, 64, 64);

            tctx.fillStyle = '#94a3b8';
            tctx.fillRect(0, 0, 64, 6);
            tctx.fillStyle = '#475569';
            tctx.fillRect(0, 6, 64, 6);

            // Tour PC & câbles
            tctx.fillStyle = '#1e293b';
            tctx.fillRect(11, 24, 15, 37);
            tctx.fillStyle = '#22d3ee';
            tctx.fillRect(17, 29, 3, 3);
            tctx.strokeStyle = '#0f172a';
            tctx.lineWidth = 2;
            tctx.beginPath();
            tctx.moveTo(32, 12);
            tctx.quadraticCurveTo(36, 36, 26, 42);
            tctx.stroke();

            // Pattes métal
            tctx.fillStyle = '#64748b';
            tctx.fillRect(4, 12, 4, 52);
            tctx.fillRect(56, 12, 4, 52);
        })
    };

    DESK_CONFIG[23] = {
        height: 0.33,
        topColor: '#eab676',
        rimColor: '#0369a1',
        texture: makeClassroomTex((tctx) => {
            tctx.fillStyle = '#9b8f7d';
            tctx.fillRect(0, 0, 64, 64);

            tctx.fillStyle = '#d99b52';
            tctx.fillRect(0, 0, 64, 6);
            tctx.fillStyle = '#0369a1';
            tctx.fillRect(2, 6, 60, 24);

            // Casiers d'art avec papiers & gobelets
            tctx.fillStyle = '#0c4a6e';
            tctx.fillRect(8, 10, 22, 16);
            tctx.fillRect(34, 10, 22, 16);
            tctx.fillStyle = '#fde047';
            tctx.fillRect(10, 20, 18, 4);
            tctx.fillStyle = '#f43f5e';
            tctx.fillRect(10, 16, 18, 3);
            tctx.fillStyle = '#38bdf8';
            tctx.fillRect(37, 14, 6, 11);
            tctx.fillStyle = '#4ade80';
            tctx.fillRect(46, 14, 6, 11);

            // Pattes bleues
            tctx.fillStyle = '#0369a1';
            tctx.fillRect(5, 30, 6, 34);
            tctx.fillRect(53, 30, 6, 34);
        })
    };
    // Textures de la vraie porte battante 3D (CLASSE 104, partagées avec Niveau 0)
    if (LEVELS[0] && typeof LEVELS[0].buildTextures === 'function') {
        LEVELS[0].buildTextures();
    }
    const baseDoors = (LEVELS[0] && LEVELS[0].doorTextures) || {};
    const classTransomInt = document.createElement('canvas');
    classTransomInt.width = 64;
    classTransomInt.height = 24;
    const ctCtx = classTransomInt.getContext('2d');
    ctCtx.imageSmoothingEnabled = false;
    ctCtx.fillStyle = '#f5efe4';
    ctCtx.fillRect(0, 0, 64, 24);
    ctCtx.fillStyle = '#e5dccb';
    ctCtx.fillRect(0, 0, 64, 3);
    ctCtx.fillStyle = '#93c5fd';
    ctCtx.fillRect(0, 6, 64, 3);
    ctCtx.fillStyle = '#1e3a8a';
    ctCtx.fillRect(14, 4, 36, 11);
    ctCtx.strokeStyle = '#facc15';
    ctCtx.lineWidth = 1.2;
    ctCtx.strokeRect(15, 5, 34, 9);
    ctCtx.fillStyle = '#fef08a';
    ctCtx.font = 'bold 6px monospace';
    ctCtx.textAlign = 'center';
    ctCtx.textBaseline = 'middle';
    ctCtx.fillText('104 · SORTIE', 32, 9.5);
    ctCtx.fillStyle = '#78350f';
    ctCtx.fillRect(0, 18, 64, 6);

    LEVELS[1].doorTextures = {
        ...baseDoors,
        classTransomInt
    };
}

if (LEVELS[1]) {
    LEVELS[1].wallTextures = WALL_TEXTURES;
    LEVELS[1].deskConfig = DESK_CONFIG;
}
