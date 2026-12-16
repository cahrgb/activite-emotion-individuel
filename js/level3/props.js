/***********************************************************************
 * DÉCORS 3D, SOL GRAVIER/ASPHALTE & BALANÇOIRES DE LA COUR (NIVEAU 2)
 ***********************************************************************/

function drawCourtyardProp(ctx, propId, phase, ent = null) {
    ctx.save();
    ctx.lineCap = 'round';
    ctx.lineJoin = 'round';

    if (propId === 'replay_level_sign') {
        if (typeof drawReplayPlaySign === 'function') drawReplayPlaySign(ctx, phase);
        ctx.restore();
        return;
    }

    if (propId === 'pickup_cannon') {
        if (typeof drawMorningProp === 'function') drawMorningProp(ctx, propId, phase, ent);
        ctx.restore();
        return;
    }

    if (propId === 'level_exit_door') {
        if (typeof drawLevelExitBeacon === 'function') drawLevelExitBeacon(ctx, phase, '🏫');
        ctx.restore();
        return;
    }

    if (propId === 'courtyard_swings') {
        const sw = gameState.swingState;
        const isPreview = Boolean(ent && ent.isPreview);
        const isOccupied = isPreview ? false : sw.occupied;
        const kPhase = isPreview ? phase : (sw.kidsPhase || phase);

        // Ombre portée sur le gravier
        ctx.fillStyle = 'rgba(15, 23, 42, 0.28)';
        ctx.beginPath();
        ctx.ellipse(0, 44, 46, 7, 0, 0, Math.PI * 2);
        ctx.fill();

        // 3 pieds en A gris métallisé (gauche, milieu, droite) comme sur la photo
        const aFrames = [-38, 0, 38];
        aFrames.forEach((ax) => {
            ctx.strokeStyle = '#64748b';
            ctx.lineWidth = 4.6;
            ctx.beginPath();
            ctx.moveTo(ax - 9, 43);
            ctx.lineTo(ax, -32);
            ctx.lineTo(ax + 9, 43);
            ctx.stroke();

            ctx.strokeStyle = '#cbd5e1';
            ctx.lineWidth = 2.0;
            ctx.beginPath();
            ctx.moveTo(ax - 8, 43);
            ctx.lineTo(ax, -32);
            ctx.lineTo(ax + 8, 43);
            ctx.stroke();
        });

        // Barre transversale rouge et raccords rouges des A-frames
        ctx.strokeStyle = '#991b1b';
        ctx.lineWidth = 7;
        ctx.beginPath();
        ctx.moveTo(-42, -32);
        ctx.lineTo(42, -32);
        ctx.stroke();

        ctx.strokeStyle = '#ef4444';
        ctx.lineWidth = 4;
        ctx.beginPath();
        ctx.moveTo(-42, -32);
        ctx.lineTo(42, -32);
        ctx.stroke();

        aFrames.forEach((ax) => {
            ctx.fillStyle = '#dc2626';
            ctx.strokeStyle = '#7f1d1d';
            ctx.lineWidth = 1.4;
            ctx.beginPath();
            ctx.arc(ax, -32, 4.2, 0, Math.PI * 2);
            ctx.fill();
            ctx.stroke();
        });

        // 4 balançoires (2 par travée) : occupées la majorité du temps par des enfants animés
        const seats = [
            { x: -27, shirt: '#3b82f6', hair: '#451a03', hasKid: true },
            { x: -12, shirt: '#22c55e', hair: '#92400e', hasKid: true },
            { x: 12,  shirt: '#f59e0b', hair: '#1e293b', hasKid: isOccupied },
            { x: 27,  shirt: '#ec4899', hair: '#78350f', hasKid: true }
        ];

        seats.forEach((seat, idx) => {
            const swingOffset = seat.hasKid
                ? Math.sin(kPhase + idx * 1.45) * 9.5
                : Math.sin(phase * 0.8 + idx) * 1.2;
            const seatY = 18 - Math.abs(swingOffset) * 0.35;
            const seatX = seat.x + swingOffset * 0.42;

            // Halo cyan pulsant si cette place est libre !
            if (!seat.hasKid) {
                const pulse = 0.5 + 0.5 * Math.sin(phase * 3.5);
                ctx.fillStyle = `rgba(34, 211, 238, ${(0.22 + pulse * 0.25).toFixed(2)})`;
                ctx.beginPath();
                ctx.ellipse(seatX, seatY, 12, 16, 0, 0, Math.PI * 2);
                ctx.fill();
            }

            // Chaînes argentées
            ctx.strokeStyle = '#cbd5e1';
            ctx.lineWidth = 1.6;
            ctx.beginPath();
            ctx.moveTo(seat.x - 3.5, -31);
            ctx.lineTo(seatX - 3.5, seatY);
            ctx.moveTo(seat.x + 3.5, -31);
            ctx.lineTo(seatX + 3.5, seatY);
            ctx.stroke();

            // Siège noir
            ctx.fillStyle = seat.hasKid ? '#0f172a' : '#22d3ee';
            ctx.strokeStyle = '#0f172a';
            ctx.lineWidth = 1.2;
            ctx.fillRect(seatX - 5.5, seatY, 11, 3.2);
            ctx.strokeRect(seatX - 5.5, seatY, 11, 3.2);

            // Enfant animé qui se balance
            if (seat.hasKid) {
                // Jambes tendues/pliées
                ctx.strokeStyle = '#1e3a8a';
                ctx.lineWidth = 2.8;
                ctx.beginPath();
                ctx.moveTo(seatX - 2, seatY + 2);
                ctx.lineTo(seatX - 2 + swingOffset * 0.4, seatY + 12);
                ctx.moveTo(seatX + 2, seatY + 2);
                ctx.lineTo(seatX + 2 + swingOffset * 0.4, seatY + 12);
                ctx.stroke();

                // Chandail coloré
                ctx.fillStyle = seat.shirt;
                ctx.strokeStyle = '#0f172a';
                ctx.lineWidth = 1.3;
                ctx.beginPath();
                ctx.roundRect(seatX - 4.5, seatY - 12, 9, 12, 3);
                ctx.fill();
                ctx.stroke();

                // Tête + cheveux/casquette
                ctx.fillStyle = '#fdba74';
                ctx.beginPath();
                ctx.arc(seatX, seatY - 16.5, 4.3, 0, Math.PI * 2);
                ctx.fill();
                ctx.stroke();

                ctx.fillStyle = seat.hair;
                ctx.beginPath();
                ctx.arc(seatX, seatY - 18, 4.2, Math.PI, Math.PI * 2);
                ctx.fill();
            }
        });

        // Étiquette d'état au-dessus du portique
        if (!isPreview) {
            ctx.fillStyle = sw.occupied ? 'rgba(127, 29, 29, 0.88)' : 'rgba(8, 51, 68, 0.92)';
            ctx.strokeStyle = sw.occupied ? '#fca5a5' : '#22d3ee';
            ctx.lineWidth = 1.5;
            ctx.beginPath();
            ctx.roundRect(-24, -47, 48, 12, 4);
            ctx.fill();
            ctx.stroke();
            ctx.fillStyle = sw.occupied ? '#fecaca' : '#67e8f9';
            ctx.font = 'bold 7px monospace';
            ctx.textAlign = 'center';
            ctx.textBaseline = 'middle';
            ctx.fillText(sw.occupied ? 'OCCUPÉ' : '✨ LIBRE !', 0, -41);
        }
    } else if (propId === 'play_canopy') {
        // Toit bleu et barreau d'arche du module de jeux (comme à gauche sur la photo)
        ctx.fillStyle = '#1d4ed8';
        ctx.strokeStyle = '#0f172a';
        ctx.lineWidth = 2.4;
        ctx.beginPath();
        ctx.moveTo(-36, 40);
        ctx.lineTo(-24, 6);
        ctx.lineTo(24, 6);
        ctx.lineTo(36, 40);
        ctx.closePath();
        ctx.fill();
        ctx.stroke();

        // Toit jaune/bleu
        ctx.fillStyle = '#2563eb';
        ctx.beginPath();
        ctx.moveTo(-40, 12);
        ctx.lineTo(0, -26);
        ctx.lineTo(40, 12);
        ctx.closePath();
        ctx.fill();
        ctx.stroke();

        ctx.fillStyle = '#facc15';
        ctx.fillRect(-16, 16, 32, 8);
        ctx.strokeRect(-16, 16, 32, 8);
    } else if (propId === 'flagpole_mast') {
        // Grand mât métallique au-dessus de l'angle gauche de l'école
        ctx.fillStyle = 'rgba(15, 23, 42, 0.25)';
        ctx.beginPath();
        ctx.ellipse(0, 44, 8, 3, 0, 0, Math.PI * 2);
        ctx.fill();

        ctx.strokeStyle = '#e2e8f0';
        ctx.lineWidth = 3.5;
        ctx.beginPath();
        ctx.moveTo(0, 44);
        ctx.lineTo(0, -46);
        ctx.stroke();

        // Traverse d'antenne en croix comme sur la photo
        ctx.lineWidth = 2.5;
        ctx.beginPath();
        ctx.moveTo(-10, -34);
        ctx.lineTo(10, -34);
        ctx.stroke();
    } else if (propId === 'courtyard_tree') {
        ctx.fillStyle = 'rgba(15, 23, 42, 0.30)';
        ctx.beginPath();
        ctx.ellipse(0, 44, 24, 6, 0, 0, Math.PI * 2);
        ctx.fill();

        // Tronc
        ctx.fillStyle = '#5c4033';
        ctx.strokeStyle = '#1c1917';
        ctx.lineWidth = 2;
        ctx.fillRect(-6, 4, 12, 40);
        ctx.strokeRect(-6, 4, 12, 40);

        // Feuillage vert touffu
        ctx.fillStyle = '#14532d';
        ctx.beginPath();
        ctx.arc(0, -10, 26, 0, Math.PI * 2);
        ctx.fill();
        ctx.fillStyle = '#166534';
        ctx.beginPath();
        ctx.arc(-14, -4, 18, 0, Math.PI * 2);
        ctx.arc(14, -4, 18, 0, Math.PI * 2);
        ctx.fill();
        ctx.fillStyle = '#22c55e';
        ctx.beginPath();
        ctx.arc(-4, -18, 16, 0, Math.PI * 2);
        ctx.fill();
    } else if (propId === 'yard_bin') {
        ctx.fillStyle = '#475569';
        ctx.strokeStyle = '#0f172a';
        ctx.lineWidth = 2.4;
        ctx.beginPath();
        ctx.roundRect(-16, -6, 32, 48, 5);
        ctx.fill();
        ctx.stroke();
        ctx.fillStyle = '#1e293b';
        ctx.fillRect(-18, -10, 36, 8);
        ctx.strokeRect(-18, -10, 36, 8);
    }

    ctx.restore();
}

function renderCourtyardBackdrop(c, w, h, horizonY, heatTint, bossProx) {
    const p = typeof getRenderCamera === 'function' ? getRenderCamera() : gameState.player;

    // 1. Ciel bleu lumineux (vire à l'orange si colère élevée, à l'ambre/rouge si Cloche proche)
    let skyTop = heatTint > 0 ? lerpHexColor('#0284c7', '#7f1d1d', heatTint) : '#0284c7';
    let skyMid = heatTint > 0 ? lerpHexColor('#38bdf8', '#b91c1c', heatTint) : '#38bdf8';
    let skyBot = heatTint > 0 ? lerpHexColor('#bae6fd', '#fca5a5', heatTint) : '#bae6fd';
    if (bossProx > 0) {
        skyTop = lerpHexColor(skyTop, '#78350f', bossProx * 0.75);
        skyMid = lerpHexColor(skyMid, '#d97706', bossProx * 0.65);
        skyBot = lerpHexColor(skyBot, '#fef08a', bossProx * 0.45);
    }

    const skyGrad = c.createLinearGradient(0, 0, 0, Math.max(1, horizonY));
    skyGrad.addColorStop(0, skyTop);
    skyGrad.addColorStop(0.6, skyMid);
    skyGrad.addColorStop(1, skyBot);
    c.fillStyle = skyGrad;
    c.fillRect(0, 0, w, Math.max(0, Math.ceil(horizonY)));

    // Soleil & nuages panoramiques tournant avec la caméra
    const camAngle = Math.atan2(p.dirY, p.dirX); // [-PI, PI]
    const normPan = (targetAngle) => {
        let d = targetAngle - camAngle;
        while (d < -Math.PI) d += Math.PI * 2;
        while (d > Math.PI) d -= Math.PI * 2;
        return w * 0.5 - (d / (Math.PI * 0.36)) * (w * 0.5);
    };

    // Soleil au Sud-Ouest
    const sunX = normPan(2.2);
    if (sunX > -60 && sunX < w + 60) {
        const sunY = Math.max(24, horizonY * 0.34);
        c.fillStyle = 'rgba(254, 240, 138, 0.35)';
        c.beginPath();
        c.arc(sunX, sunY, 34, 0, Math.PI * 2);
        c.fill();
        c.fillStyle = '#fef08a';
        c.beginPath();
        c.arc(sunX, sunY, 17, 0, Math.PI * 2);
        c.fill();
    }

    // Nuages blancs doux (comme sur la photo)
    const clouds = [
        { ang: -2.8, yFrac: 0.28, s: 1.0 },
        { ang: -1.9, yFrac: 0.36, s: 1.2 },
        { ang: -0.9, yFrac: 0.24, s: 0.9 },
        { ang: 0.1,  yFrac: 0.38, s: 1.1 },
        { ang: 1.1,  yFrac: 0.26, s: 1.0 },
        { ang: 2.7,  yFrac: 0.42, s: 0.85 }
    ];
    c.fillStyle = 'rgba(248, 250, 252, 0.82)';
    clouds.forEach((cl) => {
        const cx = normPan(cl.ang);
        if (cx < -90 || cx > w + 90) return;
        const cy = horizonY * cl.yFrac;
        const sc = cl.s;
        c.beginPath();
        c.arc(cx, cy, 16 * sc, 0, Math.PI * 2);
        c.arc(cx - 18 * sc, cy + 5 * sc, 12 * sc, 0, Math.PI * 2);
        c.arc(cx + 18 * sc, cy + 4 * sc, 13 * sc, 0, Math.PI * 2);
        c.fill();
    });

    // 2. Sol de base : Asphalte gris foncé
    let floorTop = heatTint > 0 ? lerpHexColor('#334155', '#451a14', heatTint) : '#334155';
    let floorBot = heatTint > 0 ? lerpHexColor('#475569', '#7c2d12', heatTint) : '#475569';
    if (bossProx > 0) {
        floorTop = lerpHexColor(floorTop, '#451a03', bossProx * 0.55);
        floorBot = lerpHexColor(floorBot, '#78350f', bossProx * 0.45);
    }
    const floorGrad = c.createLinearGradient(0, horizonY, 0, h);
    floorGrad.addColorStop(0, floorTop);
    floorGrad.addColorStop(1, floorBot);
    c.fillStyle = floorGrad;
    c.fillRect(0, Math.max(0, Math.floor(horizonY)), w, h - Math.max(0, Math.floor(horizonY)));
}

function renderCourtyardFloorDecals(c, horizonY, heatTint, bossProx) {
    // Grande bordure en béton gris clair entourant l'aire de jeux (fidèle à la photo)
    drawWorldQuad(3.0, 1.8, 11.2, 12.2, 0.0, '#cbd5e1', '#64748b', 2);

    // Grand carré de gravier beige/gris au centre
    drawWorldQuad(3.35, 2.15, 10.85, 11.85, 0.0, '#b7aea2', '#948a7e', 1.2);

    // Subtil quadrillage/texture du gravier
    for (let r = 4.5; r <= 10.0; r += 1.5) {
        drawWorldSegment(r, 2.3, r, 11.7, 0.0, 'rgba(87, 83, 78, 0.14)', 1);
    }
    for (let col = 3.5; col <= 11.0; col += 1.8) {
        drawWorldSegment(3.5, col, 10.7, col, 0.0, 'rgba(87, 83, 78, 0.14)', 1);
    }

    // Lignes blanches de jeux de cour peintes sur l'asphalte (à l'est près du bâtiment et au sud)
    drawWorldQuad(6.5, 12.6, 8.9, 14.6, 0.0, null, 'rgba(248, 250, 252, 0.55)', 1.5);
    drawWorldSegment(7.7, 12.6, 7.7, 14.6, 0.0, 'rgba(248, 250, 252, 0.55)', 1.5);
    drawWorldSegment(6.5, 13.6, 8.9, 13.6, 0.0, 'rgba(248, 250, 252, 0.55)', 1.5);

    // Marelle blanche sur l'asphalte au sud-ouest
    drawWorldQuad(12.2, 3.2, 13.8, 4.2, 0.0, null, 'rgba(248, 250, 252, 0.45)', 1.4);
    drawWorldSegment(12.7, 3.2, 12.7, 4.2, 0.0, 'rgba(248, 250, 252, 0.45)', 1.2);
    drawWorldSegment(13.2, 3.2, 13.2, 4.2, 0.0, 'rgba(248, 250, 252, 0.45)', 1.2);
}

function isCourtyardCannonPickupActive() {
    return Boolean(
        gameState.activeLevelId === 3 &&
        gameState.currentRound >= 2 &&
        !gameState.levelCleared &&
        !gameState.levelReplayIdle &&
        Array.isArray(gameState.unlockedWeapons) &&
        !gameState.unlockedWeapons.includes('cannon')
    );
}

function pickupCourtyardCannon() {
    if (!isCourtyardCannonPickupActive()) return;
    if (typeof unlockWeapon === 'function') unlockWeapon('cannon', true);
    sfx.playVictoryFanfare();
    showArenaToast('🌊💥 Méga-Canon obtenu ! Puissance max, colère 🔥🔥🔥 [Molette / C]');
    updateHUD();
}

function getCourtyardNearestStation() {
    const p = gameState.player;
    const sw = gameState.swingState;
    if (sw.onSwing) return null;
    let best = null;
    let bestDist = 999;
    COURTYARD_STATIONS.forEach((stObj) => {
        if (stObj.id === 'pickup_cannon' && !isCourtyardCannonPickupActive()) return;
        if ((stObj.id === 'level_exit_door' || stObj.id === 'level_exit_door_2') && !gameState.levelCleared) return;
        if (stObj.id === 'replay_level_sign' && !gameState.levelReplayIdle) return;
        const dist = Math.hypot(stObj.x - p.x, stObj.y - p.y);
        if (dist <= stObj.interactDist && dist < bestDist) {
            bestDist = dist;
            best = stObj;
        }
    });
    return best;
}

function getCourtyardStationPromptLabel(station) {
    if (!station) return '';
    if (station.id === 'pickup_cannon') {
        return '[E] 🌊💥 Prendre le Méga-Canon à eau';
    }
    if (station.id === 'level_exit_door' || station.id === 'level_exit_door_2') {
        return "[E] 🚪 Rentrer à l'école → 🏫 Hub";
    }
    if (station.id === 'replay_level_sign') {
        return '[E] ▶️ Recommencer le niveau ?';
    }
    const sw = gameState.swingState;
    if (sw.occupied) {
        return '👧👦 Occupé (Clic droit : moyen interne)';
    }
    return `[E] 🪁 Balançoire (${Math.ceil(sw.cycleTimer)}s)`;
}

function exitCourtyardSwing(silent = false) {
    const sw = gameState.swingState;
    if (!sw.onSwing) return;
    if (!silent && sw.swingTimer > 3.0) return;
    sw.onSwing = false;
    sw.swingTimer = 0;
    sw.occupied = true;
    sw.cycleTimer = 14.0 + Math.random() * 5.0;

    if (canWalkTo(7.2, 8.2)) {
        gameState.player.x = 7.2;
        gameState.player.y = 8.2;
    }
    if (!silent) {
        sfx.playSwingCreak();
        showArenaToast('🪁 Descente');
    }
    updateHUD();
}

function handleCourtyardInteract() {
    if (gameState.paused || gameState.knockdownTimer > 0) return;
    const sw = gameState.swingState;

    if (sw.onSwing) {
        exitCourtyardSwing(false);
        return;
    }

    const nearest = getCourtyardNearestStation();
    if (!nearest) return;

    if (nearest.id === 'pickup_cannon') {
        pickupCourtyardCannon();
        return;
    }
    if (nearest.id === 'level_exit_door' || nearest.id === 'level_exit_door_2') {
        exitClearedLevelToHub();
        return;
    }
    if (nearest.id === 'replay_level_sign') {
        if (typeof openReplayConfirmModal === 'function') openReplayConfirmModal();
        return;
    }

    if (sw.occupied) {
        sfx.playDenied();
        showArenaToast('👧👦 Occupé ! Clic droit');
        return;
    }

    sw.onSwing = true;
    sw.swingTimer = 5.0;
    sw.swingPhase = 0;
    gameState.toolsUsedCount++;
    gameState.keys.shoot = false;
    gameState.player.jumpZ = 0;
    gameState.player.jumpVz = 0;
    gameState.player.jumpBuffer = 0;
    if (canWalkTo(5.8, 8.2)) {
        gameState.player.x = 5.8;
        gameState.player.y = 8.2;
    }
    setPlayerFacing(0.96, 0.28);
    sfx.playSwingCreak();
    showArenaToast('🪁 -16%/s · [E] descendre');
    updateHUD();
}

function updateCourtyardStations(dt) {
    const sw = gameState.swingState;
    sw.kidsPhase += dt * 3.2;

    if (gameState.levelCleared && gameState.exitDoorGraceTimer <= 0) {
        const p = gameState.player;
        if (Math.hypot(p.x - 1.45, p.y - 12.5) < 0.85 || Math.hypot(p.x - 6.5, p.y - 14.35) < 0.85) {
            exitClearedLevelToHub();
            return;
        }
    }
    if (isCourtyardCannonPickupActive()) {
        const cannonSt = COURTYARD_STATIONS.find(s => s.id === 'pickup_cannon');
        if (cannonSt && Math.hypot(cannonSt.x - gameState.player.x, cannonSt.y - gameState.player.y) < 1.15) {
            pickupCourtyardCannon();
        }
    }

    if (sw.onSwing) {
        sw.swingPhase += dt * 3.0;
        sw.swingTimer -= dt;
        applyContinuousCooling(16.0 * dt);
        if (sw.swingTimer <= 0) {
            exitCourtyardSwing(false);
        }
    } else {
        sw.cycleTimer -= dt;
        if (sw.occupied && sw.cycleTimer <= 0) {
            sw.occupied = false;
            sw.cycleTimer = 5.5 + Math.random() * 1.0;
            sfx.playSwingFreeChime();
            showArenaToast('🪁 Balançoire libre ! [E]');
        } else if (!sw.occupied && sw.cycleTimer <= 0) {
            sw.occupied = true;
            sw.cycleTimer = 14.0 + Math.random() * 5.0;
            showArenaToast('👧👦 Balançoire occupée');
        }
    }
}

function resetCourtyardStations() {
    if (gameState.stationState) {
        gameState.stationState.sensoryTimer = 0;
    }
    gameState.swingState = {
        occupied: true,
        cycleTimer: 15.0,
        onSwing: false,
        swingTimer: 0,
        swingPhase: 0,
        freeNoticeTimer: 0,
        kidsPhase: 0
    };
}

function drawSwingingHUD(w, h) {
    const sw = gameState.swingState;
    const sway = Math.sin(sw.swingPhase) * 14;
    const bob = Math.cos(sw.swingPhase * 2) * 8;

    ctx.save();
    // Légère bande lumineuse bleue apaisante
    ctx.fillStyle = 'rgba(56, 189, 248, 0.14)';
    ctx.fillRect(0, 0, w, h);

    // Barre supérieure rouge du portique
    ctx.fillStyle = '#dc2626';
    ctx.strokeStyle = '#7f1d1d';
    ctx.lineWidth = 3;
    ctx.fillRect(0, 8 + bob * 0.4, w, 12);
    ctx.strokeRect(0, 8 + bob * 0.4, w, 12);

    // Deux chaînes argentées tenues à gauche et à droite
    [w * 0.24, w * 0.76].forEach((bx, idx) => {
        const handX = bx + sway * 0.6 + (idx === 0 ? 18 : -18);
        const handY = h * 0.72 + bob;
        ctx.strokeStyle = '#cbd5e1';
        ctx.lineWidth = 5;
        ctx.beginPath();
        ctx.moveTo(bx, 18 + bob * 0.4);
        ctx.lineTo(handX, handY);
        ctx.lineTo(handX + (idx === 0 ? 12 : -12), h + 10);
        ctx.stroke();

        // Maillons
        ctx.strokeStyle = '#475569';
        ctx.lineWidth = 2;
        ctx.setLineDash([6, 6]);
        ctx.beginPath();
        ctx.moveTo(bx, 18 + bob * 0.4);
        ctx.lineTo(handX, handY);
        ctx.stroke();
        ctx.setLineDash([]);

        // Main tenant la chaîne
        ctx.fillStyle = '#fdba74';
        ctx.strokeStyle = '#0f172a';
        ctx.lineWidth = 2.5;
        ctx.beginPath();
        ctx.arc(handX, handY, 13, 0, Math.PI * 2);
        ctx.fill();
        ctx.stroke();
    });

    // Compteur apaisant en bas
    ctx.fillStyle = 'rgba(15, 23, 42, 0.85)';
    ctx.strokeStyle = '#22d3ee';
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.roundRect(w * 0.5 - 105, h * 0.77, 210, 28, 8);
    ctx.fill();
    ctx.stroke();

    ctx.fillStyle = '#67e8f9';
    ctx.font = 'bold 12px monospace';
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.fillText(`🪁 ${sw.swingTimer.toFixed(1)}s (-16%/s)`, w * 0.5, h * 0.77 + 14);

    ctx.restore();
}

function renderCourtyardForegroundHUD(w, h) {
    if (gameState.swingState.onSwing) {
        drawSwingingHUD(w, h);
    } else {
        drawWaterGunHUD(w, h);
    }
}

function renderCourtyardMiniMapBase(mCtx, mw, mh, tile) {
    // Sol asphalte gris foncé
    mCtx.fillStyle = '#334155';
    mCtx.fillRect(0, 0, mw, mh);

    // Bordure béton + carré gravier au centre
    mCtx.fillStyle = '#cbd5e1';
    mCtx.fillRect(1.8 * tile, 3.0 * tile, 10.4 * tile, 8.2 * tile);
    mCtx.fillStyle = '#b7aea2';
    mCtx.fillRect(2.15 * tile, 3.35 * tile, 9.7 * tile, 7.5 * tile);

    const wallColors = {
        1: '#4e342b',
        2: '#5d4035',
        3: '#38bdf8',
        4: '#d97706',
        5: '#b8683a',
        6: '#1e293b',
        7: '#166534',
        8: '#64748b',
        9: '#14532d'
    };

    const propColors = {
        20: '#2563eb',
        21: '#f97316',
        22: '#a16207'
    };

    for (let r = 0; r < 16; r++) {
        for (let c = 0; c < 16; c++) {
            const cell = COURTYARD_MAP[r][c];
            if (cell > 0 && cell < 20) {
                mCtx.fillStyle = wallColors[cell] || '#475569';
                mCtx.fillRect(c * tile, r * tile, tile, tile);
            } else if (cell >= 20) {
                mCtx.fillStyle = propColors[cell] || '#2563eb';
                mCtx.fillRect(c * tile + 0.8, r * tile + 0.8, tile - 1.6, tile - 1.6);
                mCtx.strokeStyle = '#0f172a';
                mCtx.lineWidth = 0.6;
                mCtx.strokeRect(c * tile + 0.8, r * tile + 0.8, tile - 1.6, tile - 1.6);
            }
        }
    }

    // Marqueur unique des Balançoires
    const sw = gameState.swingState;
    const swings = COURTYARD_STATIONS[0];
    if (swings && !sw.onSwing) {
        const sx = swings.y * tile;
        const sy = swings.x * tile;
        mCtx.save();
        if (!sw.occupied) {
            const pulseR = 5.5 + Math.sin(performance.now() * 0.01) * 1.8;
            mCtx.strokeStyle = 'rgba(34, 211, 238, 0.95)';
            mCtx.lineWidth = 1.6;
            mCtx.beginPath();
            mCtx.arc(sx, sy, pulseR, 0, Math.PI * 2);
            mCtx.stroke();
        }
        mCtx.fillStyle = sw.occupied ? '#ef4444' : '#22d3ee';
        mCtx.strokeStyle = '#ffffff';
        mCtx.lineWidth = 1.0;
        mCtx.fillRect(sx - 4.5, sy - 2.5, 9, 5);
        mCtx.strokeRect(sx - 4.5, sy - 2.5, 9, 5);
        mCtx.restore();
    }

    if (isCourtyardCannonPickupActive()) {
        const cannonSt = COURTYARD_STATIONS.find(s => s.id === 'pickup_cannon');
        if (cannonSt) {
            const cx = cannonSt.y * tile;
            const cy = cannonSt.x * tile;
            const pulseR = 5.4 + Math.sin(performance.now() * 0.012) * 1.8;
            mCtx.save();
            mCtx.strokeStyle = 'rgba(239, 68, 68, 0.95)';
            mCtx.lineWidth = 1.6;
            mCtx.beginPath();
            mCtx.arc(cx, cy, pulseR, 0, Math.PI * 2);
            mCtx.stroke();
            mCtx.fillStyle = '#ef4444';
            mCtx.strokeStyle = '#ffffff';
            mCtx.lineWidth = 1.0;
            mCtx.beginPath();
            mCtx.arc(cx, cy, 3.5, 0, Math.PI * 2);
            mCtx.fill();
            mCtx.stroke();
            mCtx.restore();
        }
    }

    if (gameState.levelReplayIdle) {
        const sign = COURTYARD_STATIONS.find(s => s.id === 'replay_level_sign');
        if (sign) {
            const rx = sign.y * tile;
            const ry = sign.x * tile;
            const pulseR = 5.2 + Math.sin(performance.now() * 0.01) * 1.6;
            mCtx.save();
            mCtx.strokeStyle = 'rgba(34, 211, 238, 0.95)';
            mCtx.lineWidth = 1.5;
            mCtx.beginPath();
            mCtx.arc(rx, ry, pulseR, 0, Math.PI * 2);
            mCtx.stroke();
            mCtx.fillStyle = '#22d3ee';
            mCtx.beginPath();
            mCtx.moveTo(rx - 2.2, ry - 3);
            mCtx.lineTo(rx + 3.2, ry);
            mCtx.lineTo(rx - 2.2, ry + 3);
            mCtx.closePath();
            mCtx.fill();
            mCtx.restore();
        }
    }

    if (gameState.levelCleared) {
        COURTYARD_STATIONS.forEach((stObj) => {
            if (stObj.id !== 'level_exit_door' && stObj.id !== 'level_exit_door_2') return;
            const ex = stObj.y * tile;
            const ey = stObj.x * tile;
            const pulseR = 5.5 + Math.sin(performance.now() * 0.01) * 1.8;
            mCtx.save();
            mCtx.strokeStyle = 'rgba(74, 222, 128, 0.95)';
            mCtx.lineWidth = 1.6;
            mCtx.beginPath();
            mCtx.arc(ex, ey, pulseR, 0, Math.PI * 2);
            mCtx.stroke();
            mCtx.fillStyle = '#4ade80';
            mCtx.strokeStyle = '#ffffff';
            mCtx.lineWidth = 1.0;
            mCtx.beginPath();
            mCtx.arc(ex, ey, 3.4, 0, Math.PI * 2);
            mCtx.fill();
            mCtx.stroke();
            mCtx.restore();
        });
    }
}
