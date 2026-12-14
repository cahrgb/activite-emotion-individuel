/***********************************************************************
 * DÉCORS 3D, PARQUET, PANIER DE BALLONS & OUTILS DU GYMNASE (NIVEAU 2)
 ***********************************************************************/

function drawGymProp(ctx, propId, phase, ent = null) {
    if (propId === 'replay_level_sign') {
        if (typeof drawReplayPlaySign === 'function') drawReplayPlaySign(ctx, phase);
        return;
    }
    if (propId === 'level_exit_door') {
        if (typeof drawLevelExitBeacon === 'function') drawLevelExitBeacon(ctx, phase, '🌳');
        return;
    }
    if (propId === 'pickup_smg') {
        if (typeof drawMorningProp === 'function') drawMorningProp(ctx, propId, phase, ent);
        return;
    }
    if (propId === 'water_bottles' || propId === 'sensory_bin' || propId === 'weighted_lizard') {
        drawClassroomProp(ctx, propId, phase, ent);
        return;
    }

    ctx.save();
    ctx.lineCap = 'round';
    ctx.lineJoin = 'round';

    if (propId === 'basketball_rack') {
        const count = (ent && ent.isPreview) ? 3 : (gameState.gymState ? gameState.gymState.rackCount : 3);

        // Ombre portée
        ctx.fillStyle = 'rgba(15, 23, 42, 0.28)';
        ctx.beginPath();
        ctx.ellipse(0, 46, 38, 6, 0, 0, Math.PI * 2);
        ctx.fill();

        // Roulettes noires
        [-24, 24].forEach((wx) => {
            ctx.fillStyle = '#0f172a';
            ctx.beginPath();
            ctx.arc(wx, 43, 5, 0, Math.PI * 2);
            ctx.fill();
        });

        // Ballons disponibles à l'intérieur du chariot
        const ballOffsets = [-16, 0, 16];
        for (let i = 0; i < Math.min(3, count); i++) {
            const bx = ballOffsets[i];
            const by = i === 1 ? -6 : -2;
            ctx.fillStyle = '#f97316';
            ctx.strokeStyle = '#0f172a';
            ctx.lineWidth = 2.2;
            ctx.beginPath();
            ctx.arc(bx, by, 13, 0, Math.PI * 2);
            ctx.fill();
            ctx.stroke();

            // Nervures noires du ballon
            ctx.strokeStyle = '#7c2d12';
            ctx.lineWidth = 1.4;
            ctx.beginPath();
            ctx.moveTo(bx - 12, by);
            ctx.lineTo(bx + 12, by);
            ctx.moveTo(bx, by - 12);
            ctx.lineTo(bx, by + 12);
            ctx.stroke();
        }

        // Cage métallique orange/grise du panier roulant
        ctx.strokeStyle = '#1e293b';
        ctx.lineWidth = 3.2;
        ctx.strokeRect(-30, -4, 60, 42);

        ctx.strokeStyle = '#94a3b8';
        ctx.lineWidth = 2.0;
        for (let gx = -20; gx <= 20; gx += 10) {
            ctx.beginPath();
            ctx.moveTo(gx, -4);
            ctx.lineTo(gx, 38);
            ctx.stroke();
        }
        ctx.beginPath();
        ctx.moveTo(-30, 14);
        ctx.lineTo(30, 14);
        ctx.stroke();

        // Barre de dessus bleue
        ctx.fillStyle = '#2563eb';
        ctx.strokeStyle = '#0f172a';
        ctx.lineWidth = 2;
        ctx.fillRect(-33, -7, 66, 6);
        ctx.strokeRect(-33, -7, 66, 6);
    } else if (propId === 'gym_cone') {
        ctx.fillStyle = 'rgba(15, 23, 42, 0.24)';
        ctx.beginPath();
        ctx.ellipse(0, 46, 22, 4.5, 0, 0, Math.PI * 2);
        ctx.fill();

        ctx.fillStyle = '#f97316';
        ctx.strokeStyle = '#0f172a';
        ctx.lineWidth = 2.4;
        ctx.beginPath();
        ctx.moveTo(-6, -18);
        ctx.lineTo(6, -18);
        ctx.lineTo(18, 40);
        ctx.lineTo(-18, 40);
        ctx.closePath();
        ctx.fill();
        ctx.stroke();

        ctx.fillStyle = '#f8fafc';
        ctx.fillRect(-10, 6, 20, 10);
        ctx.fillStyle = '#ea580c';
        ctx.fillRect(-22, 38, 44, 8);
        ctx.strokeRect(-22, 38, 44, 8);
    }

    ctx.restore();
}

function renderGymBackdrop(c, w, h, horizonY, heatTint, bossProx) {
    let ceilTop = heatTint > 0 ? lerpHexColor('#cbd5e1', '#7f1d1d', heatTint) : '#cbd5e1';
    let ceilBot = heatTint > 0 ? lerpHexColor('#94a3b8', '#451a14', heatTint) : '#94a3b8';
    if (bossProx > 0) {
        ceilTop = lerpHexColor(ceilTop, '#7c2d12', bossProx * 0.65);
        ceilBot = lerpHexColor(ceilBot, '#9a3412', bossProx * 0.55);
    }
    const ceilGrad = c.createLinearGradient(0, 0, 0, Math.max(1, horizonY));
    ceilGrad.addColorStop(0, ceilTop);
    ceilGrad.addColorStop(1, ceilBot);
    c.fillStyle = ceilGrad;
    c.fillRect(0, 0, w, Math.max(0, Math.ceil(horizonY)));

    let floorTop = heatTint > 0 ? lerpHexColor('#b8823c', '#5c2614', heatTint) : '#b8823c';
    let floorBot = heatTint > 0 ? lerpHexColor('#d4a259', '#7c2d12', heatTint) : '#d4a259';
    if (bossProx > 0) {
        floorTop = lerpHexColor(floorTop, '#78350f', bossProx * 0.45);
        floorBot = lerpHexColor(floorBot, '#92400e', bossProx * 0.35);
    }
    const floorGrad = c.createLinearGradient(0, horizonY, 0, h);
    floorGrad.addColorStop(0, floorTop);
    floorGrad.addColorStop(1, floorBot);
    c.fillStyle = floorGrad;
    c.fillRect(0, Math.max(0, Math.floor(horizonY)), w, h - Math.max(0, Math.floor(horizonY)));
}

function renderGymFloorDecals(c, horizonY, heatTint, bossProx) {
    // Lattes du parquet en perspective
    for (let r = 2; r <= 14; r += 2) {
        drawWorldSegment(r, 1, r, 15, 0.0, 'rgba(120, 53, 15, 0.14)', 1);
    }
    for (let col = 2; col <= 14; col += 2) {
        drawWorldSegment(1, col, 15, col, 0.0, 'rgba(120, 53, 15, 0.12)', 1);
    }

    // Grand terrain de basketball tracé en blanc & bleu
    drawWorldQuad(1.6, 2.2, 14.4, 13.8, 0.0, null, 'rgba(248, 250, 252, 0.72)', 2.0);
    // Ligne médiane
    drawWorldSegment(8.0, 2.2, 8.0, 13.8, 0.0, 'rgba(248, 250, 252, 0.78)', 2.0);

    // Cercle central du gymnase
    const centerSteps = 20;
    for (let i = 0; i < centerSteps; i++) {
        const a1 = (i * Math.PI * 2) / centerSteps;
        const a2 = ((i + 1) * Math.PI * 2) / centerSteps;
        drawWorldSegment(
            8.0 + Math.cos(a1) * 1.6, 8.0 + Math.sin(a1) * 1.6,
            8.0 + Math.cos(a2) * 1.6, 8.0 + Math.sin(a2) * 1.6,
            0.0, 'rgba(37, 99, 235, 0.65)', 2.0
        );
    }

    // Raquettes avant et arrière
    drawWorldQuad(1.6, 6.2, 4.4, 9.8, 0.0, 'rgba(37, 99, 235, 0.14)', 'rgba(248, 250, 252, 0.70)', 1.8);
    drawWorldQuad(11.6, 6.2, 14.4, 9.8, 0.0, 'rgba(37, 99, 235, 0.14)', 'rgba(248, 250, 252, 0.70)', 1.8);

    // Tapis de la zone sensorielle / lézard (côté droit)
    drawWorldQuad(9.6, 13.2, 12.6, 14.8, 0.0, '#38bdf8', '#0284c7', 1.8);

    // Poutrelles & néons au plafond
    const lightRows = [[2.5, 3.8], [7.2, 8.5], [11.8, 13.1]];
    const lightCols = [[3.2, 5.4], [10.6, 12.8]];
    const neonFill = bossProx > 0.35 ? lerpHexColor('#fffbeb', '#fdba74', bossProx) : '#fffbeb';
    lightRows.forEach(([x1, x2]) => {
        lightCols.forEach(([y1, y2]) => {
            drawWorldQuad(x1, y1, x2, y2, 1.0, neonFill, '#64748b', 1.4);
        });
    });
}

function drawHeldBasketballHUD(w, h) {
    const p = gameState.player;
    const gs = gameState.gymState;
    const bobX = Math.cos(p.walkBob * 0.5) * 6;
    const bobY = Math.abs(Math.sin(p.walkBob)) * 6 + (p.jumpZ || 0) * 24;
    const cx = w * 0.5 + bobX;
    const cy = h - 74 + bobY;

    ctx.save();
    // Mains tenant le ballon de basketball
    ctx.fillStyle = '#fdba74';
    ctx.strokeStyle = '#0f172a';
    ctx.lineWidth = 2.6;
    [-1, 1].forEach((side) => {
        ctx.beginPath();
        ctx.roundRect(cx + side * 46 - 14, cy - 10, 28, 42, 10);
        ctx.fill();
        ctx.stroke();
    });

    // Ballon orange nervuré
    const ballGrad = ctx.createRadialGradient(cx - 14, cy - 16, 6, cx, cy, 46);
    ballGrad.addColorStop(0, '#fb923c');
    ballGrad.addColorStop(0.55, '#ea580c');
    ballGrad.addColorStop(1, '#9a3412');
    ctx.fillStyle = ballGrad;
    ctx.strokeStyle = '#0f172a';
    ctx.lineWidth = 3;
    ctx.beginPath();
    ctx.arc(cx, cy, 44, 0, Math.PI * 2);
    ctx.fill();
    ctx.stroke();

    // Lignes caractéristiques du ballon de basket
    ctx.strokeStyle = '#431407';
    ctx.lineWidth = 2.2;
    ctx.beginPath();
    ctx.moveTo(cx - 42, cy);
    ctx.lineTo(cx + 42, cy);
    ctx.moveTo(cx, cy - 42);
    ctx.lineTo(cx, cy + 42);
    ctx.stroke();

    ctx.beginPath();
    ctx.arc(cx - 28, cy, 28, -0.95, 0.95);
    ctx.stroke();
    ctx.beginPath();
    ctx.arc(cx + 28, cy, 28, Math.PI - 0.95, Math.PI + 0.95);
    ctx.stroke();

    // Petit badge d'indication discret
    ctx.fillStyle = 'rgba(15, 23, 42, 0.86)';
    ctx.strokeStyle = '#fb923c';
    ctx.lineWidth = 1.6;
    ctx.beginPath();
    ctx.roundRect(cx - 46, cy - 62, 92, 18, 6);
    ctx.fill();
    ctx.stroke();
    ctx.fillStyle = '#fed7aa';
    ctx.font = 'bold 10px monospace';
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.fillText('🏀 CLIC G : LANCER', cx, cy - 53);

    ctx.restore();
}

function renderGymForegroundHUD(w, h) {
    const st = gameState.stationState;
    const gs = gameState.gymState;

    if (st.sensoryTimer > 0) {
        drawSensoryObjectHUD(w, h);
    } else if (st.drinkingTimer > 0) {
        drawDrinkingBottleHUD(w, h);
    } else if (gs.holdingBall) {
        drawHeldBasketballHUD(w, h);
    } else {
        drawWaterGunHUD(w, h);
    }

    if (st.lizardEquipped || st.lizardFallAnim > 0) {
        drawEquippedLizardHUD(w, h);
    }
}

function renderGymMiniMapBase(mCtx, mw, mh, tile) {
    // Parquet clair
    mCtx.fillStyle = '#d4a259';
    mCtx.fillRect(0, 0, mw, mh);

    // Lignes blanches du terrain
    mCtx.strokeStyle = 'rgba(248, 250, 252, 0.55)';
    mCtx.lineWidth = 0.8;
    mCtx.strokeRect(2.2 * tile, 1.6 * tile, 11.6 * tile, 12.8 * tile);
    mCtx.beginPath();
    mCtx.moveTo(2.2 * tile, 8.0 * tile);
    mCtx.lineTo(13.8 * tile, 8.0 * tile);
    mCtx.stroke();
    mCtx.beginPath();
    mCtx.arc(8.0 * tile, 8.0 * tile, 1.6 * tile, 0, Math.PI * 2);
    mCtx.stroke();

    const wallColors = {
        1: '#475569',
        2: '#f97316',
        3: '#0f172a',
        4: '#92400e',
        5: '#38bdf8',
        6: '#b91c1c',
        7: '#b45309'
    };
    const propColors = {
        20: '#2563eb',
        21: '#92400e',
        22: '#9a3412'
    };

    for (let r = 0; r < 16; r++) {
        for (let c = 0; c < 16; c++) {
            const cell = GYM_MAP[r][c];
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

    // Marqueurs des stations du gym
    GYM_STATIONS.forEach((stObj) => {
        if (stObj.id === 'pickup_smg' && !isGymSmgPickupActive()) return;
        if ((stObj.id === 'level_exit_door' || stObj.id === 'level_exit_door_2') && !gameState.levelCleared) return;
        if (stObj.id === 'replay_level_sign' && !gameState.levelReplayIdle) return;
        if (stObj.id === 'weighted_lizard' && gameState.stationState.lizardEquipped) return;
        const sx = stObj.y * tile;
        const sy = stObj.x * tile;
        mCtx.save();
        if (stObj.id === 'pickup_smg') {
            const pulseR = 5.4 + Math.sin(performance.now() * 0.012) * 1.8;
            mCtx.strokeStyle = 'rgba(245, 158, 11, 0.95)';
            mCtx.lineWidth = 1.6;
            mCtx.beginPath();
            mCtx.arc(sx, sy, pulseR, 0, Math.PI * 2);
            mCtx.stroke();
            mCtx.fillStyle = '#f59e0b';
            mCtx.strokeStyle = '#ffffff';
            mCtx.lineWidth = 1.0;
            mCtx.beginPath();
            mCtx.arc(sx, sy, 3.5, 0, Math.PI * 2);
            mCtx.fill();
            mCtx.stroke();
            mCtx.restore();
            return;
        }
        if (stObj.id === 'replay_level_sign') {
            const pulseR = 5.2 + Math.sin(performance.now() * 0.01) * 1.6;
            mCtx.strokeStyle = 'rgba(34, 211, 238, 0.95)';
            mCtx.lineWidth = 1.5;
            mCtx.beginPath();
            mCtx.arc(sx, sy, pulseR, 0, Math.PI * 2);
            mCtx.stroke();
            mCtx.fillStyle = '#22d3ee';
            mCtx.beginPath();
            mCtx.moveTo(sx - 2.2, sy - 3);
            mCtx.lineTo(sx + 3.2, sy);
            mCtx.lineTo(sx - 2.2, sy + 3);
            mCtx.closePath();
            mCtx.fill();
            mCtx.restore();
            return;
        }
        if (stObj.id === 'level_exit_door' || stObj.id === 'level_exit_door_2') {
            const pulseR = 5.5 + Math.sin(performance.now() * 0.01) * 1.8;
            mCtx.strokeStyle = 'rgba(74, 222, 128, 0.95)';
            mCtx.lineWidth = 1.6;
            mCtx.beginPath();
            mCtx.arc(sx, sy, pulseR, 0, Math.PI * 2);
            mCtx.stroke();
        }
        mCtx.fillStyle = stObj.mapColor;
        mCtx.strokeStyle = stObj.id === 'water_bottles' ? '#ffffff' : '#0f172a';
        mCtx.lineWidth = 0.9;
        mCtx.beginPath();
        mCtx.arc(sx, sy, 3.2, 0, Math.PI * 2);
        mCtx.fill();
        mCtx.stroke();
        mCtx.restore();
    });

    // Ballons de basketball tombés au sol (points orange cerclés)
    (gameState.gymState.groundBalls || []).forEach((gb) => {
        const bx = gb.y * tile;
        const by = gb.x * tile;
        mCtx.save();
        mCtx.fillStyle = '#f97316';
        mCtx.strokeStyle = '#ffffff';
        mCtx.lineWidth = 1.0;
        mCtx.beginPath();
        mCtx.arc(bx, by, 2.7, 0, Math.PI * 2);
        mCtx.fill();
        mCtx.stroke();
        mCtx.restore();
    });
}

function isGymSmgPickupActive() {
    return Boolean(
        gameState.activeLevelId === 2 &&
        gameState.currentRound >= 2 &&
        !gameState.levelCleared &&
        !gameState.levelReplayIdle &&
        Array.isArray(gameState.unlockedWeapons) &&
        !gameState.unlockedWeapons.includes('smg')
    );
}

function pickupGymSmg() {
    if (!isGymSmgPickupActive()) return;
    if (typeof unlockWeapon === 'function') unlockWeapon('smg', true);
    sfx.playVictoryFanfare();
    showArenaToast('⚡🔫 Mitraillette obtenue ! Plus rapide mais chauffe vite 🔥🔥 [Molette / C]');
    updateHUD();
}

function getGymNearestStation() {
    const p = gameState.player;
    const st = gameState.stationState;
    const gs = gameState.gymState;
    let best = null;
    let bestDist = 999;

    GYM_STATIONS.forEach((stObj) => {
        if (stObj.id === 'pickup_smg' && !isGymSmgPickupActive()) {
            return;
        }
        if ((stObj.id === 'level_exit_door' || stObj.id === 'level_exit_door_2') && !gameState.levelCleared) {
            return;
        }
        if (stObj.id === 'replay_level_sign' && !gameState.levelReplayIdle) {
            return;
        }
        if (stObj.id === 'weighted_lizard' && (st.lizardEquipped || st.lizardPickupCooldown > 0)) {
            return;
        }
        const dist = Math.hypot(stObj.x - p.x, stObj.y - p.y);
        if (dist <= stObj.interactDist && dist < bestDist) {
            bestDist = dist;
            best = stObj;
        }
    });

    if (!gs.holdingBall && Array.isArray(gs.groundBalls)) {
        gs.groundBalls.forEach((gb, idx) => {
            const dist = Math.hypot(gb.x - p.x, gb.y - p.y);
            if (dist <= 1.65 && dist < bestDist) {
                bestDist = dist;
                best = { id: 'ground_basketball', ballIndex: idx, emoji: '🏀', shortName: 'Ballon' };
            }
        });
    }

    return best;
}

function getGymStationPromptLabel(station) {
    if (!station) return '';
    const st = gameState.stationState;
    const gs = gameState.gymState;

    if (station.id === 'pickup_smg') {
        return '[E] ⚡🔫 Prendre la Mitraillette à eau';
    }
    if (station.id === 'level_exit_door' || station.id === 'level_exit_door_2') {
        return '[E] 🚪 Sortir du gymnase → 🌳 Direction la Cour';
    }
    if (station.id === 'replay_level_sign') {
        return '[E] ▶️ Recommencer le niveau ?';
    }
    if (station.id === 'ground_basketball') {
        return '[E] 🏀 Ramasser';
    }
    if (station.id === 'water_bottles') {
        return st.waterCooldown > 0
            ? `⏳ 💧 (${Math.ceil(st.waterCooldown)}s)`
            : '[E] 💧 Boire';
    }
    if (station.id === 'basketball_rack') {
        if (gs.holdingBall) return '🏀 Ballon en main';
        if (gs.rackCount > 0) return `[E] 🏀 Prendre (${gs.rackCount}/${gs.maxRackCount})`;
        return '🏀 Panier vide';
    }
    if (station.id === 'sensory_bin') {
        const rem = Math.max(st.sensoryTimer, st.sensoryCooldown);
        return rem > 0 ? `⏳ 🧸 (${Math.ceil(rem)}s)` : '[E] 🧸 Sensoriel';
    }
    if (station.id === 'weighted_lizard') {
        return '[E] 🦎 Lézard';
    }
    return `[E] ${station.emoji} ${station.shortName}`;
}

function handleGymInteract() {
    if (gameState.paused || gameState.knockdownTimer > 0) return;
    const st = gameState.stationState;
    const gs = gameState.gymState;
    const nearest = getGymNearestStation();
    if (!nearest) return;

    if (nearest.id === 'pickup_smg') {
        pickupGymSmg();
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

    if (nearest.id === 'ground_basketball') {
        if (gs.holdingBall) {
            sfx.playDenied();
            showArenaToast('🏀 Déjà un ballon en main');
            return;
        }
        gs.groundBalls.splice(nearest.ballIndex, 1);
        gs.holdingBall = true;
        sfx.playBallBounce();
        showArenaToast('🏀 Ballon ramassé !');
        updateHUD();
    } else if (nearest.id === 'water_bottles') {
        if (st.waterCooldown > 0) {
            sfx.playDenied();
            showArenaToast(`⏳ Eau ${Math.ceil(st.waterCooldown)}s`);
            return;
        }
        st.waterCooldown = 8.0;
        st.drinkingTimer = 1.4;
        gameState.toolsUsedCount++;
        sfx.playDrinkWater();
        coolDownWater(18, '💧 -18%');
    } else if (nearest.id === 'basketball_rack') {
        if (gs.holdingBall) {
            sfx.playDenied();
            showArenaToast('🏀 Ballon en main (Clic G)');
            return;
        }
        if (gs.rackCount <= 0) {
            sfx.playDenied();
            showArenaToast('🏀 Ramasse un ballon au sol !');
            return;
        }
        gs.rackCount--;
        gs.holdingBall = true;
        gameState.toolsUsedCount++;
        sfx.playBallBounce();
        showArenaToast('🏀 Ballon prêt ! (Clic G)');
        updateHUD();
    } else if (nearest.id === 'sensory_bin') {
        if (st.sensoryTimer > 0 || st.sensoryCooldown > 0) {
            sfx.playDenied();
            showArenaToast(`⏳ Sensoriel ${Math.ceil(Math.max(st.sensoryTimer, st.sensoryCooldown))}s`);
            return;
        }
        st.sensoryTimer = 4.0;
        st.sensoryCooldown = 9.0;
        gameState.keys.shoot = false;
        gameState.toolsUsedCount++;
        sfx.playSensoryPop();
        showArenaToast('🧸 Sensoriel (4s)');
        updateHUD();
    } else if (nearest.id === 'weighted_lizard') {
        if (st.lizardPickupCooldown > 0) return;
        if (!st.lizardEquipped) {
            st.lizardEquipped = true;
            st.lizardTimer = LIZARD_DURATION;
            st.lizardFallAnim = 0;
            gameState.toolsUsedCount++;
            sfx.playLizardEquip();
            showArenaToast('🦎 Lézard (5s)');
            updateHUD();
        }
    }
}

function dropGymBallToGround(x, y, vx, vy, z, vz) {
    let safePos = canWalkTo(x, y, 0.18) ? { x, y } : null;
    if (!safePos) {
        safePos = typeof getSafeMapPosition === 'function'
            ? getSafeMapPosition(x, y, 0.0, 0.2)
            : { x: 8.0, y: 7.5 };
    }
    gameState.gymState.groundBalls.push({
        type: 'ground_basketball',
        x: safePos.x,
        y: safePos.y,
        vx: (vx || 0) * 0.25,
        vy: (vy || 0) * 0.25,
        z: Math.max(0.14, z || 0.24),
        vz: Math.max(1.1, Math.abs(vz || 0) * 0.45),
        angle: Math.random() * Math.PI * 2,
        scale: 0.32
    });
}

function throwPlayerBasketball() {
    const p = gameState.player;
    const gs = gameState.gymState;
    if (!gs.holdingBall) return;

    gs.holdingBall = false;
    gs.throwAnim = 1.0;
    gameState.lastShotTime = performance.now() + 150;
    gameState.keys.shoot = false;
    gameState.toolsUsedCount++;

    sfx.playBasketballThrow();
    addHeat(12, 'Lancer 🏀 +12%');

    const startX = p.x + p.dirX * 0.42;
    const startY = p.y + p.dirY * 0.42;
    const safeStart = !isFullWallAt(startX, startY, 0.14)
        ? { x: startX, y: startY }
        : { x: p.x, y: p.y };

    gs.thrownBalls.push({
        type: 'thrown_basketball',
        x: safeStart.x,
        y: safeStart.y,
        lastWalkX: p.x,
        lastWalkY: p.y,
        vx: p.dirX * 9.2,
        vy: p.dirY * 9.2,
        z: 0.45 + (p.jumpZ || 0),
        vz: 0.85,
        angle: 0,
        spin: 12.0,
        scale: 0.34,
        life: 2.2
    });
    updateHUD();
}

function updateGymStations(dt) {
    const st = gameState.stationState;
    const gs = gameState.gymState;
    if (gameState.levelCleared && gameState.exitDoorGraceTimer <= 0) {
        const p = gameState.player;
        if (Math.hypot(p.x - 14.35, p.y - 12.5) < 0.85 || Math.hypot(p.x - 14.35, p.y - 3.5) < 0.85) {
            exitClearedLevelToHub();
            return;
        }
    }
    if (isGymSmgPickupActive()) {
        const smgSt = GYM_STATIONS.find(s => s.id === 'pickup_smg');
        if (smgSt && Math.hypot(smgSt.x - gameState.player.x, smgSt.y - gameState.player.y) < 1.15) {
            pickupGymSmg();
        }
    }

    if (st.waterCooldown > 0) st.waterCooldown = Math.max(0, st.waterCooldown - dt);
    if (st.drinkingTimer > 0) st.drinkingTimer = Math.max(0, st.drinkingTimer - dt);
    if (st.sensoryCooldown > 0) st.sensoryCooldown = Math.max(0, st.sensoryCooldown - dt);
    if (st.lizardPickupCooldown > 0) st.lizardPickupCooldown = Math.max(0, st.lizardPickupCooldown - dt);
    if (st.lizardFallAnim > 0) st.lizardFallAnim = Math.max(0, st.lizardFallAnim - dt);
    if (st.lockedMoveHintCooldown > 0) st.lockedMoveHintCooldown = Math.max(0, st.lockedMoveHintCooldown - dt);
    if (gs.throwAnim > 0) gs.throwAnim = Math.max(0, gs.throwAnim - dt * 4);

    if (st.sensoryTimer > 0) {
        st.sensoryTimer = Math.max(0, st.sensoryTimer - dt);
        applyContinuousCooling(6.0 * dt);
    }

    if (st.lizardEquipped) {
        applyContinuousCooling(3.5 * dt);
        st.lizardTimer -= dt;
        if (st.lizardTimer <= 0) {
            dropWeightedLizard(true);
        }
    }

    // Ballons de basketball lancés par le joueur
    for (let i = gs.thrownBalls.length - 1; i >= 0; i--) {
        const b = gs.thrownBalls[i];
        if (canWalkTo(b.x, b.y, 0.18)) {
            b.lastWalkX = b.x;
            b.lastWalkY = b.y;
        }
        b.x += b.vx * dt;
        b.y += b.vy * dt;
        b.z += b.vz * dt;
        b.vz -= 5.8 * dt;
        b.angle += b.spin * dt;
        b.life -= dt;

        if (canWalkTo(b.x, b.y, 0.18)) {
            b.lastWalkX = b.x;
            b.lastWalkY = b.y;
        }

        // Collision avec un ennemi ou le Boss
        let hitEnt = null;
        for (let eIdx = 0; eIdx < gameState.entities.length; eIdx++) {
            const ent = gameState.entities[eIdx];
            if (ent.hp <= 0 || (ent.type !== 'bug' && ent.type !== 'boss')) continue;
            const hitR = ent.type === 'boss' ? 0.72 : 0.55;
            if (Math.hypot(b.x - ent.x, b.y - ent.y) <= hitR) {
                hitEnt = ent;
                break;
            }
        }

        if (hitEnt) {
            hitEnt.hitFlash = 0.25;
            hitEnt.alerted = true;
            hitEnt.provokedTimer = 4.5;
            hitEnt.wanderTargetX = null;
            hitEnt.wanderTargetY = null;
            sfx.playBasketballHit();

            if (hitEnt.type === 'bug') {
                hitEnt.hp -= 40;
                if (hitEnt.hp <= 0) {
                    onBugDefeated(hitEnt);
                } else {
                    showArenaToast('🏀 -40 PV !');
                }
            } else if (hitEnt.type === 'boss') {
                damageBoss(20);
                showArenaToast('🏀 Boss -20 PV !');
            }

            dropGymBallToGround(b.lastWalkX, b.lastWalkY, -b.vx * 0.25, -b.vy * 0.25, Math.max(0.24, b.z), b.vz);
            gs.thrownBalls.splice(i, 1);
            updateHUD();
            continue;
        }

        const hitWall = isFullWallAt(b.x, b.y, 0.14);
        if (hitWall || b.z <= 0.14 || b.life <= 0) {
            sfx.playBallBounce();
            const bounceVx = hitWall ? -b.vx * 0.35 : b.vx * 0.45;
            const bounceVy = hitWall ? -b.vy * 0.35 : b.vy * 0.45;
            dropGymBallToGround(b.lastWalkX, b.lastWalkY, bounceVx, bounceVy, Math.max(0.16, b.z), b.vz);
            gs.thrownBalls.splice(i, 1);
        }
    }

    // Petits rebonds des ballons restés au sol (réutilisables)
    for (let i = 0; i < gs.groundBalls.length; i++) {
        const gb = gs.groundBalls[i];
        if (Math.abs(gb.vx) > 0.02 || Math.abs(gb.vy) > 0.02) {
            const nx = gb.x + gb.vx * dt;
            const ny = gb.y + gb.vy * dt;
            if (canWalkTo(nx, gb.y, 0.18)) gb.x = nx;
            else gb.vx = -gb.vx * 0.5;
            if (canWalkTo(gb.x, ny, 0.18)) gb.y = ny;
            else gb.vy = -gb.vy * 0.5;

            const damp = Math.exp(-5.5 * dt);
            gb.vx *= damp;
            gb.vy *= damp;
            gb.angle += Math.hypot(gb.vx, gb.vy) * dt * 2.5;
            if (Math.hypot(gb.vx, gb.vy) < 0.05) {
                gb.vx = 0;
                gb.vy = 0;
            }
        }
        if (gb.z > 0.14 || gb.vz !== 0) {
            gb.z += gb.vz * dt;
            gb.vz -= 6.5 * dt;
            if (gb.z <= 0.14) {
                gb.z = 0.14;
                if (Math.abs(gb.vz) > 0.55) {
                    gb.vz = Math.abs(gb.vz) * 0.45;
                } else {
                    gb.vz = 0;
                }
            }
        }
    }
}

function resetGymBetweenRounds() {
    const st = gameState.stationState;
    st.drinkingTimer = 0;
    st.waterCooldown = 0;
    st.sensoryTimer = 0;
    st.sensoryCooldown = 0;
    gameState.gymState = {
        rackCount: 3,
        maxRackCount: 3,
        holdingBall: false,
        throwAnim: 0,
        thrownBalls: [],
        groundBalls: []
    };
}

function resetGymStations() {
    gameState.stationState = {
        waterCooldown: 0,
        drinkingTimer: 0,
        inTent: false,
        tentTimer: 0,
        tentCooldown: 0,
        onBike: false,
        bikePedalPhase: 0,
        sensoryTimer: 0,
        sensoryCooldown: 0,
        lizardEquipped: false,
        lizardTimer: 0,
        lizardFallAnim: 0,
        lizardFallTotal: LIZARD_FALL_ANIM_DURATION,
        lizardPickupCooldown: 0,
        lockedMoveHintCooldown: 0
    };
    const lizardStation = GYM_STATIONS.find(s => s.id === 'weighted_lizard');
    if (lizardStation) {
        lizardStation.x = GYM_LIZARD_HOME_POS.x;
        lizardStation.y = GYM_LIZARD_HOME_POS.y;
    }
    gameState.gymState = {
        rackCount: 3,
        maxRackCount: 3,
        holdingBall: false,
        throwAnim: 0,
        thrownBalls: [],
        groundBalls: []
    };
}
