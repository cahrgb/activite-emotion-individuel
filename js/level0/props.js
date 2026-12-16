/***********************************************************************
 * ACCESSOIRES 3D, ÉLÈVES ANIMÉS & INTERACTION CASIER (PROLOGUE NIVEAU 0)
 ***********************************************************************/

function isMorningBusPresent() {
    const mi = gameState.morningIntro;
    if (!mi) return false;
    if (!mi.completed) return true;
    return typeof isAllLevelsCompleted === 'function' && isAllLevelsCompleted();
}

function buildWalkableBusBoxes() {
    if (!isMorningBusPresent()) return [];
    const tex = LEVELS[0] && LEVELS[0].busTextures;
    if (!tex) return [];
    const mi = gameState.morningIntro || {};
    const off = mi.busOffsetY || 0;
    const doorOpen = mi.busDoorOpen || 0;
    const leafW = 0.45 * (1 - doorOpen * 0.82);

    const boxes = [
        // 1. Capot moteur avant (plus bas que l'œil, visible par le pare-brise et de l'extérieur)
        {
            minX: 17.24, maxX: 18.18, minY: 6.20 + off, maxY: 6.75 + off,
            height: 0.48, topColor: '#facc15', rimColor: '#ca8a04',
            texture: tex.hoodCurb,
            sideTextures: { west: tex.hoodFront, north: tex.hoodCurb, south: tex.hoodStreet, east: tex.hoodFront }
        },
        // 2. Cloison pare-brise avant (vitres transparentes!)
        {
            minX: 17.12, maxX: 18.30, minY: 6.75 + off, maxY: 6.81 + off,
            height: 0.90, topColor: '#facc15', rimColor: '#ca8a04',
            texture: tex.frontExt,
            sideTextures: { west: tex.frontExt, east: tex.frontInt, north: tex.frameTex, south: tex.frameTex }
        },
        // 3. Cloison arrière (3 vitres transparentes!)
        {
            minX: 17.12, maxX: 18.30, minY: 9.89 + off, maxY: 9.95 + off,
            height: 0.90, topColor: '#facc15', rimColor: '#ca8a04',
            texture: tex.rearExt,
            sideTextures: { east: tex.rearExt, west: tex.rearInt, north: tex.frameTex, south: tex.frameTex }
        },
        // 4. Paroi droite / côté trottoir (derrière la porte avant-droite, 5 vitres transparentes!)
        {
            minX: 17.12, maxX: 17.18, minY: 7.71 + off, maxY: 9.89 + off,
            height: 0.90, topColor: '#facc15', rimColor: '#ca8a04',
            texture: tex.curbExt,
            sideTextures: { north: tex.curbExt, south: tex.curbInt, west: tex.frameTex, east: tex.frameTex }
        },
        // 5. Linteau au-dessus de la porte avant-droite (sans collision)
        {
            minX: 17.12, maxX: 17.18, minY: 6.81 + off, maxY: 7.71 + off,
            minZ: 0.74, height: 0.90, noCollision: true,
            topColor: '#facc15', rimColor: '#ca8a04',
            texture: tex.doorTransom,
            sideTextures: { north: tex.doorTransom, south: tex.doorTransom, west: tex.frameTex, east: tex.frameTex }
        },
        // 6. Paroi gauche / côté rue (fenêtre chauffeur + 6 vitres passagers transparentes + ARRÊT)
        {
            minX: 18.24, maxX: 18.30, minY: 6.81 + off, maxY: 9.89 + off,
            height: 0.90, topColor: '#facc15', rimColor: '#ca8a04',
            texture: tex.streetExt,
            sideTextures: { south: tex.streetExt, north: tex.streetInt, west: tex.frameTex, east: tex.frameTex }
        },
        // 7. Tableau de bord du chauffeur (avant-gauche)
        {
            minX: 17.88, maxX: 18.24, minY: 6.81 + off, maxY: 7.20 + off,
            minZ: 0.11, height: 0.44, topColor: '#1e293b', rimColor: '#0f172a',
            texture: tex.dashTex
        }
    ];

    // 8. Vantaux animés de la porte pliante avant-droite (x=17.12..17.18, y=6.81..7.71)
    if (leafW > 0.03) {
        boxes.push(
            {
                minX: 17.12, maxX: 17.18, minY: 6.81 + off, maxY: 6.81 + leafW + off,
                height: 0.76, topColor: '#eab308', rimColor: '#0f172a',
                texture: tex.doorLeaf,
                sideTextures: { north: tex.doorLeaf, south: tex.doorLeaf, west: tex.frameTex, east: tex.frameTex }
            },
            {
                minX: 17.12, maxX: 17.18, minY: 7.71 - leafW + off, maxY: 7.71 + off,
                height: 0.76, topColor: '#eab308', rimColor: '#0f172a',
                texture: tex.doorLeaf,
                sideTextures: { north: tex.doorLeaf, south: tex.doorLeaf, west: tex.frameTex, east: tex.frameTex }
            }
        );
    }

    // 9. Vrais bancs d'autobus en L
    const seatRows = [7.86, 8.50, 9.14];
    for (let i = 0; i < seatRows.length; i++) {
        const sy = seatRows[i];
        boxes.push(
            {
                minX: 18.02, maxX: 18.24, minY: sy + off, maxY: sy + 0.26 + off,
                minZ: 0.11, height: 0.24, topColor: '#15803d', rimColor: '#052e16',
                texture: tex.seatCushionTex
            },
            {
                minX: 18.02, maxX: 18.24, minY: sy + 0.26 + off, maxY: sy + 0.35 + off,
                minZ: 0.20, height: 0.48, topColor: '#cbd5e1', rimColor: '#052e16',
                texture: tex.seatBackTex
            },
            {
                minX: 17.18, maxX: 17.40, minY: sy + off, maxY: sy + 0.26 + off,
                minZ: 0.11, height: 0.24, topColor: '#15803d', rimColor: '#052e16',
                texture: tex.seatCushionTex
            },
            {
                minX: 17.18, maxX: 17.40, minY: sy + 0.26 + off, maxY: sy + 0.35 + off,
                minZ: 0.20, height: 0.48, topColor: '#cbd5e1', rimColor: '#052e16',
                texture: tex.seatBackTex
            }
        );
    }

    return boxes;
}

function buildLevel0ExtraBoxes() {
    const boxes = buildWalkableBusBoxes().map((b) => ({ ...b, isBusBox: true }));
    const dtex = LEVELS[0] && LEVELS[0].doorTextures;
    if (!dtex) return boxes;
    const mi = gameState.morningIntro || {};
    const unlocked2 = typeof isLevelUnlocked === 'function' && isLevelUnlocked(2);
    const unlocked3 = typeof isLevelUnlocked === 'function' && isLevelUnlocked(3);

    // 1. Double porte d'entrée ÉCOLE (Row 13, Cols 7..8 : x=13.36..13.64, y=7.0..9.0)
    boxes.push(
        {
            minX: 13.36, maxX: 13.64, minY: 7.0, maxY: 9.0,
            minZ: 0.76, height: 1.0, noCollision: true,
            topColor: '#1e3a8a', rimColor: '#facc15',
            texture: dtex.schoolTransomExt,
            sideTextures: {
                south: dtex.schoolTransomExt,
                north: dtex.schoolTransomInt,
                east: dtex.schoolJambTex,
                west: dtex.schoolJambTex
            }
        },
        { minX: 13.36, maxX: 13.64, minY: 7.0, maxY: 7.07, height: 1.0, topColor: '#1e3a8a', rimColor: '#0f172a', texture: dtex.schoolJambTex },
        { minX: 13.36, maxX: 13.64, minY: 8.93, maxY: 9.0, height: 1.0, topColor: '#1e3a8a', rimColor: '#0f172a', texture: dtex.schoolJambTex }
    );
    if ((mi.doorOpen || 0) < 0.35) {
        boxes.push({ minX: 13.42, maxX: 13.58, minY: 7.07, maxY: 8.93, height: 0.76, noRender: true });
    }

    // 2. Porte de la salle de CLASSE 104 (Row 9, Col 11 : x=9.0..10.0, y=11.0..11.20)
    boxes.push(
        {
            minX: 9.0, maxX: 10.0, minY: 11.0, maxY: 11.20,
            minZ: 0.76, height: 1.0, noCollision: true,
            topColor: '#78350f', rimColor: '#451a03',
            texture: dtex.classTransomTex,
            sideTextures: { west: dtex.classTransomTex, east: dtex.classTransomTex, north: dtex.classJambTex, south: dtex.classJambTex }
        },
        { minX: 9.0, maxX: 9.07, minY: 11.0, maxY: 11.20, height: 1.0, topColor: '#78350f', rimColor: '#451a03', texture: dtex.classJambTex },
        { minX: 9.93, maxX: 10.0, minY: 11.0, maxY: 11.20, height: 1.0, topColor: '#78350f', rimColor: '#451a03', texture: dtex.classJambTex }
    );
    if ((mi.classDoorOpen || 0) < 0.45) {
        boxes.push({ minX: 9.07, maxX: 9.93, minY: 11.02, maxY: 11.18, height: 0.76, noRender: true });
    }

    const canOpen2 = Boolean(mi.lockerDone && unlocked2);
    const canOpen3 = Boolean(mi.lockerDone && unlocked3);

    // 3. Barrière du corridor GYMNASE (Row 9, y=4.82..5.0)
    boxes.push(
        {
            minX: 9.0, maxX: 10.0, minY: 4.82, maxY: 5.0,
            minZ: 0.76, height: 1.0, noCollision: true,
            topColor: unlocked2 ? '#7c2d12' : '#450a0a',
            rimColor: unlocked2 ? '#fb923c' : '#ef4444',
            texture: unlocked2 ? dtex.gymGateTransom : dtex.gymGateTransomLocked
        },
        { minX: 9.0, maxX: 9.07, minY: 4.82, maxY: 5.0, height: 1.0, topColor: '#334155', rimColor: '#0f172a', texture: dtex.schoolJambTex },
        { minX: 9.93, maxX: 10.0, minY: 4.82, maxY: 5.0, height: 1.0, topColor: '#334155', rimColor: '#0f172a', texture: dtex.schoolJambTex }
    );
    if (!canOpen2 || (mi.gymGateOpen || 0) < 0.45) {
        boxes.push({ minX: 9.0, maxX: 10.0, minY: 4.80, maxY: 5.02, height: 1.0, noRender: true });
    }

    // 4. Double porte d'entrée du GYMNASE (Row 7, x=7.0..7.2, y=1.0..3.0)
    boxes.push({
        minX: 7.0, maxX: 7.20, minY: 1.0, maxY: 3.0,
        minZ: 0.76, height: 1.0, noCollision: true,
        topColor: '#9a3412', rimColor: '#fb923c',
        texture: dtex.gymDoubleTransom
    });
    if (!canOpen2 || (mi.gymDoorOpen || 0) < 0.45) {
        boxes.push({ minX: 7.0, maxX: 7.22, minY: 1.0, maxY: 3.0, height: 1.0, noRender: true });
    }

    // 5. Barrière du corridor COUR DE RÉCRÉ (Row 6, x=6.82..7.0, y=7.0..9.0)
    boxes.push(
        {
            minX: 6.82, maxX: 7.0, minY: 7.0, maxY: 9.0,
            minZ: 0.76, height: 1.0, noCollision: true,
            topColor: unlocked3 ? '#0c4a6e' : '#450a0a',
            rimColor: unlocked3 ? '#38bdf8' : '#ef4444',
            texture: unlocked3 ? dtex.courtyardGateTransom : dtex.courtyardGateTransomLocked
        },
        { minX: 6.82, maxX: 7.0, minY: 7.0, maxY: 7.07, height: 1.0, topColor: '#334155', rimColor: '#0f172a', texture: dtex.schoolJambTex },
        { minX: 6.82, maxX: 7.0, minY: 8.93, maxY: 9.0, height: 1.0, topColor: '#334155', rimColor: '#0f172a', texture: dtex.schoolJambTex }
    );
    if (!canOpen3 || (mi.courtyardGateOpen || 0) < 0.45) {
        boxes.push({ minX: 6.80, maxX: 7.02, minY: 7.0, maxY: 9.0, height: 1.0, noRender: true });
    }

    // 6. Obstacle bas tutoriel de saut avant la Cour de Récré (Row 2, x=2.55..2.95, y=7.0..9.0)
    boxes.push({
        minX: 2.55, maxX: 2.95, minY: 7.0, maxY: 9.0,
        height: 0.26, jumpable: true,
        topColor: '#facc15', rimColor: '#0f172a',
        texture: dtex.jumpHurdleTex
    });

    // 7. Double porte de sortie vers la COUR DE RÉCRÉ (Row 1, x=1.0..1.2, y=7.0..9.0)
    boxes.push({
        minX: 1.0, maxX: 1.20, minY: 7.0, maxY: 9.0,
        minZ: 0.76, height: 1.0, noCollision: true,
        topColor: '#14532d', rimColor: '#4ade80',
        texture: dtex.courtyardExitTransom
    });
    if (!canOpen3 || (mi.courtyardDoorOpen || 0) < 0.45) {
        boxes.push({ minX: 1.0, maxX: 1.22, minY: 7.0, maxY: 9.0, height: 1.0, noRender: true });
    }

    return boxes;
}

function buildLevel0SwingingDoors() {
    const dtex = LEVELS[0] && LEVELS[0].doorTextures;
    if (!dtex) return [];
    const mi = gameState.morningIntro || {};
    const open = mi.doorOpen || 0;
    const a = open * (82 * Math.PI / 180);
    const classOpen = mi.classDoorOpen || 0;
    const ca = classOpen * (84 * Math.PI / 180);
    const unlocked2 = typeof isLevelUnlocked === 'function' && isLevelUnlocked(2);
    const unlocked3 = typeof isLevelUnlocked === 'function' && isLevelUnlocked(3);
    const canOpen2 = Boolean(mi.lockerDone && unlocked2);
    const canOpen3 = Boolean(mi.lockerDone && unlocked3);
    const gGateA = canOpen2 ? (mi.gymGateOpen || 0) * (82 * Math.PI / 180) : 0;
    const gDoorA = canOpen2 ? (mi.gymDoorOpen || 0) * (80 * Math.PI / 180) : 0;
    const cGateA = canOpen3 ? (mi.courtyardGateOpen || 0) * (82 * Math.PI / 180) : 0;
    const cDoorA = canOpen3 ? (mi.courtyardDoorOpen || 0) * (80 * Math.PI / 180) : 0;

    const gGateTex = unlocked2 ? dtex.gymGateDoorUnlocked : dtex.gymGateDoorLocked;
    const cGateTex = unlocked3 ? dtex.courtyardGateDoorUnlocked : dtex.courtyardGateDoorLocked;
    const gInnerTex = unlocked2 ? dtex.gymDoubleDoorTex : dtex.gymGateDoorLocked;
    const cInnerTex = unlocked3 ? dtex.courtyardExitDoorTex : dtex.courtyardGateDoorLocked;

    return [
        // Double porte battante d'entrée ÉCOLE
        {
            x1: 13.50, y1: 7.07,
            x2: 13.50 - Math.sin(a) * 0.93, y2: 7.07 + Math.cos(a) * 0.93,
            height: 0.76, frontTex: dtex.schoolDoorTex, backTex: dtex.schoolDoorTex, rimColor: '#0f172a', shadeSide: open > 0.4
        },
        {
            x1: 13.50, y1: 8.93,
            x2: 13.50 - Math.sin(a) * 0.93, y2: 8.93 - Math.cos(a) * 0.93,
            height: 0.76, frontTex: dtex.schoolDoorTex, backTex: dtex.schoolDoorTex, rimColor: '#0f172a', shadeSide: open > 0.4
        },
        // Porte battante CLASSE 104
        {
            x1: 9.07, y1: 11.10,
            x2: 9.07 + Math.cos(ca) * 0.86, y2: 11.10 + Math.sin(ca) * 0.86,
            height: 0.76, frontTex: dtex.classDoorFront, backTex: dtex.classDoorBack, rimColor: '#451a03', shadeSide: classOpen > 0.4
        },
        // Barrière corridor GYMNASE (s'ouvre vers l'Ouest -y)
        {
            x1: 9.06, y1: 4.91,
            x2: 9.06 + Math.cos(gGateA) * 0.88, y2: 4.91 - Math.sin(gGateA) * 0.88,
            height: 0.76, frontTex: gGateTex, backTex: gGateTex, rimColor: '#7c2d12', shadeSide: (mi.gymGateOpen || 0) > 0.4
        },
        // Double porte d'entrée GYMNASE
        {
            x1: 7.10, y1: 1.07,
            x2: 7.10 - Math.sin(gDoorA) * 0.93, y2: 1.07 + Math.cos(gDoorA) * 0.93,
            height: 0.76, frontTex: gInnerTex, backTex: gInnerTex, rimColor: '#7c2d12', shadeSide: canOpen2 && (mi.gymDoorOpen || 0) > 0.4
        },
        {
            x1: 7.10, y1: 2.93,
            x2: 7.10 - Math.sin(gDoorA) * 0.93, y2: 2.93 - Math.cos(gDoorA) * 0.93,
            height: 0.76, frontTex: gInnerTex, backTex: gInnerTex, rimColor: '#7c2d12', shadeSide: canOpen2 && (mi.gymDoorOpen || 0) > 0.4
        },
        // Double barrière corridor COUR DE RÉCRÉ
        {
            x1: 6.91, y1: 7.07,
            x2: 6.91 - Math.sin(cGateA) * 0.93, y2: 7.07 + Math.cos(cGateA) * 0.93,
            height: 0.76, frontTex: cGateTex, backTex: cGateTex, rimColor: '#0c4a6e', shadeSide: canOpen3 && (mi.courtyardGateOpen || 0) > 0.4
        },
        {
            x1: 6.91, y1: 8.93,
            x2: 6.91 - Math.sin(cGateA) * 0.93, y2: 8.93 - Math.cos(cGateA) * 0.93,
            height: 0.76, frontTex: cGateTex, backTex: cGateTex, rimColor: '#0c4a6e', shadeSide: canOpen3 && (mi.courtyardGateOpen || 0) > 0.4
        },
        // Double porte sortie COUR DE RÉCRÉ
        {
            x1: 1.10, y1: 7.07,
            x2: 1.10 - Math.sin(cDoorA) * 0.93, y2: 7.07 + Math.cos(cDoorA) * 0.93,
            height: 0.76, frontTex: cInnerTex, backTex: cInnerTex, rimColor: '#14532d', shadeSide: canOpen3 && (mi.courtyardDoorOpen || 0) > 0.4
        },
        {
            x1: 1.10, y1: 8.93,
            x2: 1.10 - Math.sin(cDoorA) * 0.93, y2: 8.93 - Math.cos(cDoorA) * 0.93,
            height: 0.76, frontTex: cInnerTex, backTex: cInnerTex, rimColor: '#14532d', shadeSide: canOpen3 && (mi.courtyardDoorOpen || 0) > 0.4
        }
    ];
}

function drawMorningProp(c, propId, phase, ent) {
    if (propId === 'bus_driver') {
        c.save();
        // Ombre au sol de l'autobus
        c.fillStyle = 'rgba(0,0,0,0.28)';
        c.beginPath();
        c.ellipse(0, 56, 22, 6, 0, 0, Math.PI * 2);
        c.fill();
        // Dossier du siège chauffeur
        c.fillStyle = '#14532d';
        c.strokeStyle = '#052e16';
        c.lineWidth = 2;
        c.beginPath();
        c.roundRect(-18, 8, 36, 44, 6);
        c.fill();
        c.stroke();
        // Épaules / veste du chauffeur
        c.fillStyle = '#1e3a8a';
        c.beginPath();
        c.roundRect(-20, -8, 40, 34, 9);
        c.fill();
        c.strokeStyle = '#0f172a';
        c.stroke();
        // Volant visible sur le côté
        c.strokeStyle = '#020617';
        c.lineWidth = 4;
        c.beginPath();
        c.ellipse(-18, 4, 9, 5, -0.3, 0, Math.PI * 2);
        c.stroke();
        // Tête + casquette de chauffeur
        c.fillStyle = '#fed7aa';
        c.beginPath();
        c.arc(0, -22, 12, 0, Math.PI * 2);
        c.fill();
        c.strokeStyle = '#0f172a';
        c.lineWidth = 2;
        c.stroke();
        c.fillStyle = '#0f172a';
        c.beginPath();
        c.arc(0, -25, 12.5, Math.PI * 0.9, Math.PI * 2.1);
        c.fill();
        c.fillRect(-14, -27, 28, 4);
        c.restore();
        return;
    }

    if (propId === 'bus_exit_arrow') {
        const pulse = 0.5 + 0.5 * Math.sin(phase * 4.5);
        const floatY = Math.sin(phase * 3.8) * 5;
        c.save();
        c.translate(0, floatY);
        const grad = c.createRadialGradient(0, -4, 3, 0, -4, 28 + pulse * 8);
        grad.addColorStop(0, 'rgba(250, 204, 21, 0.85)');
        grad.addColorStop(1, 'rgba(250, 204, 21, 0)');
        c.fillStyle = grad;
        c.beginPath();
        c.arc(0, -4, 28 + pulse * 8, 0, Math.PI * 2);
        c.fill();

        c.fillStyle = '#422006';
        c.strokeStyle = '#facc15';
        c.lineWidth = 2.6;
        c.beginPath();
        c.roundRect(-24, -16, 48, 24, 7);
        c.fill();
        c.stroke();

        c.fillStyle = '#fef08a';
        c.font = 'bold 11px monospace';
        c.textAlign = 'center';
        c.textBaseline = 'middle';
        c.fillText('SORTIE →', 0, -4);
        c.restore();
        return;
    }

    if (propId === 'school_tree') {
        const sway = Math.sin(phase * 1.4 + ((ent && ent.x) || 0)) * 2.5;
        c.save();

        // Ombre au sol sur le gazon
        c.fillStyle = 'rgba(0,0,0,0.25)';
        c.beginPath();
        c.ellipse(0, 56, 32, 9, 0, 0, Math.PI * 2);
        c.fill();

        // Tronc d'arbre
        c.fillStyle = '#78350f';
        c.strokeStyle = '#451a03';
        c.lineWidth = 2.5;
        c.beginPath();
        c.roundRect(-10, 4, 20, 52, 4);
        c.fill();
        c.stroke();

        // Feuillage vert touffu en 3 masses
        c.translate(sway, 0);
        c.fillStyle = '#15803d';
        c.beginPath();
        c.arc(-20, -6, 24, 0, Math.PI * 2);
        c.arc(20, -6, 24, 0, Math.PI * 2);
        c.arc(0, -24, 28, 0, Math.PI * 2);
        c.fill();

        // Reflets vert clair
        c.fillStyle = '#22c55e';
        c.beginPath();
        c.arc(-14, -12, 16, 0, Math.PI * 2);
        c.arc(14, -12, 16, 0, Math.PI * 2);
        c.arc(0, -30, 20, 0, Math.PI * 2);
        c.fill();

        c.restore();
        return;
    }

    if (propId === 'walking_student') {
        const shirtColor = (ent && ent.shirtColor) || '#3b82f6';
        const packColor = (ent && ent.packColor) || '#ef4444';
        const hairColor = (ent && ent.hairColor) || '#451a03';

        if (ent && ent.busState === 'seated') {
            const busSway = (gameState.morningIntro && gameState.morningIntro.busRideActive)
                ? Math.sin(phase * 4.5 + (ent.seatY || 0)) * 1.4
                : 0;
            c.save();
            c.translate(0, busSway);

            // Épaules / chandail assis sur le banc
            c.fillStyle = shirtColor;
            c.beginPath();
            c.roundRect(-17, 4, 34, 40, 8);
            c.fill();
            c.strokeStyle = '#0f172a';
            c.lineWidth = 2;
            c.stroke();

            // Sac à dos contre le dossier
            c.fillStyle = packColor;
            c.beginPath();
            c.roundRect(-13, 8, 26, 30, 6);
            c.fill();
            c.strokeStyle = '#0f172a';
            c.lineWidth = 1.8;
            c.stroke();

            // Tête et cheveux dépassant au-dessus du dossier
            c.fillStyle = '#fed7aa';
            c.beginPath();
            c.arc(0, -10, 13, 0, Math.PI * 2);
            c.fill();
            c.strokeStyle = '#0f172a';
            c.lineWidth = 2;
            c.stroke();

            c.fillStyle = hairColor;
            c.beginPath();
            c.arc(0, -13, 13, Math.PI * 0.95, Math.PI * 2.05);
            c.fill();

            c.restore();
            return;
        }

        const bob = Math.sin(phase * 6.5) * 4;
        const legSwing = Math.sin(phase * 6.5) * 7;

        c.save();
        c.translate(0, bob);

        // Ombre au sol
        c.fillStyle = 'rgba(0,0,0,0.28)';
        c.beginPath();
        c.ellipse(0, 56, 20, 6, 0, 0, Math.PI * 2);
        c.fill();

        // Jambes animées
        c.strokeStyle = '#1e293b';
        c.lineWidth = 8;
        c.lineCap = 'round';
        c.beginPath();
        c.moveTo(-7, 26);
        c.lineTo(-9 - legSwing * 0.4, 52);
        c.moveTo(7, 26);
        c.lineTo(9 + legSwing * 0.4, 52);
        c.stroke();

        // Chaussures
        c.fillStyle = '#f8fafc';
        c.fillRect(-14 - legSwing * 0.4, 49, 10, 5);
        c.fillRect(4 + legSwing * 0.4, 49, 10, 5);

        // Corps / chandail
        c.fillStyle = shirtColor;
        c.beginPath();
        c.roundRect(-16, -6, 32, 34, 8);
        c.fill();
        c.strokeStyle = '#0f172a';
        c.lineWidth = 2;
        c.stroke();

        // Sac à dos (visible de dos / côté)
        c.fillStyle = packColor;
        c.beginPath();
        c.roundRect(-13, -2, 26, 25, 6);
        c.fill();
        c.strokeStyle = '#0f172a';
        c.lineWidth = 1.8;
        c.stroke();
        // Poche du sac
        c.fillStyle = 'rgba(255,255,255,0.25)';
        c.fillRect(-8, 10, 16, 8);

        // Tête
        c.fillStyle = '#fed7aa';
        c.beginPath();
        c.arc(0, -20, 13, 0, Math.PI * 2);
        c.fill();
        c.strokeStyle = '#0f172a';
        c.lineWidth = 2;
        c.stroke();

        // Cheveux
        c.fillStyle = hairColor;
        c.beginPath();
        c.arc(0, -23, 13, Math.PI * 0.95, Math.PI * 2.05);
        c.fill();

        c.restore();
        return;
    }

    if (propId === 'my_locker') {
        const pulse = 0.5 + 0.5 * Math.sin(phase * 4.5);
        const floatY = Math.sin(phase * 3.5) * 6;
        c.save();
        c.translate(0, floatY);

        // Halo cyan/or pulsant devant le casier
        const grad = c.createRadialGradient(0, -6, 4, 0, -6, 34 + pulse * 8);
        grad.addColorStop(0, 'rgba(34, 211, 238, 0.85)');
        grad.addColorStop(0.55, 'rgba(250, 204, 21, 0.45)');
        grad.addColorStop(1, 'rgba(34, 211, 238, 0)');
        c.fillStyle = grad;
        c.beginPath();
        c.arc(0, -6, 34 + pulse * 8, 0, Math.PI * 2);
        c.fill();

        // Badge cadenas / flèche vers le bas
        c.fillStyle = '#083344';
        c.strokeStyle = '#facc15';
        c.lineWidth = 3;
        c.beginPath();
        c.roundRect(-20, -24, 40, 32, 8);
        c.fill();
        c.stroke();

        c.fillStyle = '#fef08a';
        c.font = 'bold 20px sans-serif';
        c.textAlign = 'center';
        c.textBaseline = 'middle';
        c.fillText('🔐', 0, -8);

        c.restore();
        return;
    }

    if (propId === 'courtyard_jump_hint') {
        const done = Boolean(gameState.morningIntro && gameState.morningIntro.courtyardJumpDone);
        const pulse = 0.5 + 0.5 * Math.sin(phase * 5.0);
        const floatY = Math.sin(phase * 4.2) * 5;
        c.save();
        c.translate(0, floatY);

        const grad = c.createRadialGradient(0, -4, 4, 0, -4, 34 + pulse * 8);
        grad.addColorStop(0, done ? 'rgba(34, 197, 94, 0.75)' : 'rgba(250, 204, 21, 0.85)');
        grad.addColorStop(1, 'rgba(0, 0, 0, 0)');
        c.fillStyle = grad;
        c.beginPath();
        c.arc(0, -4, 34 + pulse * 8, 0, Math.PI * 2);
        c.fill();

        c.fillStyle = done ? '#052e16' : '#0f172a';
        c.strokeStyle = done ? '#4ade80' : '#facc15';
        c.lineWidth = 2.6;
        c.beginPath();
        c.roundRect(-34, -17, 68, 26, 7);
        c.fill();
        c.stroke();

        c.fillStyle = done ? '#bbf7d0' : '#fef08a';
        c.font = 'bold 10px monospace';
        c.textAlign = 'center';
        c.textBaseline = 'middle';
        c.fillText(done ? '✓ SAUT OK' : '▲ ESPACE', 0, -4);
        c.restore();
        return;
    }

    if (propId === 'classroom_entry' || propId === 'gym_gate' || propId === 'gym_entry' || propId === 'courtyard_gate' || propId === 'courtyard_entry') {
        const pulse = 0.5 + 0.5 * Math.sin(phase * 4.8);
        const floatY = Math.sin(phase * 3.8) * 5;
        const isLockedGate = propId === 'gym_gate' || propId === 'courtyard_gate';
        const icon = isLockedGate ? '🔒' : (propId === 'gym_entry' ? '🏀' : (propId === 'courtyard_entry' ? '🌳' : '🚪'));
        const bgCol = isLockedGate ? '#450a0a' : (propId === 'gym_entry' ? '#431407' : (propId === 'courtyard_entry' ? '#082f49' : '#052e16'));
        const borderCol = isLockedGate ? '#f87171' : (propId === 'gym_entry' ? '#fb923c' : (propId === 'courtyard_entry' ? '#38bdf8' : '#4ade80'));
        const glowCol = isLockedGate ? 'rgba(239, 68, 68, 0.75)' : (propId === 'gym_entry' ? 'rgba(249, 115, 22, 0.82)' : 'rgba(34, 197, 94, 0.82)');

        c.save();
        c.translate(0, floatY);
        const grad = c.createRadialGradient(0, -6, 4, 0, -6, 32 + pulse * 8);
        grad.addColorStop(0, glowCol);
        grad.addColorStop(1, 'rgba(0, 0, 0, 0)');
        c.fillStyle = grad;
        c.beginPath();
        c.arc(0, -6, 32 + pulse * 8, 0, Math.PI * 2);
        c.fill();

        c.fillStyle = bgCol;
        c.strokeStyle = borderCol;
        c.lineWidth = 3;
        c.beginPath();
        c.roundRect(-20, -22, 40, 32, 8);
        c.fill();
        c.stroke();

        c.fillStyle = '#ffffff';
        c.font = 'bold 19px sans-serif';
        c.textAlign = 'center';
        c.textBaseline = 'middle';
        c.fillText(icon, 0, -6);
        c.restore();
        return;
    }

    if (propId === 'pickup_smg' || propId === 'pickup_cannon') {
        const isCannon = propId === 'pickup_cannon';
        const pulse = 0.5 + 0.5 * Math.sin(phase * 5.2);
        const floatY = Math.sin(phase * 3.8) * 6;
        c.save();
        c.lineJoin = 'round';
        c.lineCap = 'round';

        // Socle lumineux au sol
        c.fillStyle = isCannon ? 'rgba(239, 68, 68, 0.35)' : 'rgba(245, 158, 11, 0.35)';
        c.beginPath();
        c.ellipse(0, 44, 28 + pulse * 4, 8, 0, 0, Math.PI * 2);
        c.fill();

        c.translate(0, floatY);
        const aura = c.createRadialGradient(0, -4, 4, 0, -4, 44 + pulse * 10);
        aura.addColorStop(0, isCannon ? 'rgba(239, 68, 68, 0.90)' : 'rgba(245, 158, 11, 0.90)');
        aura.addColorStop(0.55, 'rgba(34, 211, 238, 0.38)');
        aura.addColorStop(1, 'rgba(0, 0, 0, 0)');
        c.fillStyle = aura;
        c.beginPath();
        c.arc(0, -4, 44 + pulse * 10, 0, Math.PI * 2);
        c.fill();

        // Silhouette jouet Super Soaker flottante avec eau transparente animée
        c.strokeStyle = '#0f172a';
        c.lineWidth = 2.4;
        if (isCannon) {
            // Poignée arrière & poignée-pompe avant jaunes
            c.fillStyle = '#facc15';
            c.beginPath();
            c.moveTo(-25, 10);
            c.lineTo(-13, 10);
            c.lineTo(-16, 26);
            c.lineTo(-27, 26);
            c.closePath();
            c.fill();
            c.stroke();

            c.beginPath();
            c.roundRect(1, 11, 15, 12, 4.5);
            c.fill();
            c.stroke();

            // Bouchon jaune vissable sur le dessus
            c.fillStyle = '#facc15';
            c.beginPath();
            c.roundRect(-14, -24, 13, 6.5, 2.5);
            c.fill();
            c.stroke();

            // Coque jouet rouge cerise arrondie
            const cannonBody = c.createLinearGradient(0, -18, 0, 14);
            cannonBody.addColorStop(0, '#f87171');
            cannonBody.addColorStop(0.5, '#ef4444');
            cannonBody.addColorStop(1, '#b91c1c');
            c.fillStyle = cannonBody;
            c.beginPath();
            c.roundRect(-34, -18, 56, 30, 11);
            c.fill();
            c.stroke();

            // Grand réservoir central transparent avec eau bleue ondulante
            c.fillStyle = 'rgba(224, 242, 254, 0.86)';
            c.beginPath();
            c.roundRect(-24, -13, 36, 20, 8);
            c.fill();

            c.save();
            c.beginPath();
            c.roundRect(-22, -11, 32, 16, 6.5);
            c.clip();
            c.fillStyle = '#0ea5e9';
            c.beginPath();
            c.moveTo(-24, 8);
            for (let wx = -24; wx <= 14; wx += 4) {
                const wy = -3 + Math.sin(phase * 5.4 + wx * 0.24) * 2.2;
                c.lineTo(wx, wy);
            }
            c.lineTo(14, 8);
            c.closePath();
            c.fill();

            c.strokeStyle = 'rgba(255, 255, 255, 0.92)';
            c.lineWidth = 1.6;
            c.beginPath();
            for (let wx = -24; wx <= 14; wx += 4) {
                const wy = -3 + Math.sin(phase * 5.4 + wx * 0.24) * 2.2;
                if (wx === -24) c.moveTo(wx, wy);
                else c.lineTo(wx, wy);
            }
            c.stroke();

            c.fillStyle = 'rgba(255, 255, 255, 0.9)';
            c.beginPath();
            c.arc(-13, 1.5 + Math.sin(phase * 4.5) * 1.5, 2.2, 0, Math.PI * 2);
            c.arc(2, 1 + Math.cos(phase * 5) * 1.5, 2.6, 0, Math.PI * 2);
            c.fill();

            c.fillStyle = 'rgba(255, 255, 255, 0.72)';
            c.beginPath();
            c.roundRect(-19, -9.5, 18, 3.2, 1.6);
            c.fill();
            c.restore();

            c.strokeStyle = '#facc15';
            c.lineWidth = 2.4;
            c.beginPath();
            c.roundRect(-24, -13, 36, 20, 8);
            c.stroke();

            // Entonnoir géant orange sécurité & jaune du Méga-Canon jouet
            c.strokeStyle = '#0f172a';
            c.lineWidth = 2.4;
            c.fillStyle = '#f97316';
            c.beginPath();
            c.moveTo(20, -12);
            c.lineTo(39, -20);
            c.lineTo(42, -16);
            c.lineTo(42, 10);
            c.lineTo(39, 14);
            c.lineTo(20, 6);
            c.closePath();
            c.fill();
            c.stroke();

            c.fillStyle = '#fde047';
            c.beginPath();
            c.moveTo(22, -8);
            c.lineTo(36, -13);
            c.lineTo(36, -8);
            c.lineTo(22, -4);
            c.closePath();
            c.fill();

            c.fillStyle = '#38bdf8';
            c.beginPath();
            c.roundRect(37.5, -13, 5, 20, 2.2);
            c.fill();
            c.stroke();
        } else {
            // Crosse & poignée arrière jaunes + pompe avant vert lime
            c.fillStyle = '#facc15';
            c.beginPath();
            c.roundRect(-38, -8, 12, 16, 5);
            c.fill();
            c.stroke();

            c.beginPath();
            c.moveTo(-22, 8);
            c.lineTo(-11, 8);
            c.lineTo(-15, 26);
            c.lineTo(-25, 26);
            c.closePath();
            c.fill();
            c.stroke();

            c.fillStyle = '#84cc16';
            c.beginPath();
            c.roundRect(7, 8, 16, 11, 4.5);
            c.fill();
            c.stroke();

            // Bonbonne inférieure transparente remplie d'eau
            c.fillStyle = 'rgba(224, 242, 254, 0.84)';
            c.beginPath();
            c.roundRect(-9, 8, 14, 17, 5);
            c.fill();
            c.fillStyle = '#0ea5e9';
            c.beginPath();
            c.roundRect(-7, 14, 10, 9.5, 3);
            c.fill();
            c.stroke();

            // Réservoir supérieur transparent + bouchon jaune + eau animée
            c.fillStyle = '#facc15';
            c.beginPath();
            c.roundRect(-14, -26, 10, 5.5, 2);
            c.fill();
            c.stroke();

            c.fillStyle = 'rgba(224, 242, 254, 0.84)';
            c.beginPath();
            c.roundRect(-24, -22, 34, 14, 6.5);
            c.fill();

            c.save();
            c.beginPath();
            c.roundRect(-22, -20, 30, 10, 5);
            c.clip();
            c.fillStyle = '#22d3ee';
            c.beginPath();
            c.moveTo(-24, -8);
            for (let wx = -24; wx <= 10; wx += 4) {
                const wy = -14.5 + Math.sin(phase * 5.6 + wx * 0.25) * 1.8;
                c.lineTo(wx, wy);
            }
            c.lineTo(10, -8);
            c.closePath();
            c.fill();
            c.strokeStyle = 'rgba(255, 255, 255, 0.9)';
            c.lineWidth = 1.4;
            c.beginPath();
            for (let wx = -24; wx <= 10; wx += 4) {
                const wy = -14.5 + Math.sin(phase * 5.6 + wx * 0.25) * 1.8;
                if (wx === -24) c.moveTo(wx, wy);
                else c.lineTo(wx, wy);
            }
            c.stroke();
            c.restore();

            c.strokeStyle = '#0f172a';
            c.lineWidth = 2.2;
            c.beginPath();
            c.roundRect(-24, -22, 34, 14, 6.5);
            c.stroke();

            // Châssis plastique orange vif arrondi + bande blanche
            const smgBody = c.createLinearGradient(0, -10, 0, 10);
            smgBody.addColorStop(0, '#fb923c');
            smgBody.addColorStop(0.55, '#f97316');
            smgBody.addColorStop(1, '#c2410c');
            c.fillStyle = smgBody;
            c.beginPath();
            c.roundRect(-28, -10, 48, 19, 7.5);
            c.fill();
            c.stroke();

            c.fillStyle = '#f8fafc';
            c.beginPath();
            c.roundRect(-22, -6, 36, 4.5, 2.2);
            c.fill();

            // Canon jouet blanc + embout vert lime
            c.fillStyle = '#f8fafc';
            c.beginPath();
            c.roundRect(18, -7, 16, 13, 4);
            c.fill();
            c.stroke();

            c.fillStyle = '#84cc16';
            c.beginPath();
            c.roundRect(33, -8.5, 9, 16, 4);
            c.fill();
            c.stroke();
        }
        c.restore();
        return;
    }
}

function renderMorningBackdrop(c, w, h, horizonY) {
    const isOutside = gameState.player.x > 13.5;

    if (isOutside) {
        // Ciel matinal extérieur
        const skyGrad = c.createLinearGradient(0, 0, 0, horizonY);
        skyGrad.addColorStop(0, '#38bdf8');
        skyGrad.addColorStop(0.65, '#bae6fd');
        skyGrad.addColorStop(1, '#fef3c7');
        c.fillStyle = skyGrad;
        c.fillRect(0, 0, w, horizonY);

        // Gazon vert devant l'école
        const groundGrad = c.createLinearGradient(0, horizonY, 0, h);
        groundGrad.addColorStop(0, '#16a34a');
        groundGrad.addColorStop(0.55, '#15803d');
        groundGrad.addColorStop(1, '#166534');
        c.fillStyle = groundGrad;
        c.fillRect(0, horizonY, w, h - horizonY);
    } else {
        // Plafond du corridor d'école
        const ceilGrad = c.createLinearGradient(0, 0, 0, horizonY);
        ceilGrad.addColorStop(0, '#cbd5e1');
        ceilGrad.addColorStop(1, '#e2e8f0');
        c.fillStyle = ceilGrad;
        c.fillRect(0, 0, w, horizonY);

        // Plancher tuiles linoléum du corridor
        const floorGrad = c.createLinearGradient(0, horizonY, 0, h);
        floorGrad.addColorStop(0, '#94a3b8');
        floorGrad.addColorStop(1, '#64748b');
        c.fillStyle = floorGrad;
        c.fillRect(0, horizonY, w, h - horizonY);
    }
}

function renderMorningFloorDecals() {
    if (typeof drawWorldQuad !== 'function') return;
    const isOutside = gameState.player.x > 13.5;
    const mi = gameState.morningIntro;

    if (isOutside) {
        // Plancher et plafond du corridor visibles à travers les portes vitrées depuis l'extérieur
        drawWorldQuad(7.0, 5.0, 13.5, 11.0, 0.004, '#94a3b8', null, 0);
        drawWorldQuad(7.0, 5.0, 13.5, 11.0, 0.996, '#e2e8f0', null, 0);

        // RUE ASPHALTÉE horizontale devant l'école (x = 17.0..21.0)
        drawWorldQuad(17.0, 1.0, 21.0, 15.0, 0.005, '#334155', '#1e293b', 1.5);
        for (let dy = 1.4; dy <= 14.0; dy += 1.4) {
            drawWorldQuad(18.93, dy, 19.07, Math.min(14.7, dy + 0.75), 0.007, '#facc15', null, 0);
        }

        // Trottoir en béton le long de la rue (x = 16.2..17.0)
        drawWorldQuad(16.2, 1.0, 17.0, 15.0, 0.007, '#94a3b8', '#cbd5e1', 1.5);

        // Allée piétonne en béton centrée (y = 6.8..9.2)
        drawWorldQuad(13.5, 6.8, 16.3, 9.2, 0.008, '#64748b', '#94a3b8', 1.8);
        drawWorldQuad(12.8, 7.05, 13.5, 8.95, 0.010, '#334155', '#1e293b', 1.5);

        // Plancher, plafond, nervures, plafonniers et marches 3D de l'autobus
        const off = mi.busOffsetY || 0;
        drawWorldQuad(17.08, 6.18 + off, 18.34, 9.98 + off, 0.008, 'rgba(15, 23, 42, 0.48)', null, 0);
        drawWorldQuad(17.14, 6.77 + off, 18.28, 9.93 + off, 0.025, '#1e293b', '#0f172a', 1.2);
        drawWorldQuad(17.40, 7.66 + off, 18.24, 7.74 + off, 0.027, '#facc15', null, 0);
        drawWorldQuad(17.12, 6.84 + off, 17.42, 7.68 + off, 0.030, '#334155', '#facc15', 1.5);
        drawWorldQuad(17.14, 6.86 + off, 17.24, 7.66 + off, 0.032, '#facc15', null, 0);
        drawWorldQuad(17.14, 6.77 + off, 18.28, 9.93 + off, 0.896, '#eab308', '#ca8a04', 1.5);
        [7.25, 7.95, 8.65, 9.35].forEach((ry) => {
            drawWorldQuad(17.16, ry - 0.02 + off, 18.26, ry + 0.02 + off, 0.892, '#334155', null, 0);
        });
        [7.60, 8.95].forEach((ly) => {
            drawWorldQuad(17.62, ly - 0.10 + off, 17.80, ly + 0.10 + off, 0.890, '#fef9c3', '#475569', 1);
        });
    } else {
        // Vue vers l'extérieur depuis le hall d'entrée
        drawWorldQuad(13.5, 1.0, 21.0, 15.0, 0.004, '#15803d', null, 0);
        drawWorldQuad(13.5, 1.0, 21.0, 15.0, 0.996, '#bae6fd', null, 0);
        drawWorldQuad(17.0, 1.0, 21.0, 15.0, 0.005, '#334155', null, 0);
        drawWorldQuad(16.2, 1.0, 17.0, 15.0, 0.007, '#94a3b8', null, 0);
        drawWorldQuad(13.5, 6.8, 16.3, 9.2, 0.008, '#64748b', '#94a3b8', 1.8);
        drawWorldQuad(12.8, 7.05, 13.5, 8.95, 0.010, '#334155', '#1e293b', 1.5);
        // Plancher bois clair de la salle de classe ouverte
        drawWorldQuad(8.0, 11.0, 10.0, 14.0, 0.006, '#d6a56e', '#a46e38', 1.5);
        // Parquet du corridor & entrée Gymnase
        drawWorldQuad(7.0, 1.0, 10.0, 5.0, 0.006, '#c2813f', '#92400e', 1.2);
        // Sol technique des salles cachées
        drawWorldQuad(11.0, 1.0, 12.0, 4.0, 0.006, '#0f172a', '#06b6d4', 1.4);
        drawWorldQuad(3.0, 10.0, 5.0, 13.0, 0.006, '#0f172a', '#f59e0b', 1.4);
    }
}

function renderMorningForegroundHUD(w, h) {
    if (typeof drawWeaponSelectorHUD === 'function' && gameState.morningIntro && gameState.morningIntro.completed) {
        drawWeaponSelectorHUD(w, h);
    }
    const mi = gameState.morningIntro;
    if (!mi || !mi.busRideActive) return;

    const dur = mi.busRideDuration || 3.8;
    const t = Math.min(1, (mi.busRideElapsed || 0) / dur);
    ctx.save();
    ctx.fillStyle = 'rgba(15, 23, 42, 0.82)';
    ctx.beginPath();
    ctx.roundRect(w * 0.21, h * 0.03, w * 0.58, 26, 8);
    ctx.fill();
    ctx.strokeStyle = 'rgba(250, 204, 21, 0.50)';
    ctx.lineWidth = 1.2;
    ctx.stroke();
    ctx.fillStyle = '#fef08a';
    ctx.font = 'bold 11px monospace';
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.fillText(
        t > 0.72 ? '🛑 Arrêt devant l\'école — la porte s\'ouvre à droite !' : '🚌 L\'autobus arrive devant l\'école...',
        w * 0.5,
        h * 0.03 + 13
    );
    ctx.restore();
}

function renderMorningMiniMapBase(mCtx, mw, mh, tile) {
    const map = getActiveMap();
    const mi = gameState.morningIntro;
    const unlocked2 = typeof isLevelUnlocked === 'function' && isLevelUnlocked(2);
    const unlocked3 = typeof isLevelUnlocked === 'function' && isLevelUnlocked(3);

    for (let r = 0; r < map.length; r++) {
        for (let col = 0; col < map[r].length; col++) {
            const v = map[r][col];
            const inHiddenGym = r === 11 && col >= 1 && col <= 4;
            const inHiddenYard = r >= 2 && r <= 5 && col >= 10 && col <= 13;

            if (inHiddenGym && !gameState.hubSecrets.gymRoomOpen) {
                mCtx.fillStyle = '#64748b';
            } else if (inHiddenYard && !gameState.hubSecrets.courtyardRoomOpen) {
                mCtx.fillStyle = '#64748b';
            } else if (v === 0) {
                if (r >= 17) mCtx.fillStyle = '#334155';
                else if (r === 16) mCtx.fillStyle = '#94a3b8';
                else if (r > 13) mCtx.fillStyle = (col >= 7 && col <= 8) ? '#64748b' : '#15803d';
                else if (inHiddenGym || inHiddenYard) mCtx.fillStyle = '#0e7490';
                else if (r >= 7 && r <= 9 && col <= 4) mCtx.fillStyle = '#d97706';
                else mCtx.fillStyle = col >= 11 ? '#d6a56e' : '#475569';
            } else if (v === 9 || v === 18) {
                mCtx.fillStyle = v === 18 ? '#4ade80' : '#22d3ee';
            } else if (v === 19) {
                mCtx.fillStyle = '#15803d';
            } else if (v === 5) {
                mCtx.fillStyle = '#ea580c';
            } else if (v === 15) {
                mCtx.fillStyle = '#38bdf8';
            } else if (v === 8 || v === 6) {
                mCtx.fillStyle = '#2563eb';
            } else if (v === 1 || v === 3 || v === 12 || v === 16) {
                mCtx.fillStyle = '#b45309';
            } else {
                mCtx.fillStyle = '#64748b';
            }
            mCtx.fillRect(col * tile, r * tile, tile, tile);
        }
    }

    // Ligne jaune pointillée au centre de la rue (x = 19.0)
    mCtx.fillStyle = 'rgba(250, 204, 21, 0.7)';
    for (let c = 1.4; c < 14.5; c += 1.5) {
        mCtx.fillRect(c * tile, 18.92 * tile, 0.75 * tile, Math.max(1, tile * 0.16));
    }

    // Portes sur la mini-carte
    mCtx.fillStyle = '#4ade80';
    mCtx.fillRect(11.05 * tile, 9.07 * tile, Math.max(1.5, tile * 0.25), 0.86 * tile);
    mCtx.fillStyle = unlocked2 ? '#fb923c' : '#ef4444';
    mCtx.fillRect(4.85 * tile, 9.06 * tile, Math.max(1.5, tile * 0.25), 0.88 * tile);
    mCtx.fillStyle = unlocked3 ? '#38bdf8' : '#ef4444';
    mCtx.fillRect(7.07 * tile, 6.85 * tile, 1.86 * tile, Math.max(1.5, tile * 0.25));
    if (unlocked3) {
        mCtx.fillStyle = '#facc15';
        mCtx.fillRect(7.05 * tile, 2.55 * tile, 1.90 * tile, Math.max(2, tile * 0.40));
    }

    // Autobus scolaire 3D
    if (!isMorningBusPresent()) return;
    const off = (mi && mi.busOffsetY) || 0;
    const minX = 17.12;
    const maxX = 18.30;
    const hoodY = 6.20 + off;
    const cabY = 6.75 + off;
    const rearY = 9.95 + off;

    mCtx.fillStyle = '#facc15';
    mCtx.fillRect(cabY * tile, minX * tile, (rearY - cabY) * tile, (maxX - minX) * tile);
    mCtx.fillStyle = '#eab308';
    mCtx.fillRect(hoodY * tile, 17.24 * tile, (cabY - hoodY) * tile, 0.94 * tile);
    mCtx.fillStyle = '#38bdf8';
    mCtx.fillRect(cabY * tile, 17.22 * tile, Math.max(1.5, tile * 0.18), 0.98 * tile);
    mCtx.strokeStyle = '#0f172a';
    mCtx.lineWidth = 0.8;
    mCtx.strokeRect(cabY * tile, minX * tile, (rearY - cabY) * tile, (maxX - minX) * tile);
}

let lockerReminderCooldown = 0;

function getMorningNearestStation() {
    const p = gameState.player;
    const mi = gameState.morningIntro;
    const unlocked2 = typeof isLevelUnlocked === 'function' && isLevelUnlocked(2);
    const unlocked3 = typeof isLevelUnlocked === 'function' && isLevelUnlocked(3);

    const eligibleIds = [];
    if (!unlocked2) eligibleIds.push('gym_gate');
    if (!unlocked3) eligibleIds.push('courtyard_gate');
    if (!mi.lockerDone) {
        eligibleIds.push('my_locker');
    } else {
        eligibleIds.push('classroom_entry');
        if (unlocked2) eligibleIds.push('gym_entry');
        if (unlocked3 && p.x < 2.55) eligibleIds.push('courtyard_entry');
        if (unlocked2 && !gameState.hubSecrets.gymRoomOpen) eligibleIds.push('secret_wall_gym');
        if (gameState.hubSecrets.gymRoomOpen && !gameState.unlockedWeapons.includes('smg')) eligibleIds.push('pickup_smg');
        if (unlocked3 && !gameState.hubSecrets.courtyardRoomOpen) eligibleIds.push('secret_wall_courtyard');
        if (gameState.hubSecrets.courtyardRoomOpen && !gameState.unlockedWeapons.includes('cannon')) eligibleIds.push('pickup_cannon');
    }

    let best = null;
    let bestDist = 999;
    MORNING_STATIONS.forEach((st) => {
        if (!eligibleIds.includes(st.id)) return;
        const dist = Math.hypot(st.x - p.x, st.y - p.y);
        if (dist <= st.interactDist && dist < bestDist) {
            bestDist = dist;
            best = st;
        }
    });
    return best;
}

function getMorningStationPromptLabel(station) {
    if (!station) return '';
    if (station.id === 'my_locker') return '[E] 🔐 Ouvrir mon casier et déposer mes choses';
    if (station.id === 'classroom_entry') return '[E] 🏫 Entrer dans la Salle de Classe (Niveau 1)';
    if (station.id === 'gym_gate') return "[E] 🔒 Porte barrée · Termine le Niveau 1 (Classe)";
    if (station.id === 'gym_entry') return '[E] 🏀 Entrer dans le Gymnase (Niveau 2)';
    if (station.id === 'courtyard_gate') return "[E] 🔒 Porte barrée · Termine les Niveaux 1 et 2";
    if (station.id === 'courtyard_entry') return '[E] 🌳 Sortir dans la Cour de Récré (Niveau 3)';
    if (station.id === 'secret_wall_gym') return '[E] 🔍 Examiner le casier fissuré...';
    if (station.id === 'secret_wall_courtyard') return '[E] 🔍 Ouvrir le panneau d\'entretien...';
    if (station.id === 'pickup_smg') return '[E] ⚡🔫 Prendre la Mitraillette à eau';
    if (station.id === 'pickup_cannon') return '[E] 🌊💥 Prendre le Méga-Canon à eau';
    return '';
}

function openPlayerLocker() {
    const mi = gameState.morningIntro;
    if (mi.lockerDone) return;
    mi.lockerDone = true;
    MORNING_MAP[6][6] = 18;
    sfx.playCardPickup();
    showArenaToast('🎒 Choses déposées dans ton casier ! Entre dans la classe ouverte à droite →');
    updateHUD();
}

function handleMorningInteract() {
    const mi = gameState.morningIntro;
    if (mi.busRideActive || !mi.checkinDone) return;
    const st = getMorningNearestStation();
    if (!st) return;
    if (st.id === 'my_locker') {
        openPlayerLocker();
    } else if (st.id === 'classroom_entry') {
        completeMorningPrologue();
    } else if (st.id === 'gym_gate') {
        sfx.playDenied();
        showArenaToast("🔒 Termine d'abord le Niveau 1 (Salle de classe) !");
    } else if (st.id === 'gym_entry') {
        sfx.playRoundClear();
        switchLevel(2);
    } else if (st.id === 'courtyard_gate') {
        sfx.playDenied();
        showArenaToast("🔒 Termine d'abord les Niveaux 1 et 2 !");
    } else if (st.id === 'courtyard_entry') {
        sfx.playRoundClear();
        switchLevel(3);
    } else if (st.id === 'secret_wall_gym') {
        gameState.hubSecrets.gymRoomOpen = true;
        MORNING_MAP[10][2] = 0;
        sfx.playSecretDiscovered();
        showArenaToast('🔓 Salle cachée découverte !');
        updateHUD();
    } else if (st.id === 'secret_wall_courtyard') {
        gameState.hubSecrets.courtyardRoomOpen = true;
        MORNING_MAP[3][9] = 0;
        sfx.playSecretDiscovered();
        showArenaToast('🔓 Salle cachée découverte !');
        updateHUD();
    } else if (st.id === 'pickup_smg') {
        if (typeof unlockWeapon === 'function') unlockWeapon('smg', true);
        sfx.playVictoryFanfare();
        showArenaToast('⚡🔫 Mitraillette obtenue ! Plus rapide mais chauffe vite 🔥🔥 [Molette / C]');
        updateHUD();
    } else if (st.id === 'pickup_cannon') {
        if (typeof unlockWeapon === 'function') unlockWeapon('cannon', true);
        sfx.playVictoryFanfare();
        showArenaToast('🌊💥 Méga-Canon obtenu ! Puissance max, colère 🔥🔥🔥 [Molette / C]');
        updateHUD();
    }
}

function completeMorningPrologue() {
    if (gameState.activeLevelId !== 0) return;
    const isFirstTime = !gameState.morningIntro.completed;
    gameState.morningIntro.completed = true;
    sfx.playRoundClear();
    showArenaToast('🚪 Tu entres dans ta classe...');
    switchLevel(1, { fromMorningPrologue: isFirstTime });
}

function updateMorningDoorAnimation(dt) {
    const mi = gameState.morningIntro;
    const p = gameState.player;
    const doorX = 13.5;
    const doorY = 8.0;
    const unlocked2 = typeof isLevelUnlocked === 'function' && isLevelUnlocked(2);
    const unlocked3 = typeof isLevelUnlocked === 'function' && isLevelUnlocked(3);

    // 1. Double porte battante d'entrée ÉCOLE
    const allDoneDoor = typeof isAllLevelsCompleted === 'function' && isAllLevelsCompleted();
    const schoolDoorLocked = Boolean(mi.completed && !allDoneDoor);
    const playerNearSchoolDoor = !schoolDoorLocked && Boolean(mi.exitedBus && Math.hypot(p.x - doorX, p.y - doorY) < 2.3);
    let studentNearSchoolDoor = false;
    if (!schoolDoorLocked && !playerNearSchoolDoor) {
        for (let i = 0; i < MORNING_PROPS.length; i++) {
            const prop = MORNING_PROPS[i];
            if (prop.propId === 'walking_student' && Math.hypot(prop.x - doorX, prop.y - doorY) < 1.25) {
                studentNearSchoolDoor = true;
                break;
            }
        }
    }

    const someoneNearDoor = playerNearSchoolDoor || studentNearSchoolDoor;
    const targetOpen = someoneNearDoor ? 1.0 : 0.0;
    const current = mi.doorOpen || 0;
    if (playerNearSchoolDoor && current < 0.15 && !mi.schoolDoorSoundPlayed) {
        mi.schoolDoorSoundPlayed = true;
        sfx.playSensoryPop();
    } else if (!someoneNearDoor && current < 0.15) {
        mi.schoolDoorSoundPlayed = false;
    }
    mi.doorOpen = current + (targetOpen - current) * Math.min(1, dt * (targetOpen > current ? 5.2 : 3.0));

    // 2. Porte battante CLASSE 104
    const playerNearClassDoor = Boolean(mi.lockerDone && Math.hypot(p.x - 9.5, p.y - 11.1) < 2.4);
    const targetClassOpen = playerNearClassDoor ? 1.0 : 0.0;
    const currentClass = mi.classDoorOpen || 0;
    if (playerNearClassDoor && currentClass < 0.15 && !mi.classDoorSoundPlayed) {
        mi.classDoorSoundPlayed = true;
        sfx.playSensoryPop();
    } else if (!playerNearClassDoor && currentClass < 0.15) {
        mi.classDoorSoundPlayed = false;
    }
    mi.classDoorOpen = currentClass + (targetClassOpen - currentClass) * Math.min(1, dt * (targetClassOpen > currentClass ? 4.8 : 3.0));

    // 3. Barrière corridor GYMNASE (reste barrée tant que casier fermé ou Niveau 1 non terminé)
    if (!mi.lockerDone || !unlocked2) {
        mi.gymGateOpen = 0;
        mi.gymDoorOpen = 0;
        mi.gymGateSoundPlayed = false;
    } else {
        const nearGymGate = Math.hypot(p.x - 9.5, p.y - 4.9) < 2.2;
        const tGymGate = nearGymGate ? 1.0 : 0.0;
        const curGymGate = mi.gymGateOpen || 0;
        if (nearGymGate && curGymGate < 0.15 && !mi.gymGateSoundPlayed) {
            mi.gymGateSoundPlayed = true;
            sfx.playSensoryPop();
        } else if (!nearGymGate && curGymGate < 0.15) {
            mi.gymGateSoundPlayed = false;
        }
        mi.gymGateOpen = curGymGate + (tGymGate - curGymGate) * Math.min(1, dt * (tGymGate > curGymGate ? 4.8 : 3.0));

        // 4. Double porte entrée GYMNASE
        const nearGymDoor = Math.hypot(p.x - 7.1, p.y - 2.0) < 2.2;
        mi.gymDoorOpen = (mi.gymDoorOpen || 0) + ((nearGymDoor ? 1.0 : 0.0) - (mi.gymDoorOpen || 0)) * Math.min(1, dt * 4.5);
    }

    // 5. Barrière corridor COUR DE RÉCRÉ (reste barrée tant que casier fermé ou Niveaux 1 & 2 non terminés)
    if (!mi.lockerDone || !unlocked3) {
        mi.courtyardGateOpen = 0;
        mi.courtyardDoorOpen = 0;
        mi.courtyardGateSoundPlayed = false;
    } else {
        const nearYardGate = Math.hypot(p.x - 6.9, p.y - 8.0) < 2.3;
        const tYardGate = nearYardGate ? 1.0 : 0.0;
        const curYardGate = mi.courtyardGateOpen || 0;
        if (nearYardGate && curYardGate < 0.15 && !mi.courtyardGateSoundPlayed) {
            mi.courtyardGateSoundPlayed = true;
            sfx.playSensoryPop();
        } else if (!nearYardGate && curYardGate < 0.15) {
            mi.courtyardGateSoundPlayed = false;
        }
        mi.courtyardGateOpen = curYardGate + (tYardGate - curYardGate) * Math.min(1, dt * (tYardGate > curYardGate ? 4.8 : 3.0));

        // 6. Double porte sortie COUR DE RÉCRÉ
        const nearYardDoor = Math.hypot(p.x - 1.1, p.y - 8.0) < 2.2;
        mi.courtyardDoorOpen = (mi.courtyardDoorOpen || 0) + ((nearYardDoor ? 1.0 : 0.0) - (mi.courtyardDoorOpen || 0)) * Math.min(1, dt * 4.5);
    }
}

function updateWalkingStudents(dt, speedMult = 1.0) {
    const mi = gameState.morningIntro || {};
    const off = mi.busOffsetY || 0;
    const doorReady = (mi.busDoorOpen || 0) >= 0.55;
    const allDone = typeof isAllLevelsCompleted === 'function' && isAllLevelsCompleted();

    MORNING_PROPS.forEach((prop) => {
        if (prop.propId !== 'walking_student') return;

        if (mi.completed && !allDone) {
            prop.onDesk = false;
            prop.scale = 0.58;
            return;
        }

        if (prop.isBusRider || allDone) {
            if (prop.busState === 'seated') {
                const sx = prop.seatX || 17.30;
                const sy = prop.seatY || 8.30;
                prop.x = sx;
                prop.y = sy + off;
                prop.onDesk = true;
                prop.deskHeight = 0.20;
                prop.scale = 0.50;
                if (!allDone && doorReady) {
                    prop.exitTimer = (prop.exitTimer || 0) + dt;
                    if (prop.exitTimer >= (prop.exitDelay || 0)) {
                        prop.busState = 'to_aisle';
                        prop.onDesk = false;
                        prop.scale = 0.58;
                    }
                }
                return;
            }
            if (allDone && (prop.busState === 'to_bus' || prop.busState === 'to_school' || !prop.busState)) {
                prop.onDesk = false;
                prop.scale = 0.58;
                const step = prop.walkSpeed * 1.15 * dt * speedMult;
                prop.x += step;
                prop.y += (7.26 + off - prop.y) * Math.min(1, dt * 2.5);
                if (prop.x >= 16.55) {
                    prop.x = 16.55;
                    prop.busState = 'in_door';
                }
                return;
            }
            if (prop.busState === 'in_door') {
                const step = prop.walkSpeed * 1.12 * dt;
                prop.y += (7.26 + off - prop.y) * Math.min(1, dt * 6);
                prop.x += step;
                if (prop.x >= 17.71) {
                    prop.x = 17.71;
                    prop.busState = 'up_aisle';
                }
                return;
            }
            if (prop.busState === 'up_aisle') {
                const targetY = (prop.seatY || 8.30) + off;
                const step = prop.walkSpeed * 1.18 * dt;
                prop.x = 17.71;
                if (targetY - prop.y <= step) {
                    prop.y = targetY;
                    prop.busState = 'to_seat';
                } else {
                    prop.y += step;
                }
                return;
            }
            if (prop.busState === 'to_seat') {
                const sx = prop.seatX || 17.30;
                const sy = prop.seatY || 8.30;
                const step = prop.walkSpeed * 1.15 * dt;
                prop.y = sy + off;
                if (Math.abs(prop.x - sx) <= step) {
                    prop.x = sx;
                    prop.busState = 'seated';
                    prop.onDesk = true;
                    prop.deskHeight = 0.20;
                    prop.scale = 0.50;
                } else {
                    prop.x += Math.sign(sx - prop.x) * step;
                }
                return;
            }
            if (prop.busState === 'to_aisle') {
                const aisleX = 17.71;
                const step = prop.walkSpeed * 1.15 * dt;
                prop.y = prop.seatY + off;
                if (Math.abs(prop.x - aisleX) <= step) {
                    prop.x = aisleX;
                    prop.busState = 'down_aisle';
                } else {
                    prop.x += Math.sign(aisleX - prop.x) * step;
                }
                return;
            }
            if (prop.busState === 'down_aisle') {
                const targetY = 7.26 + off;
                const step = prop.walkSpeed * 1.18 * dt;
                prop.x = 17.71;
                if (prop.y - targetY <= step) {
                    prop.y = targetY;
                    prop.busState = 'out_door';
                } else {
                    prop.y -= step;
                }
                return;
            }
            if (prop.busState === 'out_door') {
                const step = prop.walkSpeed * 1.12 * dt;
                prop.y += (7.26 + off - prop.y) * Math.min(1, dt * 6);
                prop.x -= step;
                if (prop.x <= 16.55) {
                    prop.x = 16.55;
                    prop.busState = 'to_school';
                }
                return;
            }
        }

        prop.x -= prop.walkSpeed * dt * speedMult;
        if (prop.x > 12.4 && prop.x < 15.8) {
            prop.y += (8.0 - prop.y) * Math.min(1, dt * 2.4);
        } else if (prop.x <= 12.4) {
            prop.y += (prop.corridorY - prop.y) * Math.min(1, dt * 1.2);
        } else {
            prop.y += (8.0 - prop.y) * Math.min(1, dt * 0.9);
        }
        if (prop.x < 7.8) {
            prop.x = 16.45 + Math.random() * 0.25;
            prop.y = 7.15 + Math.random() * 0.75;
        }
    });
}

function updateMorningPrologue(dt) {
    const mi = gameState.morningIntro;
    const driverProp = MORNING_PROPS.find(pr => pr.propId === 'bus_driver');

    if (mi.busDepartureActive) {
        const dur = mi.busDepartureDuration || 2.2;
        mi.busDepartureElapsed = Math.min(dur, (mi.busDepartureElapsed || 0) + dt);
        const t = mi.busDepartureElapsed / dur;
        const doorT = Math.min(1, t / 0.22);
        const driveT = Math.max(0, (t - 0.22) / 0.78);
        const eased = driveT * driveT;

        mi.busDoorOpen = Math.max(0, 1 - doorT);
        mi.busOffsetY = -6.0 * eased;
        mi.busRideBob = driveT > 0 ? Math.sin(performance.now() * 0.028) * 0.008 : 0;

        gameState.player.x = 17.71;
        gameState.player.y = 8.75 + mi.busOffsetY;
        if (driverProp) driverProp.y = 7.45 + mi.busOffsetY;

        const ang = -Math.PI * 0.5;
        setPlayerFacing(Math.cos(ang), Math.sin(ang));

        updateWalkingStudents(dt, 0.85);
        updateMorningDoorAnimation(dt);

        if (mi.busDepartureElapsed >= dur) {
            mi.busDepartureActive = false;
            mi.busRideBob = 0;
            mi.gameEndingShown = true;
            if (typeof showGameEndingModal === 'function') {
                showGameEndingModal();
            }
        }
        return;
    }

    if (mi.busRideActive) {
        const dur = mi.busRideDuration || 3.8;
        mi.busRideElapsed = Math.min(dur, (mi.busRideElapsed || 0) + dt);
        const t = mi.busRideElapsed / dur;
        const driveT = Math.min(1, t / 0.72);
        const eased = 1 - Math.pow(1 - driveT, 3);

        mi.busOffsetY = 5.0 * (1 - eased);
        mi.busDoorOpen = t > 0.72 ? Math.min(1, (t - 0.72) / 0.12) : 0;
        mi.busRideBob = driveT < 1 ? Math.sin(performance.now() * 0.028) * Math.max(0, 1 - driveT * 1.1) * 0.008 : 0;

        gameState.player.x = 17.71;
        gameState.player.y = 8.75 + mi.busOffsetY;
        if (driverProp) driverProp.y = 7.45 + mi.busOffsetY;

        const glanceT = Math.max(0, Math.min(1, (t - 0.68) / 0.22));
        const glanceEase = glanceT * glanceT * (3 - 2 * glanceT);
        const ang = -Math.PI * 0.5 - glanceEase * 0.24;
        setPlayerFacing(Math.cos(ang), Math.sin(ang));

        updateWalkingStudents(dt, 0.85);
        updateMorningDoorAnimation(dt);

        if (mi.busRideElapsed >= dur) {
            mi.busRideActive = false;
            mi.busStopped = true;
            mi.busOffsetY = 0;
            mi.busDoorOpen = 1;
            mi.busRideBob = 0;
            if (driverProp) driverProp.y = 7.45;
            sfx.playSensoryPop();
            showArenaToast('🚶 Avance dans l\'allée et sors par la porte à droite !');
            updateHUD();
        }
        return;
    }

    if (driverProp) driverProp.y = 7.45 + (mi.busOffsetY || 0);

    if (mi.checkinDone && (mi.standUpProgress || 0) < 1) {
        mi.standUpProgress = Math.min(1, (mi.standUpProgress || 0) + dt * 2.8);
    }

    if (!mi.exitedBus && mi.checkinDone && gameState.player.x < 17.0) {
        mi.exitedBus = true;
        sfx.playSensoryPop();
        showArenaToast('🏫 Tu es sorti de l\'autobus ! Entre dans l\'école jusqu\'à ton casier.');
        updateHUD();
    }

    updateWalkingStudents(dt, 1.0);
    updateMorningDoorAnimation(dt);

    const rawWalkProg = Math.max(0, Math.min(1, (17.7 - gameState.player.x) / (17.7 - 8.2)));
    gameState.morningIntro.progress = mi.lockerDone
        ? 0.80 + 0.20 * Math.max(0, Math.min(1, (gameState.player.y - 8.0) / 4.0))
        : rawWalkProg * 0.80;

    if (typeof updateMorningOverwhelmOverlay === 'function') {
        updateMorningOverwhelmOverlay();
    }

    if (lockerReminderCooldown > 0) {
        lockerReminderCooldown = Math.max(0, lockerReminderCooldown - dt);
    }

    const p = gameState.player;
    if (mi.completed && typeof isAllLevelsCompleted === 'function' && isAllLevelsCompleted() && !mi.gameEndingShown) {
        if (p.x > 17.25 && p.x < 18.25 && p.y > 7.25 && p.y < 9.75) {
            mi.busDepartureActive = true;
            mi.busDepartureElapsed = 0;
            if (typeof sfx !== 'undefined' && sfx.playSensoryPop) sfx.playSensoryPop();
            showArenaToast('🚌 Tout le monde à bord ! En route vers la maison...');
            updateHUD();
            return;
        }
    }
    // Auto-ramassage des armes cachées en marchant dessus
    if (gameState.hubSecrets.gymRoomOpen && !gameState.unlockedWeapons.includes('smg')) {
        if (Math.hypot(p.x - 11.5, p.y - 3.0) < 0.95) {
            if (typeof unlockWeapon === 'function') unlockWeapon('smg', true);
            sfx.playVictoryFanfare();
            showArenaToast('⚡🔫 Mitraillette obtenue ! Plus rapide mais chauffe vite 🔥🔥 [Molette / C]');
            updateHUD();
        }
    }
    if (gameState.hubSecrets.courtyardRoomOpen && !gameState.unlockedWeapons.includes('cannon')) {
        if (Math.hypot(p.x - 3.8, p.y - 11.5) < 0.95) {
            if (typeof unlockWeapon === 'function') unlockWeapon('cannon', true);
            sfx.playVictoryFanfare();
            showArenaToast('🌊💥 Méga-Canon obtenu ! Puissance max, colère 🔥🔥🔥 [Molette / C]');
            updateHUD();
        }
    }

    // Feedback si le joueur bute contre une porte barrée
    const unlocked2 = typeof isLevelUnlocked === 'function' && isLevelUnlocked(2);
    const unlocked3 = typeof isLevelUnlocked === 'function' && isLevelUnlocked(3);
    if (!unlocked2 && p.x >= 8.8 && p.x <= 10.2 && p.y <= 5.45 && p.y >= 4.7) {
        if (lockerReminderCooldown <= 0) {
            lockerReminderCooldown = 2.2;
            sfx.playDenied();
            showArenaToast("🔒 Porte barrée ! Termine d'abord le Niveau 1 (Salle de classe) !");
        }
    } else if (!unlocked3 && p.x <= 7.45 && p.x >= 6.7 && p.y >= 6.8 && p.y <= 9.2) {
        if (lockerReminderCooldown <= 0) {
            lockerReminderCooldown = 2.2;
            sfx.playDenied();
            showArenaToast("🔒 Porte barrée ! Termine d'abord les Niveaux 1 et 2 !");
        }
    }

    // Tutoriel de saut devant l'obstacle du corridor Cour de Récré (Niveau 3)
    if (unlocked3 && p.y >= 7.0 && p.y <= 9.0) {
        if (!mi.courtyardJumpDone && p.x >= 2.90 && p.x <= 3.65 && (p.jumpZ || 0) < 0.05) {
            if (lockerReminderCooldown <= 0) {
                lockerReminderCooldown = 2.6;
                showArenaToast('⬆️ Appuie sur [Espace] pour sauter par-dessus l\'obstacle !');
            }
        } else if (!mi.courtyardJumpDone && p.x < 2.55 && p.x > 1.25) {
            mi.courtyardJumpDone = true;
            sfx.playCardPickup();
            showArenaToast('⬆️ Super saut ! Tu en auras besoin contre les vagues du Boss !');
        }
    }

    // Traversée des portes vers les niveaux
    if (!mi.lockerDone && p.x >= 8.7 && p.x <= 10.3 && p.y >= 10.55) {
        if (lockerReminderCooldown <= 0) {
            lockerReminderCooldown = 2.2;
            sfx.playDenied();
            showArenaToast('🔐 Ouvre d\'abord ton casier [E] pour déposer tes choses !');
        }
    } else if (mi.lockerDone && p.x >= 9.0 && p.x <= 10.0 && p.y >= 11.70) {
        completeMorningPrologue();
    } else if (unlocked2 && p.x < 7.22 && p.y >= 1.0 && p.y <= 3.0) {
        sfx.playRoundClear();
        switchLevel(2);
    } else if (unlocked3 && p.x < 1.25 && p.y >= 7.0 && p.y <= 9.0) {
        sfx.playRoundClear();
        switchLevel(3);
    }
}

function resetMorningStations() {
    const mi = gameState.morningIntro;
    MORNING_MAP[10][2] = gameState.hubSecrets.gymRoomOpen ? 0 : 6;
    MORNING_MAP[3][9] = gameState.hubSecrets.courtyardRoomOpen ? 0 : 13;

    if (mi.completed) {
        const busPresent = isMorningBusPresent();
        MORNING_MAP[6][6] = 18;
        mi.lockerDone = true;
        mi.exitedBus = true;
        mi.busOffsetY = busPresent ? 0 : -50;
        mi.busDoorOpen = busPresent ? 1 : 0;
        mi.standUpProgress = 1;
        mi.busRideBob = 0;
        mi.doorOpen = 0;
        mi.classDoorOpen = 0;
        mi.gymGateOpen = 0;
        mi.gymDoorOpen = 0;
        mi.courtyardGateOpen = 0;
        mi.courtyardDoorOpen = 0;
        mi.schoolDoorSoundPlayed = false;
        mi.classDoorSoundPlayed = false;
        mi.gymGateSoundPlayed = false;
        mi.courtyardGateSoundPlayed = false;
    } else {
        MORNING_MAP[6][6] = 9;
        mi.progress = 0;
        mi.doorOpen = 0;
        mi.classDoorOpen = 0;
        mi.gymGateOpen = 0;
        mi.gymDoorOpen = 0;
        mi.courtyardGateOpen = 0;
        mi.courtyardDoorOpen = 0;
        mi.schoolDoorSoundPlayed = false;
        mi.classDoorSoundPlayed = false;
        mi.gymGateSoundPlayed = false;
        mi.courtyardGateSoundPlayed = false;
        mi.lockerDone = false;
        const preArrival = mi.busRideActive || !mi.checkinDone;
        mi.busOffsetY = preArrival ? 5.0 : 0;
        mi.busDoorOpen = preArrival ? 0 : 1;
        mi.standUpProgress = 0;
        mi.busRideBob = 0;
    }

    const allDone = typeof isAllLevelsCompleted === 'function' && isAllLevelsCompleted();
    const lockerSpots = [
        { x: 7.35, y: 5.45 },
        { x: 7.45, y: 6.15 },
        { x: 7.35, y: 6.75 },
        { x: 7.40, y: 9.35 },
        { x: 7.50, y: 10.05 },
        { x: 7.35, y: 10.65 },
        { x: 11.45, y: 10.45 }
    ];
    let lockerIdx = 0;
    MORNING_PROPS.forEach((prop) => {
        if (prop.propId !== 'walking_student') return;
        if (mi.completed && !allDone) {
            const spot = lockerSpots[lockerIdx % lockerSpots.length];
            lockerIdx++;
            prop.busState = 'at_lockers';
            prop.onDesk = false;
            prop.scale = 0.58;
            prop.x = spot.x;
            prop.y = spot.y;
        } else if (prop.isBusRider) {
            if (mi.completed) {
                prop.busState = 'to_bus';
                prop.onDesk = false;
                prop.scale = 0.58;
                prop.x = 12.0 + Math.random() * 4.0;
                prop.y = 7.4 + Math.random() * 1.4;
            } else {
                prop.busState = 'seated';
                prop.exitTimer = 0;
                prop.x = prop.seatX;
                prop.y = prop.seatY + mi.busOffsetY;
                prop.onDesk = true;
                prop.deskHeight = 0.20;
                prop.scale = 0.50;
            }
        } else if (prop.startX !== undefined) {
            prop.busState = allDone ? 'to_bus' : undefined;
            prop.onDesk = false;
            prop.scale = 0.58;
            prop.x = prop.startX;
            prop.y = prop.startY;
        }
    });
    const driverProp = MORNING_PROPS.find(pr => pr.propId === 'bus_driver');
    if (driverProp) driverProp.y = 7.45 + mi.busOffsetY;
}
