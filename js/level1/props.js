function setPlayerFacing(dirX, dirY) {
    const p = gameState.player;
    p.dirX = dirX;
    p.dirY = dirY;
    p.planeX = 0.66 * dirY;
    p.planeY = -0.66 * dirX;
}

function findLizardDropPosition() {
    const p = gameState.player;
    const candidates = [
        [p.x + p.dirX * 0.68, p.y + p.dirY * 0.68],
        [p.x + p.dirX * 0.42, p.y + p.dirY * 0.42],
        [p.x - p.planeX * 0.55, p.y - p.planeY * 0.55],
        [p.x + p.planeX * 0.55, p.y + p.planeY * 0.55],
        [p.x - p.dirX * 0.45, p.y - p.dirY * 0.45]
    ];
    for (let i = 0; i < candidates.length; i++) {
        const [cx, cy] = candidates[i];
        if (canWalkTo(cx, cy, 0.20)) {
            return { x: cx, y: cy };
        }
    }
    return { x: p.x, y: p.y };
}

function getClassroomNearestStation() {
    const p = gameState.player;
    const st = gameState.stationState;
    let best = null;
    let bestDist = 999;
    CLASSROOM_STATIONS.forEach((stObj) => {
        if (stObj.id === 'level_exit_door' && !gameState.levelCleared) {
            return;
        }
        if (stObj.id === 'replay_level_sign' && !gameState.levelReplayIdle) {
            return;
        }
        if (stObj.id === 'water_gun_pickup' && (gameState.hasWaterGun || gameState.currentRound !== 1)) {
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
    return best;
}

function getClassroomStationPromptLabel(station) {
    const st = gameState.stationState;
    if (!station) return '';
    if (station.id === 'level_exit_door') {
        return '[E] 🚪 Sortir de la classe → 🏀 Direction le Gymnase';
    }
    if (station.id === 'replay_level_sign') {
        return '[E] ▶️ Recommencer le niveau ?';
    }
    if (station.id === 'water_gun_pickup') {
        return '[E] 🔫 Prendre le fusil à eau';
    }
    if (station.id === 'water_bottles') {
        return st.waterCooldown > 0
            ? `⏳ 💧 (${Math.ceil(st.waterCooldown)}s)`
            : '[E] 💧 Boire';
    }
    if (station.id === 'calm_tent') {
        return st.tentCooldown > 0
            ? `⏳ ⛺ (${Math.ceil(st.tentCooldown)}s)`
            : '[E] ⛺ Tente';
    }
    if (station.id === 'stationary_bike') {
        return '[E] 🚲 Vélo';
    }
    if (station.id === 'sensory_bin') {
        const rem = Math.max(st.sensoryTimer, st.sensoryCooldown);
        return rem > 0
            ? `⏳ 🧸 (${Math.ceil(rem)}s)`
            : '[E] 🧸 Sensoriel';
    }
    if (station.id === 'weighted_lizard') {
        return '[E] 🦎 Lézard';
    }
    return `[E] ${station.emoji} ${station.shortName}`;
}

function exitCalmTent(force = false) {
    const st = gameState.stationState;
    if (!st.inTent) return;
    if (!force && st.tentTimer > 4.0) return;
    st.inTent = false;
    st.tentTimer = 0;
    st.tentCooldown = 15.0;
    if (canWalkTo(8.6, 13.25)) {
        gameState.player.x = 8.6;
        gameState.player.y = 13.25;
    }
    showArenaToast('⛺ Sortie');
    updateHUD();
}

function exitStationaryBike() {
    const st = gameState.stationState;
    if (!st.onBike) return;
    st.onBike = false;
    if (canWalkTo(8.5, 2.2)) {
        gameState.player.x = 8.5;
        gameState.player.y = 2.2;
    }
    sfx.playBikeMount();
    showArenaToast('🚲 Descente');
    updateHUD();
}

window.dropWeightedLizard = function(autoFell = false) {
    const st = gameState.stationState;
    if (!st.lizardEquipped) return;
    const dropPos = findLizardDropPosition();
    const lizardStation = getActiveStations().find(s => s.id === 'weighted_lizard');
    if (lizardStation) {
        lizardStation.x = dropPos.x;
        lizardStation.y = dropPos.y;
    }
    st.lizardEquipped = false;
    st.lizardTimer = 0;
    st.lizardPickupCooldown = 0.45;
    if (autoFell) {
        st.lizardFallTotal = LIZARD_FALL_ANIM_DURATION;
        st.lizardFallAnim = LIZARD_FALL_ANIM_DURATION;
        sfx.playLizardFall();
        showArenaToast('🦎 Lézard tombé');
    } else {
        st.lizardFallTotal = 0.35;
        st.lizardFallAnim = 0.35;
        sfx.playLizardEquip();
        showArenaToast('🦎 Lézard posé');
    }
    updateHUD();
};

function pickupWaterGun() {
    if (gameState.hasWaterGun) return;
    gameState.hasWaterGun = true;
    sfx.playRoundClear();
    showArenaToast('💧 Fusil à eau récupéré ! Arrose les bugs !');
    if (typeof updateMorningOverwhelmOverlay === 'function') {
        updateMorningOverwhelmOverlay();
    }
    updateHUD();
}

function handleClassroomInteract() {
    if (gameState.paused) return;
    const st = gameState.stationState;

    if (st.inTent) {
        exitCalmTent();
        return;
    }
    if (st.onBike) {
        exitStationaryBike();
        return;
    }

    const nearest = getNearestStation();
    if (!nearest) return;

    if (nearest.id === 'level_exit_door') {
        exitClearedLevelToHub();
        return;
    }
    if (nearest.id === 'replay_level_sign') {
        if (typeof openReplayConfirmModal === 'function') openReplayConfirmModal();
        return;
    }

    if (nearest.id === 'water_gun_pickup') {
        pickupWaterGun();
        return;
    }

    if (nearest.id === 'water_bottles') {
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
    } else if (nearest.id === 'calm_tent') {
        if (st.tentCooldown > 0) {
            sfx.playDenied();
            showArenaToast(`⏳ Tente ${Math.ceil(st.tentCooldown)}s`);
            return;
        }
        st.inTent = true;
        st.tentTimer = 6.0;
        st.sensoryTimer = 0;
        gameState.player.jumpZ = 0;
        gameState.player.jumpVz = 0;
        gameState.player.jumpBuffer = 0;
        if (canWalkTo(8.6, 13.8)) {
            gameState.player.x = 8.6;
            gameState.player.y = 13.8;
        }
        setPlayerFacing(0, -1);
        st.lockedMoveHintCooldown = 0.4;
        gameState.keys.shoot = false;
        gameState.toolsUsedCount++;
        gameState.entities.forEach((ent) => {
            if ((ent.type === 'bug' || ent.type === 'boss') && ent.hp > 0) {
                ent.alerted = false;
                ent.provokedTimer = 0;
                ent.wanderTargetX = null;
                ent.wanderTargetY = null;
                const distTent = Math.hypot(ent.x - TENT_SAFE_ZONE_POS.x, ent.y - TENT_SAFE_ZONE_POS.y);
                if (distTent < TENT_AVOID_RADIUS + 0.8) {
                    ent.wanderWait = 0;
                    pickEnemyWanderTarget(ent, true);
                } else {
                    ent.wanderWait = 0.3 + Math.random() * 1.0;
                }
            }
        });
        sfx.playTentCalm();
        showArenaToast('⛺ Tente calme');
        updateHUD();
    } else if (nearest.id === 'stationary_bike') {
        st.onBike = true;
        st.sensoryTimer = 0;
        gameState.player.jumpZ = 0;
        gameState.player.jumpVz = 0;
        gameState.player.jumpBuffer = 0;
        if (canWalkTo(8.5, 1.65)) {
            gameState.player.x = 8.5;
            gameState.player.y = 1.65;
        }
        setPlayerFacing(0, 1);
        st.lockedMoveHintCooldown = 0.4;
        gameState.keys.shoot = false;
        gameState.toolsUsedCount++;
        sfx.playBikeMount();
        showArenaToast('🚲 Tu pédales !');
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
};

// --- Helpers partagés pour le rendu du lézard lourd en peluche ---
function drawGeckoEye(ctx, x, y, r, opts = {}) {
    const { isBlinking = false, isPanicked = false, lookX = 0.14, lookY = 0 } = opts;
    if (isBlinking) {
        ctx.strokeStyle = '#0f172a';
        ctx.lineWidth = Math.max(1.8, r * 0.44);
        ctx.beginPath();
        ctx.arc(x, y + r * 0.25, r * 0.9, Math.PI * 1.12, Math.PI * 1.88);
        ctx.stroke();
        return;
    }
    // Paupière vert clair douce
    ctx.fillStyle = '#86efac';
    ctx.strokeStyle = '#0f172a';
    ctx.lineWidth = 1.4;
    ctx.beginPath();
    ctx.arc(x, y, r + 1.1, 0, Math.PI * 2);
    ctx.fill();
    ctx.stroke();

    // Sclère blanche brillante
    ctx.fillStyle = '#ffffff';
    ctx.lineWidth = 1.2;
    ctx.beginPath();
    ctx.arc(x, y, r * 0.92, 0, Math.PI * 2);
    ctx.fill();
    ctx.stroke();

    // Iris coloré + pupille + double reflet
    const px = x + lookX * r * 0.35;
    const py = y + lookY * r * 0.35;
    ctx.fillStyle = isPanicked ? '#facc15' : '#10b981';
    ctx.beginPath();
    ctx.arc(px, py, r * 0.60, 0, Math.PI * 2);
    ctx.fill();

    ctx.fillStyle = '#0f172a';
    ctx.beginPath();
    ctx.arc(px, py, isPanicked ? r * 0.30 : r * 0.42, 0, Math.PI * 2);
    ctx.fill();

    ctx.fillStyle = '#ffffff';
    ctx.beginPath();
    ctx.arc(px - r * 0.22, py - r * 0.24, Math.max(0.8, r * 0.22), 0, Math.PI * 2);
    ctx.arc(px + r * 0.18, py + r * 0.18, Math.max(0.5, r * 0.11), 0, Math.PI * 2);
    ctx.fill();
}

function drawGeckoLimb(ctx, pts, toes, limbWidth, toeR) {
    const [sx, sy, kx, ky, ex, ey] = pts;
    const traceLimb = () => {
        ctx.beginPath();
        ctx.moveTo(sx, sy);
        ctx.quadraticCurveTo(kx, ky, ex, ey);
    };
    ctx.strokeStyle = '#0f172a';
    ctx.lineWidth = limbWidth + 3.4;
    traceLimb();
    ctx.stroke();

    ctx.strokeStyle = '#15803d';
    ctx.lineWidth = limbWidth;
    traceLimb();
    ctx.stroke();

    ctx.strokeStyle = '#4ade80';
    ctx.lineWidth = Math.max(1.2, limbWidth * 0.34);
    ctx.beginPath();
    ctx.moveTo(sx, sy - 0.6);
    ctx.quadraticCurveTo(kx, ky - 0.8, ex, ey - 0.6);
    ctx.stroke();

    toes.forEach(([tx, ty]) => {
        ctx.fillStyle = '#22c55e';
        ctx.strokeStyle = '#0f172a';
        ctx.lineWidth = 1.4;
        ctx.beginPath();
        ctx.arc(tx, ty, toeR, 0, Math.PI * 2);
        ctx.fill();
        ctx.stroke();

        ctx.fillStyle = '#bbf7d0';
        ctx.beginPath();
        ctx.arc(tx - toeR * 0.22, ty - toeR * 0.22, Math.max(0.6, toeR * 0.32), 0, Math.PI * 2);
        ctx.fill();
    });
}

function drawGeckoCrests(ctx, crests) {
    crests.forEach(([cx, cy, ca, rx, ry]) => {
        ctx.save();
        ctx.translate(cx, cy);
        ctx.rotate(ca);
        ctx.fillStyle = '#4ade80';
        ctx.strokeStyle = '#0f172a';
        ctx.lineWidth = 1.6;
        ctx.beginPath();
        ctx.ellipse(0, 0, rx, ry, 0, Math.PI, 0);
        ctx.closePath();
        ctx.fill();
        ctx.stroke();

        ctx.fillStyle = '#a7f3d0';
        ctx.beginPath();
        ctx.arc(-rx * 0.2, -ry * 0.45, Math.max(0.8, ry * 0.25), 0, Math.PI * 2);
        ctx.fill();
        ctx.restore();
    });
}

// Vraie bouteille d'eau en plastique transparent (corps, épaules, goulot, bouchon coloré, étiquette)
function drawRealWaterBottle(ctx, bx, baseY, w, h, col) {
    const hw = w / 2;
    const nw = w * 0.2;
    const bodyTop = baseY - h * 0.68;
    const neckTop = baseY - h * 0.88;
    ctx.save();
    ctx.strokeStyle = '#0f172a';
    ctx.lineWidth = 1.8;
    ctx.lineJoin = 'round';
    const path = () => {
        ctx.beginPath();
        ctx.moveTo(bx - hw + 1.5, baseY);
        ctx.lineTo(bx - hw, baseY - 2);
        ctx.lineTo(bx - hw, bodyTop + 3);
        ctx.quadraticCurveTo(bx - hw, bodyTop - 1, bx - nw, neckTop + 2);
        ctx.lineTo(bx - nw, neckTop);
        ctx.lineTo(bx + nw, neckTop);
        ctx.lineTo(bx + nw, neckTop + 2);
        ctx.quadraticCurveTo(bx + hw, bodyTop - 1, bx + hw, bodyTop + 3);
        ctx.lineTo(bx + hw, baseY - 2);
        ctx.lineTo(bx + hw - 1.5, baseY);
        ctx.closePath();
    };
    // Plastique transparent
    ctx.fillStyle = 'rgba(224, 242, 254, 0.85)';
    path();
    ctx.fill();
    // Eau (environ 85 %)
    ctx.save();
    path();
    ctx.clip();
    ctx.fillStyle = '#38bdf8';
    ctx.fillRect(bx - hw, bodyTop - h * 0.04, w, h);
    ctx.fillStyle = '#7dd3fc';
    ctx.fillRect(bx - hw, bodyTop - h * 0.04, w, 2);
    // Étiquette colorée
    ctx.fillStyle = col;
    ctx.fillRect(bx - hw, baseY - h * 0.5, w, h * 0.22);
    // Reflet
    ctx.fillStyle = 'rgba(255,255,255,0.55)';
    ctx.fillRect(bx - hw + 1.5, bodyTop + 2, 1.8, h * 0.55);
    ctx.restore();
    path();
    ctx.stroke();
    // Anneau + bouchon
    ctx.fillStyle = col;
    ctx.fillRect(bx - nw - 1, neckTop - h * 0.1, nw * 2 + 2, h * 0.1);
    ctx.strokeRect(bx - nw - 1, neckTop - h * 0.1, nw * 2 + 2, h * 0.1);
    ctx.restore();
}

function drawLevelExitBeacon(ctx, phase, destEmoji = '🏀') {
    const pulse = 0.5 + 0.5 * Math.sin(phase * 4.8);
    const floatY = Math.sin(phase * 3.6) * 5;
    ctx.save();
    ctx.translate(0, floatY);

    const aura = ctx.createRadialGradient(0, -6, 4, 0, -6, 38 + pulse * 10);
    aura.addColorStop(0, 'rgba(74, 222, 128, 0.90)');
    aura.addColorStop(0.55, 'rgba(250, 204, 21, 0.40)');
    aura.addColorStop(1, 'rgba(34, 197, 94, 0)');
    ctx.fillStyle = aura;
    ctx.beginPath();
    ctx.arc(0, -6, 38 + pulse * 10, 0, Math.PI * 2);
    ctx.fill();

    ctx.fillStyle = '#052e16';
    ctx.strokeStyle = '#4ade80';
    ctx.lineWidth = 3;
    ctx.beginPath();
    ctx.roundRect(-28, -24, 56, 32, 9);
    ctx.fill();
    ctx.stroke();

    ctx.fillStyle = '#bbf7d0';
    ctx.font = 'bold 16px sans-serif';
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.fillText(`🚪→${destEmoji}`, 0, -8);
    ctx.restore();
}

function drawReplayPlaySign(ctx, phase) {
    const pulse = 0.5 + 0.5 * Math.sin(phase * 4.5);
    const floatY = Math.sin(phase * 3.2) * 5.5;
    ctx.save();

    // Anneau lumineux au sol
    ctx.fillStyle = `rgba(34, 211, 238, ${(0.22 + pulse * 0.16).toFixed(2)})`;
    ctx.beginPath();
    ctx.ellipse(0, 44, 30 + pulse * 4, 8, 0, 0, Math.PI * 2);
    ctx.fill();

    ctx.translate(0, floatY);
    const aura = ctx.createRadialGradient(0, -6, 6, 0, -6, 44 + pulse * 10);
    aura.addColorStop(0, 'rgba(34, 211, 238, 0.90)');
    aura.addColorStop(0.55, 'rgba(16, 185, 129, 0.45)');
    aura.addColorStop(1, 'rgba(34, 211, 238, 0)');
    ctx.fillStyle = aura;
    ctx.beginPath();
    ctx.arc(0, -6, 44 + pulse * 10, 0, Math.PI * 2);
    ctx.fill();

    // Cercle du bouton Play
    ctx.fillStyle = '#083344';
    ctx.strokeStyle = '#22d3ee';
    ctx.lineWidth = 3.5;
    ctx.beginPath();
    ctx.arc(0, -8, 25, 0, Math.PI * 2);
    ctx.fill();
    ctx.stroke();

    // Triangle blanc ▶ centré
    ctx.fillStyle = '#ecfeff';
    ctx.strokeStyle = '#10b981';
    ctx.lineWidth = 1.8;
    ctx.beginPath();
    ctx.moveTo(-7, -19);
    ctx.lineTo(13, -8);
    ctx.lineTo(-7, 3);
    ctx.closePath();
    ctx.fill();
    ctx.stroke();

    // Étiquette REJOUER ?
    ctx.fillStyle = 'rgba(15, 23, 42, 0.92)';
    ctx.strokeStyle = '#4ade80';
    ctx.lineWidth = 1.8;
    ctx.beginPath();
    ctx.roundRect(-30, 21, 60, 15, 5);
    ctx.fill();
    ctx.stroke();
    ctx.fillStyle = '#bbf7d0';
    ctx.font = 'bold 8.5px monospace';
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.fillText('REJOUER ?', 0, 28.5);
    ctx.restore();
}

function drawClassroomProp(ctx, propId, phase, ent = null) {
    ctx.save();
    ctx.lineJoin = 'round';
    ctx.lineCap = 'round';

    if (propId === 'replay_level_sign') {
        drawReplayPlaySign(ctx, phase);
        ctx.restore();
        return;
    }

    if (propId === 'level_exit_door') {
        drawLevelExitBeacon(ctx, phase, '🏀');
        ctx.restore();
        return;
    }

    if (propId === 'water_gun_pickup') {
        const floatY = Math.sin(phase * 4.2) * 7;
        const pulse = 0.5 + 0.5 * Math.sin(phase * 5.0);

        // Ombre douce au sol
        ctx.fillStyle = 'rgba(34, 211, 238, 0.30)';
        ctx.beginPath();
        ctx.ellipse(0, 44, 26 + pulse * 4, 7, 0, 0, Math.PI * 2);
        ctx.fill();

        ctx.translate(0, floatY);

        // Halo lumineux cyan pour repérer facilement le fusil à eau jouet
        const glow = ctx.createRadialGradient(0, 4, 4, 0, 4, 42 + pulse * 10);
        glow.addColorStop(0, 'rgba(34, 211, 238, 0.85)');
        glow.addColorStop(0.55, 'rgba(56, 189, 248, 0.35)');
        glow.addColorStop(1, 'rgba(34, 211, 238, 0)');
        ctx.fillStyle = glow;
        ctx.beginPath();
        ctx.arc(0, 4, 42 + pulse * 10, 0, Math.PI * 2);
        ctx.fill();

        // Bouchon jaune vissable sur le réservoir
        ctx.strokeStyle = '#0f172a';
        ctx.lineWidth = 2.2;
        ctx.fillStyle = '#facc15';
        ctx.beginPath();
        ctx.roundRect(-8, -26, 12, 6, 2.5);
        ctx.fill();
        ctx.stroke();

        // Grand réservoir transparent sur le dessus avec eau animée & bulles visibles
        ctx.fillStyle = 'rgba(224, 242, 254, 0.82)';
        ctx.beginPath();
        ctx.roundRect(-22, -21, 38, 19, 8.5);
        ctx.fill();

        ctx.save();
        ctx.beginPath();
        ctx.roundRect(-20, -19, 34, 15, 7);
        ctx.clip();
        ctx.fillStyle = '#0ea5e9';
        ctx.beginPath();
        ctx.moveTo(-22, 0);
        for (let wx = -22; wx <= 18; wx += 4) {
            const wy = -10.5 + Math.sin(phase * 5.2 + wx * 0.25) * 2.2;
            ctx.lineTo(wx, wy);
        }
        ctx.lineTo(18, 0);
        ctx.closePath();
        ctx.fill();

        ctx.strokeStyle = 'rgba(255, 255, 255, 0.9)';
        ctx.lineWidth = 1.6;
        ctx.beginPath();
        for (let wx = -22; wx <= 18; wx += 4) {
            const wy = -10.5 + Math.sin(phase * 5.2 + wx * 0.25) * 2.2;
            if (wx === -22) ctx.moveTo(wx, wy);
            else ctx.lineTo(wx, wy);
        }
        ctx.stroke();

        // Bulles dans l'eau visible
        ctx.fillStyle = 'rgba(255, 255, 255, 0.88)';
        ctx.beginPath();
        ctx.arc(-11, -6.5 + Math.sin(phase * 4) * 1.6, 2.1, 0, Math.PI * 2);
        ctx.arc(3, -7 + Math.cos(phase * 4.5) * 1.8, 2.5, 0, Math.PI * 2);
        ctx.fill();

        // Reflet acrylique brillant
        ctx.fillStyle = 'rgba(255, 255, 255, 0.72)';
        ctx.beginPath();
        ctx.roundRect(-16, -17.5, 19, 3.2, 1.6);
        ctx.fill();
        ctx.restore();

        ctx.strokeStyle = '#0f172a';
        ctx.lineWidth = 2.5;
        ctx.beginPath();
        ctx.roundRect(-22, -21, 38, 19, 8.5);
        ctx.stroke();

        // Poignée jouet jaune & pontet blanc + gâchette orange
        ctx.fillStyle = '#facc15';
        ctx.beginPath();
        ctx.moveTo(-22, 13);
        ctx.lineTo(-9, 13);
        ctx.lineTo(-14, 33);
        ctx.lineTo(-26, 33);
        ctx.closePath();
        ctx.fill();
        ctx.stroke();

        ctx.strokeStyle = '#f8fafc';
        ctx.lineWidth = 3.0;
        ctx.beginPath();
        ctx.moveTo(-10, 14);
        ctx.lineTo(3, 14);
        ctx.quadraticCurveTo(5, 23, -3, 23);
        ctx.lineTo(-12, 23);
        ctx.stroke();

        ctx.strokeStyle = '#f97316';
        ctx.lineWidth = 2.8;
        ctx.beginPath();
        ctx.moveTo(-5, 15);
        ctx.lineTo(-7.5, 21);
        ctx.stroke();

        // Corps principal plastique bleu piscine brillant + bande blanche
        const bodyGrad = ctx.createLinearGradient(0, -4, 0, 17);
        bodyGrad.addColorStop(0, '#38bdf8');
        bodyGrad.addColorStop(0.55, '#06b6d4');
        bodyGrad.addColorStop(1, '#0284c7');
        ctx.fillStyle = bodyGrad;
        ctx.strokeStyle = '#0f172a';
        ctx.lineWidth = 2.6;
        ctx.beginPath();
        ctx.roundRect(-30, -4, 54, 19, 8.5);
        ctx.fill();
        ctx.stroke();

        ctx.fillStyle = '#f8fafc';
        ctx.beginPath();
        ctx.roundRect(-24, 0, 41, 4.8, 2.4);
        ctx.fill();

        // Collier jaune + buse orange sécurité jouet à l'avant
        ctx.fillStyle = '#facc15';
        ctx.beginPath();
        ctx.roundRect(22, -2, 8, 15, 3);
        ctx.fill();
        ctx.stroke();

        ctx.fillStyle = '#f97316';
        ctx.beginPath();
        ctx.moveTo(30, -1);
        ctx.lineTo(42, -4);
        ctx.lineTo(42, 15);
        ctx.lineTo(30, 12);
        ctx.closePath();
        ctx.fill();
        ctx.stroke();

        ctx.fillStyle = 'rgba(255, 255, 255, 0.7)';
        ctx.beginPath();
        ctx.roundRect(32, 0.5, 8, 3, 1.5);
        ctx.fill();

        ctx.restore();
        return;
    }

    if (propId === 'teacher_items') {
        // Pile de cahiers + pomme rouge + tasse du prof (bas posé à y=48)
        ctx.fillStyle = '#3b82f6';
        ctx.strokeStyle = '#0f172a';
        ctx.lineWidth = 2.6;
        ctx.fillRect(-34, 30, 38, 16);
        ctx.strokeRect(-34, 30, 38, 16);
        ctx.fillStyle = '#22c55e';
        ctx.fillRect(-31, 18, 34, 12);
        ctx.strokeRect(-31, 18, 34, 12);

        // Pomme rouge
        ctx.fillStyle = '#ef4444';
        ctx.beginPath();
        ctx.arc(20, 33, 13, 0, Math.PI * 2);
        ctx.fill();
        ctx.stroke();
        ctx.fillStyle = '#4ade80';
        ctx.beginPath();
        ctx.ellipse(24, 18, 6, 3, -0.4, 0, Math.PI * 2);
        ctx.fill();

        // Tasse jaune
        ctx.fillStyle = '#fde047';
        ctx.fillRect(-16, -2, 16, 20);
        ctx.strokeRect(-16, -2, 16, 20);
    } else if (propId === 'school_pc') {
        // Écran scolaire + unité + clavier (bas à y=48)
        ctx.strokeStyle = '#0f172a';
        ctx.lineWidth = 2.6;
        ctx.fillStyle = '#334155';
        ctx.beginPath();
        ctx.roundRect(-34, -22, 68, 48, 5);
        ctx.fill();
        ctx.stroke();

        ctx.fillStyle = '#0284c7';
        ctx.fillRect(-27, -15, 54, 33);
        ctx.fillStyle = '#bae6fd';
        ctx.fillRect(-21, -8, 28, 4);
        ctx.fillRect(-21, 0, 20, 4);

        // Pied & clavier
        ctx.fillStyle = '#475569';
        ctx.fillRect(-10, 26, 20, 10);
        ctx.strokeRect(-10, 26, 20, 10);
        ctx.fillStyle = '#cbd5e1';
        ctx.fillRect(-30, 38, 60, 9);
        ctx.strokeRect(-30, 38, 60, 9);
    } else if (propId === 'globe') {
        // Globe terrestre sur socle en laiton
        ctx.strokeStyle = '#0f172a';
        ctx.lineWidth = 2.6;
        ctx.fillStyle = '#b45309';
        ctx.fillRect(-18, 38, 36, 9);
        ctx.strokeRect(-18, 38, 36, 9);
        ctx.fillRect(-4, 24, 8, 14);
        ctx.strokeRect(-4, 24, 8, 14);

        ctx.strokeStyle = '#d97706';
        ctx.lineWidth = 4;
        ctx.beginPath();
        ctx.arc(0, -4, 30, -Math.PI * 0.4, Math.PI * 0.6);
        ctx.stroke();

        ctx.fillStyle = '#0284c7';
        ctx.strokeStyle = '#0f172a';
        ctx.lineWidth = 2.6;
        ctx.beginPath();
        ctx.arc(0, -4, 24, 0, Math.PI * 2);
        ctx.fill();
        ctx.stroke();

        ctx.fillStyle = '#22c55e';
        ctx.beginPath();
        ctx.ellipse(-6, -9, 9, 12, 0.2, 0, Math.PI * 2);
        ctx.fill();
        ctx.beginPath();
        ctx.ellipse(11, 2, 6, 8, -0.3, 0, Math.PI * 2);
        ctx.fill();
    } else if (propId === 'plant') {
        // Plante en pot de terre cuite
        ctx.fillStyle = 'rgba(0,0,0,0.22)';
        ctx.beginPath();
        ctx.ellipse(0, 47, 26, 5, 0, 0, Math.PI * 2);
        ctx.fill();

        ctx.strokeStyle = '#0f172a';
        ctx.lineWidth = 2.6;
        ctx.fillStyle = '#15803d';
        [[-18, -10, -0.5], [18, -10, 0.5], [0, -24, 0], [-10, -2, -0.2], [10, -2, 0.2]].forEach(([lx, ly, rot]) => {
            ctx.save();
            ctx.translate(lx, ly);
            ctx.rotate(rot + Math.sin(phase * 1.4 + lx) * 0.04);
            ctx.beginPath();
            ctx.ellipse(0, 0, 12, 22, 0, 0, Math.PI * 2);
            ctx.fill();
            ctx.stroke();
            ctx.restore();
        });

        ctx.fillStyle = '#c2410c';
        ctx.beginPath();
        ctx.moveTo(-22, 12);
        ctx.lineTo(22, 12);
        ctx.lineTo(16, 47);
        ctx.lineTo(-16, 47);
        ctx.closePath();
        ctx.fill();
        ctx.stroke();
        ctx.fillStyle = '#ea580c';
        ctx.fillRect(-25, 7, 50, 8);
        ctx.strokeRect(-25, 7, 50, 8);
    } else if (propId === 'recycling_bin') {
        // Bac de recyclage bleu
        ctx.fillStyle = 'rgba(0,0,0,0.22)';
        ctx.beginPath();
        ctx.ellipse(0, 47, 28, 5, 0, 0, Math.PI * 2);
        ctx.fill();

        ctx.strokeStyle = '#0f172a';
        ctx.lineWidth = 2.6;
        ctx.fillStyle = '#2563eb';
        ctx.beginPath();
        ctx.moveTo(-26, -12);
        ctx.lineTo(26, -12);
        ctx.lineTo(21, 47);
        ctx.lineTo(-21, 47);
        ctx.closePath();
        ctx.fill();
        ctx.stroke();
        ctx.fillStyle = '#1d4ed8';
        ctx.fillRect(-29, -18, 58, 9);
        ctx.strokeRect(-29, -18, 58, 9);
        ctx.fillStyle = '#ffffff';
        ctx.beginPath();
        ctx.arc(0, 18, 9, 0, Math.PI * 2);
        ctx.fill();
    } else if (propId === 'water_bottles') {
        if (ent && ent.onDesk) {
            // Bouteilles d'eau posées dans un petit bac directement sur un pupitre d'élève (bas à y=47)
            ctx.fillStyle = 'rgba(0,0,0,0.22)';
            ctx.beginPath();
            ctx.ellipse(0, 46.5, 42, 4.5, 0, 0, Math.PI * 2);
            ctx.fill();

            ctx.strokeStyle = '#0f172a';
            ctx.lineWidth = 2.4;

            // 5 gourdes colorées posées dans le bac
            const deskBottles = [
                { bx: -30, col: '#38bdf8', h: 40 },
                { bx: -15, col: '#f472b6', h: 36 },
                { bx: 0, col: '#4ade80', h: 44 },
                { bx: 15, col: '#facc15', h: 38 },
                { bx: 30, col: '#a78bfa', h: 41 }
            ];
            deskBottles.forEach(({ bx, col, h }) => {
                drawRealWaterBottle(ctx, bx, 43, 13, h + 8, col);
            });

            // Rebord avant du petit bac bleu-cyan posé sur le bureau
            ctx.fillStyle = '#0284c7';
            ctx.strokeStyle = '#0f172a';
            ctx.fillRect(-40, 34, 80, 13);
            ctx.strokeRect(-40, 34, 80, 13);

            // Pastille goutte d'eau centrée sur la face avant du bac
            ctx.fillStyle = '#38bdf8';
            ctx.beginPath();
            ctx.arc(0, 41, 4, 0, Math.PI * 2);
            ctx.fill();
        } else {
            // Meuble des bouteilles d'eau des élèves
            ctx.fillStyle = 'rgba(0,0,0,0.22)';
            ctx.beginPath();
            ctx.ellipse(0, 47, 36, 5, 0, 0, Math.PI * 2);
            ctx.fill();

            ctx.strokeStyle = '#0f172a';
            ctx.lineWidth = 2.5;
            // Étagère bois clair
            ctx.fillStyle = '#d4a36a';
            ctx.fillRect(-38, 10, 76, 8);
            ctx.strokeRect(-38, 10, 76, 8);
            ctx.fillStyle = '#926232';
            ctx.fillRect(-34, 18, 8, 29);
            ctx.strokeRect(-34, 18, 8, 29);
            ctx.fillRect(26, 18, 8, 29);
            ctx.strokeRect(26, 18, 8, 29);
            ctx.fillStyle = '#b47b44';
            ctx.fillRect(-26, 18, 52, 18);
            ctx.strokeRect(-26, 18, 52, 18);

            // Petite goutte d'eau sur la face avant
            ctx.fillStyle = '#38bdf8';
            ctx.beginPath();
            ctx.arc(0, 28, 5, 0, Math.PI * 2);
            ctx.fill();

            // 5 gourdes colorées posées sur le dessus
            const bottles = [
                { bx: -27, col: '#38bdf8', h: 25 },
                { bx: -14, col: '#f472b6', h: 23 },
                { bx: -1, col: '#4ade80', h: 26 },
                { bx: 12, col: '#facc15', h: 24 },
                { bx: 25, col: '#a78bfa', h: 25 }
            ];
            bottles.forEach(({ bx, col, h }) => {
                drawRealWaterBottle(ctx, bx, 10, 11, h + 8, col);
            });
        }
    } else if (propId === 'calm_tent') {
        // Tente du Coin Calme (se reconstruit progressivement pendant les 15s de cooldown)
        const cd = (ent && ent.isPreview) ? 0 : (gameState.stationState.tentCooldown || 0);
        if (cd > 0) {
            const rebuild = Math.max(0, Math.min(1, 1 - cd / 15.0));
            const apexY = 44 - rebuild * 84;
            const halfW = 28 + rebuild * 16;

            ctx.fillStyle = 'rgba(0,0,0,0.25)';
            ctx.beginPath();
            ctx.ellipse(0, 47, 46, 6, 0, 0, Math.PI * 2);
            ctx.fill();

            // Piquets tombés / en train de se redresser
            ctx.strokeStyle = '#d97706';
            ctx.lineWidth = 3.2;
            ctx.beginPath();
            ctx.moveTo(-halfW * 0.65, 45);
            ctx.lineTo(0, apexY);
            ctx.moveTo(halfW * 0.65, 45);
            ctx.lineTo(0, apexY);
            ctx.stroke();

            // Toile affaissée qui se relève progressivement
            ctx.save();
            ctx.globalAlpha = 0.5 + rebuild * 0.5;
            ctx.fillStyle = '#0284c7';
            ctx.strokeStyle = '#0f172a';
            ctx.lineWidth = 2.4;
            ctx.beginPath();
            ctx.moveTo(0, apexY);
            ctx.lineTo(halfW, 46);
            ctx.lineTo(-halfW, 46);
            ctx.closePath();
            ctx.fill();
            ctx.stroke();

            ctx.fillStyle = '#0ea5e9';
            ctx.beginPath();
            ctx.moveTo(0, apexY);
            ctx.lineTo(-halfW * 0.36, 46);
            ctx.lineTo(-halfW, 46);
            ctx.closePath();
            ctx.fill();
            ctx.stroke();
            ctx.restore();
        } else {

        // Tente du Coin Calme montée avec ouverture et lumières douces
        ctx.fillStyle = 'rgba(0,0,0,0.25)';
        ctx.beginPath();
        ctx.ellipse(0, 47, 46, 6, 0, 0, Math.PI * 2);
        ctx.fill();

        ctx.strokeStyle = '#0f172a';
        ctx.lineWidth = 2.6;
        // Piquets qui dépassent en haut
        ctx.strokeStyle = '#d97706';
        ctx.lineWidth = 3.5;
        ctx.beginPath();
        ctx.moveTo(-6, -46);
        ctx.lineTo(6, -34);
        ctx.moveTo(6, -46);
        ctx.lineTo(-6, -34);
        ctx.stroke();

        ctx.strokeStyle = '#0f172a';
        ctx.lineWidth = 2.6;
        // Panneau principal bleu-sarcelle
        ctx.fillStyle = '#0284c7';
        ctx.beginPath();
        ctx.moveTo(0, -40);
        ctx.lineTo(44, 46);
        ctx.lineTo(-44, 46);
        ctx.closePath();
        ctx.fill();
        ctx.stroke();

        // Panneau d'accent gauche plus clair
        ctx.fillStyle = '#0ea5e9';
        ctx.beginPath();
        ctx.moveTo(0, -40);
        ctx.lineTo(-16, 46);
        ctx.lineTo(-44, 46);
        ctx.closePath();
        ctx.fill();
        ctx.stroke();

        // Ouverture sombre accueillante + coussins dedans
        ctx.fillStyle = '#082f49';
        ctx.beginPath();
        ctx.moveTo(0, -18);
        ctx.lineTo(22, 46);
        ctx.lineTo(-22, 46);
        ctx.closePath();
        ctx.fill();
        ctx.stroke();

        ctx.fillStyle = '#7dd3fc';
        ctx.beginPath();
        ctx.ellipse(-7, 41, 10, 5, 0, 0, Math.PI * 2);
        ctx.fill();
        ctx.fillStyle = '#fde68a';
        ctx.beginPath();
        ctx.ellipse(7, 42, 9, 4.5, 0, 0, Math.PI * 2);
        ctx.fill();

        // Guirlande lumineuse douce
        const glow = 0.65 + Math.sin(phase * 2) * 0.25;
        ctx.fillStyle = `rgba(254, 240, 138, ${glow.toFixed(2)})`;
        [[-14, 2], [-7, -8], [0, -13], [7, -8], [14, 2]].forEach(([lx, ly]) => {
            ctx.beginPath();
            ctx.arc(lx, ly, 2.5, 0, Math.PI * 2);
            ctx.fill();
        });
        }
    } else if (propId === 'stationary_bike') {
        // Vélo stationnaire rouge vif avec banc noir
        ctx.fillStyle = 'rgba(0,0,0,0.24)';
        ctx.beginPath();
        ctx.ellipse(0, 47, 40, 5, 0, 0, Math.PI * 2);
        ctx.fill();

        ctx.strokeStyle = '#0f172a';
        ctx.lineWidth = 2.4;

        // Pieds stabilisateurs noirs au sol
        ctx.fillStyle = '#111827';
        ctx.fillRect(-34, 40, 68, 7);
        ctx.strokeRect(-34, 40, 68, 7);

        // Roue d'inertie à droite
        ctx.fillStyle = '#374151';
        ctx.beginPath();
        ctx.arc(20, 22, 16, 0, Math.PI * 2);
        ctx.fill();
        ctx.stroke();
        ctx.fillStyle = '#ef4444';
        ctx.beginPath();
        ctx.arc(20, 22, 6, 0, Math.PI * 2);
        ctx.fill();

        // Cadre rouge vif (tubes)
        ctx.strokeStyle = '#0f172a';
        ctx.lineWidth = 9;
        ctx.beginPath();
        ctx.moveTo(-22, -6);
        ctx.lineTo(-4, 24);
        ctx.lineTo(20, 22);
        ctx.moveTo(-4, 24);
        ctx.lineTo(14, -22);
        ctx.stroke();

        ctx.strokeStyle = '#ef4444';
        ctx.lineWidth = 5.5;
        ctx.beginPath();
        ctx.moveTo(-22, -6);
        ctx.lineTo(-4, 24);
        ctx.lineTo(20, 22);
        ctx.moveTo(-4, 24);
        ctx.lineTo(14, -22);
        ctx.stroke();

        // Banc / Selle NOIR bien visible à gauche
        ctx.strokeStyle = '#0f172a';
        ctx.lineWidth = 2.2;
        ctx.fillStyle = '#111827';
        ctx.beginPath();
        ctx.ellipse(-22, -10, 14, 5.5, -0.08, 0, Math.PI * 2);
        ctx.fill();
        ctx.stroke();

        // Guidon noir & petit écran gris à droite
        ctx.strokeStyle = '#111827';
        ctx.lineWidth = 5;
        ctx.beginPath();
        ctx.moveTo(6, -24);
        ctx.lineTo(22, -26);
        ctx.stroke();
        ctx.fillStyle = '#475569';
        ctx.fillRect(10, -34, 12, 9);
        ctx.strokeStyle = '#0f172a';
        ctx.lineWidth = 1.8;
        ctx.strokeRect(10, -34, 12, 9);

        // Pédales noires
        ctx.fillStyle = '#111827';
        ctx.fillRect(-10, 28, 12, 5);
        ctx.strokeRect(-10, 28, 12, 5);
    } else if (propId === 'sensory_bin') {
        // Bac d'outils sensoriels : tube à bulles, balle texturée, pâte à modeler (terra putty)
        ctx.fillStyle = 'rgba(0,0,0,0.22)';
        ctx.beginPath();
        ctx.ellipse(0, 47, 30, 5, 0, 0, Math.PI * 2);
        ctx.fill();

        ctx.strokeStyle = '#0f172a';
        ctx.lineWidth = 2.2;

        // Tube d'eau avec bulles et paillettes (liquid timer)
        ctx.fillStyle = '#7dd3fc';
        ctx.beginPath();
        ctx.roundRect(-4, -20, 16, 38, 6);
        ctx.fill();
        ctx.stroke();
        ctx.fillStyle = '#0ea5e9';
        ctx.fillRect(-2, -4, 12, 20);
        ctx.fillStyle = 'rgba(255,255,255,0.9)';
        [[2, 10, 2.2], [7, 4, 1.6], [3, -1, 1.3], [6, -12, 1.8]].forEach(([bx, by, br]) => {
            ctx.beginPath();
            ctx.arc(bx, by, br, 0, Math.PI * 2);
            ctx.fill();
        });
        ctx.fillStyle = '#f472b6';
        ctx.fillRect(-5, -23, 18, 5);
        ctx.strokeRect(-5, -23, 18, 5);

        // Balle texturée à picots (hérisson sensoriel)
        ctx.fillStyle = '#f97316';
        ctx.beginPath();
        ctx.arc(-16, 4, 11, 0, Math.PI * 2);
        ctx.fill();
        ctx.stroke();
        ctx.fillStyle = '#fed7aa';
        for (let a = 0; a < 8; a++) {
            const ang = a * Math.PI / 4;
            ctx.beginPath();
            ctx.arc(-16 + Math.cos(ang) * 7, 4 + Math.sin(ang) * 7, 1.9, 0, Math.PI * 2);
            ctx.fill();
        }
        ctx.beginPath();
        ctx.arc(-16, 4, 2, 0, Math.PI * 2);
        ctx.fill();

        // Pâte à modeler / terra putty dans un pot
        ctx.fillStyle = '#16a34a';
        ctx.beginPath();
        ctx.ellipse(21, 8, 10, 7, 0.1, Math.PI, 0);
        ctx.fill();
        ctx.stroke();
        ctx.fillStyle = '#86efac';
        ctx.beginPath();
        ctx.ellipse(18, 3, 3.5, 1.8, -0.3, 0, Math.PI * 2);
        ctx.fill();

        // Bac transparent bleu avec bord blanc
        ctx.fillStyle = 'rgba(96, 165, 250, 0.82)';
        ctx.beginPath();
        ctx.moveTo(-28, 12);
        ctx.lineTo(28, 12);
        ctx.lineTo(22, 47);
        ctx.lineTo(-22, 47);
        ctx.closePath();
        ctx.fill();
        ctx.stroke();

        // Objets visibles à travers le bac
        ctx.fillStyle = '#a855f7';
        ctx.beginPath();
        ctx.roundRect(-14, 26, 14, 14, 4);
        ctx.fill();
        ctx.fillStyle = '#facc15';
        [[-11, 29], [-5, 29], [-11, 35], [-5, 35]].forEach(([px, py]) => {
            ctx.beginPath();
            ctx.arc(px, py, 2, 0, Math.PI * 2);
            ctx.fill();
        });
        ctx.strokeStyle = '#fb7185';
        ctx.lineWidth = 3;
        ctx.beginPath();
        ctx.moveTo(6, 32);
        ctx.bezierCurveTo(10, 24, 14, 40, 18, 30);
        ctx.stroke();
        ctx.strokeStyle = '#0f172a';
        ctx.lineWidth = 2.2;

        ctx.fillStyle = '#f8fafc';
        ctx.fillRect(-31, 8, 62, 7);
        ctx.strokeRect(-31, 8, 62, 7);
    } else if (propId === 'weighted_lizard') {
        // Lézard lourd en peluche lestée (sur coussin bleu au Coin Calme, ou à même le sol s'il est tombé)
        const lizardHome = getActiveLevel().lizardHomePos || LIZARD_HOME_POS;
        const isAtHome = !ent || ent.isPreview || Math.hypot(ent.x - lizardHome.x, ent.y - lizardHome.y) < 0.35;
        const ly = isAtHome ? 0 : 12;

        // Ombre portée au sol
        ctx.fillStyle = 'rgba(0,0,0,0.25)';
        ctx.beginPath();
        ctx.ellipse(0, 47, isAtHome ? 39 : 35, 5.4, 0, 0, Math.PI * 2);
        ctx.fill();

        if (isAtHome) {
            // Coussin moelleux capitonné du Coin Calme
            const cushGrad = ctx.createLinearGradient(0, 27, 0, 48);
            cushGrad.addColorStop(0, '#bae6fd');
            cushGrad.addColorStop(0.45, '#0ea5e9');
            cushGrad.addColorStop(1, '#0369a1');
            ctx.fillStyle = cushGrad;
            ctx.strokeStyle = '#0f172a';
            ctx.lineWidth = 2.4;
            ctx.beginPath();
            ctx.ellipse(0, 38, 39, 10.5, 0, 0, Math.PI * 2);
            ctx.fill();
            ctx.stroke();

            ctx.save();
            ctx.strokeStyle = 'rgba(224, 242, 254, 0.85)';
            ctx.lineWidth = 1.4;
            ctx.setLineDash([4, 3]);
            ctx.beginPath();
            ctx.ellipse(0, 37.5, 33, 7.2, 0, 0, Math.PI * 2);
            ctx.stroke();
            ctx.restore();

            ctx.strokeStyle = 'rgba(12, 74, 110, 0.35)';
            ctx.lineWidth = 1.4;
            ctx.beginPath();
            ctx.moveTo(-22, 37);
            ctx.quadraticCurveTo(0, 41, 22, 37);
            ctx.stroke();
        } else {
            // Halo discret au sol pour repérer le lézard tombé en classe
            const haloPulse = 0.28 + Math.sin(phase * 2.2) * 0.12;
            ctx.fillStyle = `rgba(34, 197, 94, ${haloPulse.toFixed(2)})`;
            ctx.strokeStyle = 'rgba(74, 222, 128, 0.78)';
            ctx.lineWidth = 1.5;
            ctx.beginPath();
            ctx.ellipse(0, 45.5, 37, 6.8, 0, 0, Math.PI * 2);
            ctx.fill();
            ctx.stroke();
        }

        ctx.save();
        ctx.translate(0, ly);

        // 1. Queue effilée en peluche bouclée (forme pleine Bézier + anneaux turquoise)
        const tailSway = Math.sin(phase * 1.1) * 2.6;
        const tracePropTail = () => {
            ctx.beginPath();
            ctx.moveTo(14, 14);
            ctx.bezierCurveTo(26, 17, 36, 12 + tailSway * 0.5, 34, 4 + tailSway);
            ctx.bezierCurveTo(33, -1 + tailSway, 41, -1 + tailSway, 42, 7 + tailSway);
            ctx.bezierCurveTo(44, 19 + tailSway * 0.7, 31, 29, 13, 27);
            ctx.closePath();
        };

        ctx.save();
        tracePropTail();
        const tailGrad = ctx.createLinearGradient(14, 4, 42, 27);
        tailGrad.addColorStop(0, '#4ade80');
        tailGrad.addColorStop(0.55, '#16a34a');
        tailGrad.addColorStop(1, '#047857');
        ctx.fillStyle = tailGrad;
        ctx.fill();
        ctx.clip();

        ctx.fillStyle = '#14b8a6';
        ctx.beginPath();
        ctx.ellipse(27, 21 + tailSway * 0.2, 3.6, 8, 0.35, 0, Math.PI * 2);
        ctx.fill();
        ctx.fillStyle = '#2dd4bf';
        ctx.beginPath();
        ctx.ellipse(38, 12 + tailSway * 0.8, 4.5, 3, -0.3, 0, Math.PI * 2);
        ctx.fill();
        ctx.restore();

        ctx.strokeStyle = '#0f172a';
        ctx.lineWidth = 2.1;
        tracePropTail();
        ctx.stroke();

        // 2. Pattes arrière (derrière le corps)
        drawGeckoLimb(ctx, [-12, 23, -21, 25, -26, 33], [[-29, 31], [-30, 35], [-25, 36.5]], 4.4, 2.1);
        drawGeckoLimb(ctx, [12, 24, 20, 26, 24, 34], [[21, 36.5], [25, 36.8], [28.5, 34]], 4.4, 2.1);

        // 3. Corps organique matelassé (silhouette Bézier + ventre côtelé + losanges turquoise)
        const tracePropBody = () => {
            ctx.beginPath();
            ctx.moveTo(-14, 12);
            ctx.bezierCurveTo(-5, 7.5, 7, 8, 17, 13.5);
            ctx.bezierCurveTo(22, 17, 21, 26.5, 13, 29.5);
            ctx.bezierCurveTo(4, 31.5, -6, 31, -14, 27.5);
            ctx.bezierCurveTo(-18, 23.5, -18, 15.5, -14, 12);
            ctx.closePath();
        };

        ctx.save();
        tracePropBody();
        const bodyGrad = ctx.createLinearGradient(0, 8, 0, 31);
        bodyGrad.addColorStop(0, '#4ade80');
        bodyGrad.addColorStop(0.55, '#16a34a');
        bodyGrad.addColorStop(1, '#047857');
        ctx.fillStyle = bodyGrad;
        ctx.fill();
        ctx.clip();

        // Ventre vert menthe clair + plis doux
        ctx.fillStyle = '#bbf7d0';
        ctx.beginPath();
        ctx.ellipse(1, 29.5, 19, 6.2, 0, 0, Math.PI * 2);
        ctx.fill();

        ctx.strokeStyle = 'rgba(5, 150, 105, 0.34)';
        ctx.lineWidth = 1.1;
        [-7, 0, 7].forEach((rx) => {
            ctx.beginPath();
            ctx.moveTo(rx, 25.5);
            ctx.lineTo(rx - 1, 30.5);
            ctx.stroke();
        });

        // Poches lestées en losanges turquoise & pastilles citron
        [-6, 3, 12].forEach((bx) => {
            ctx.fillStyle = '#14b8a6';
            ctx.beginPath();
            ctx.moveTo(bx, 9);
            ctx.lineTo(bx + 3.4, 16.5);
            ctx.lineTo(bx, 24);
            ctx.lineTo(bx - 3.4, 16.5);
            ctx.closePath();
            ctx.fill();

            ctx.fillStyle = '#a3e635';
            ctx.beginPath();
            ctx.arc(bx, 16.5, 1.3, 0, Math.PI * 2);
            ctx.fill();
        });

        // Reflet dorsal soyeux + coutures de peluche
        ctx.strokeStyle = 'rgba(220, 252, 231, 0.45)';
        ctx.lineWidth = 2.0;
        ctx.beginPath();
        ctx.moveTo(-11, 12.5);
        ctx.quadraticCurveTo(1, 9.5, 13, 13.5);
        ctx.stroke();

        ctx.strokeStyle = 'rgba(15, 23, 42, 0.36)';
        ctx.lineWidth = 1.1;
        ctx.setLineDash([2.5, 2.5]);
        ctx.beginPath();
        ctx.moveTo(-14, 24);
        ctx.quadraticCurveTo(1, 27, 16, 23.5);
        ctx.stroke();
        ctx.restore();

        ctx.strokeStyle = '#0f172a';
        ctx.lineWidth = 2.2;
        tracePropBody();
        ctx.stroke();

        // 4. Crêtes dorsales arrondies
        drawGeckoCrests(ctx, [
            [-9, 9.8, -0.20, 3.0, 2.3],
            [-2, 8.7, -0.04, 3.4, 2.6],
            [5, 9.3, 0.12, 3.2, 2.4],
            [11.5, 11.1, 0.28, 2.7, 2.0]
        ]);

        // 5. Pattes avant (par-dessus le bas du corps pour le volume)
        drawGeckoLimb(ctx, [-8, 24, -14, 29, -17, 35.5], [[-20.5, 35], [-17, 38], [-13.5, 37]], 4.6, 2.1);
        drawGeckoLimb(ctx, [8, 24, 13, 29.5, 15.5, 36], [[12, 37.5], [15.5, 38.5], [19, 36.5]], 4.6, 2.1);

        // 6. Tête de gecko sculptée, joues rebondies, sourire & grands yeux lumineux
        const tracePropHead = () => {
            ctx.beginPath();
            ctx.moveTo(-12.5, 12);
            ctx.bezierCurveTo(-15.5, 6, -24, 5, -31.5, 8.5);
            ctx.bezierCurveTo(-36.5, 11, -37.5, 16.5, -33.5, 20.5);
            ctx.bezierCurveTo(-28, 24, -18, 23.5, -13.5, 20.5);
            ctx.closePath();
        };

        const headGrad = ctx.createLinearGradient(-35, 6, -13, 23);
        headGrad.addColorStop(0, '#4ade80');
        headGrad.addColorStop(0.6, '#22c55e');
        headGrad.addColorStop(1, '#15803d');
        ctx.fillStyle = headGrad;
        ctx.strokeStyle = '#0f172a';
        ctx.lineWidth = 2.2;
        tracePropHead();
        ctx.fill();
        ctx.stroke();

        // Joue rose douce & narines
        ctx.fillStyle = 'rgba(244, 114, 182, 0.62)';
        ctx.beginPath();
        ctx.ellipse(-20.5, 18.8, 3.3, 2.0, 0, 0, Math.PI * 2);
        ctx.fill();

        ctx.fillStyle = '#064e3b';
        ctx.beginPath();
        ctx.arc(-33, 14, 1.0, 0, Math.PI * 2);
        ctx.fill();

        // Sourire doux
        ctx.strokeStyle = '#064e3b';
        ctx.lineWidth = 1.5;
        ctx.beginPath();
        ctx.arc(-28.5, 16.2, 4.8, 0.14 * Math.PI, 0.76 * Math.PI);
        ctx.stroke();

        // Yeux expressifs à iris émeraude
        drawGeckoEye(ctx, -27.2, 10.6, 4.1, { lookX: -0.25 });
        drawGeckoEye(ctx, -19.0, 10.4, 3.9, { lookX: -0.20 });

        ctx.restore();
    }
    ctx.restore();
}
function drawTentInteriorOverlay(w, h) {
    const st = gameState.stationState;
    const t = performance.now() * 0.003;
    ctx.save();

    // Voile apaisant bleu-sarcelle et rideaux de toile de la tente
    ctx.fillStyle = 'rgba(8, 47, 73, 0.28)';
    ctx.fillRect(0, 0, w, h);

    ctx.fillStyle = '#0284c7';
    ctx.strokeStyle = '#0f172a';
    ctx.lineWidth = 3;

    // Panneau gauche de la tente
    ctx.beginPath();
    ctx.moveTo(0, 0);
    ctx.lineTo(w * 0.30, 0);
    ctx.quadraticCurveTo(w * 0.14, h * 0.55, w * 0.08, h);
    ctx.lineTo(0, h);
    ctx.closePath();
    ctx.fill();
    ctx.stroke();

    // Panneau droit de la tente
    ctx.beginPath();
    ctx.moveTo(w, 0);
    ctx.lineTo(w * 0.70, 0);
    ctx.quadraticCurveTo(w * 0.86, h * 0.55, w * 0.92, h);
    ctx.lineTo(w, h);
    ctx.closePath();
    ctx.fill();
    ctx.stroke();

    // Haut de la tente + guirlande lumineuse
    ctx.fillStyle = '#0369a1';
    ctx.beginPath();
    ctx.moveTo(0, 0);
    ctx.lineTo(w, 0);
    ctx.lineTo(w * 0.76, h * 0.12);
    ctx.quadraticCurveTo(w * 0.5, h * 0.06, w * 0.24, h * 0.12);
    ctx.closePath();
    ctx.fill();
    ctx.stroke();

    for (let i = 0; i < 9; i++) {
        const lx = w * (0.24 + i * 0.065);
        const ly = h * 0.09 + Math.sin(i * 0.8) * 5;
        const alpha = 0.65 + Math.sin(t * 2 + i) * 0.25;
        ctx.fillStyle = `rgba(254, 240, 138, ${alpha.toFixed(2)})`;
        ctx.beginPath();
        ctx.arc(lx, ly, 4, 0, Math.PI * 2);
        ctx.fill();
    }

    // Cercle de respiration calme au premier plan bas
    const pulse = 18 + Math.sin(t * 1.6) * 6;
    ctx.fillStyle = 'rgba(56, 189, 248, 0.25)';
    ctx.strokeStyle = '#7dd3fc';
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.arc(w * 0.5, h * 0.76, pulse, 0, Math.PI * 2);
    ctx.fill();
    ctx.stroke();

    ctx.font = 'bold 12px monospace';
    ctx.textAlign = 'center';
    ctx.fillStyle = '#e0f2fe';
    ctx.fillText(`⛺ ${st.tentTimer.toFixed(1)}s`, w * 0.5, h * 0.76 + 4);

    ctx.restore();
}

function drawStationaryBikeHUD(w, h) {
    const st = gameState.stationState;
    const swayX = Math.sin(st.bikePedalPhase) * 9;
    const bobY = Math.abs(Math.cos(st.bikePedalPhase)) * 6;
    const cx = w * 0.5 + swayX;
    const by = h + bobY;

    ctx.save();
    // Potence rouge vif du vélo stationnaire
    ctx.strokeStyle = '#0f172a';
    ctx.lineWidth = 18;
    ctx.beginPath();
    ctx.moveTo(cx, by);
    ctx.lineTo(cx, by - 92);
    ctx.stroke();

    ctx.strokeStyle = '#ef4444';
    ctx.lineWidth = 12;
    ctx.beginPath();
    ctx.moveTo(cx, by);
    ctx.lineTo(cx, by - 92);
    ctx.stroke();

    // Guidon noir ergonomique
    ctx.strokeStyle = '#111827';
    ctx.lineWidth = 14;
    ctx.lineCap = 'round';
    ctx.beginPath();
    ctx.moveTo(cx - 86, by - 78);
    ctx.quadraticCurveTo(cx - 50, by - 96, cx, by - 92);
    ctx.quadraticCurveTo(cx + 50, by - 96, cx + 86, by - 78);
    ctx.stroke();

    // Poignées grises
    ctx.strokeStyle = '#475569';
    ctx.lineWidth = 16;
    ctx.beginPath();
    ctx.moveTo(cx - 86, by - 78);
    ctx.lineTo(cx - 72, by - 84);
    ctx.moveTo(cx + 86, by - 78);
    ctx.lineTo(cx + 72, by - 84);
    ctx.stroke();

    // Petit compteur central
    ctx.fillStyle = '#1e293b';
    ctx.strokeStyle = '#0f172a';
    ctx.lineWidth = 3;
    ctx.beginPath();
    ctx.roundRect(cx - 34, by - 118, 68, 34, 6);
    ctx.fill();
    ctx.stroke();

    ctx.fillStyle = '#38bdf8';
    ctx.font = 'bold 11px monospace';
    ctx.textAlign = 'center';
    ctx.fillText('🚲 -12%/s', cx, by - 97);

    ctx.restore();
}

let sensoryHudItem = 0;
let sensoryHudLast = 0;
function drawSensoryObjectHUD(w, h) {
    const st = gameState.stationState;
    if (st.sensoryTimer > sensoryHudLast) sensoryHudItem = (sensoryHudItem + 1) % 3;
    sensoryHudLast = st.sensoryTimer;
    const now = performance.now();
    const t = now * 0.008;
    const squish = Math.sin(t);
    const cx = w * 0.5;
    const cy = h * 0.77;

    ctx.save();
    ctx.strokeStyle = '#0f172a';
    ctx.lineWidth = 3;
    // Main
    ctx.fillStyle = '#fdba74';
    ctx.beginPath();
    ctx.roundRect(cx - 34, cy + 22, 68, 66, 14);
    ctx.fill();
    ctx.stroke();

    ctx.save();
    ctx.translate(cx, cy);
    if (sensoryHudItem === 0) {
        // Tube d'eau à bulles qui montent
        ctx.rotate(Math.sin(t * 0.5) * 0.08);
        ctx.fillStyle = '#bae6fd';
        ctx.beginPath();
        ctx.roundRect(-20, -48, 40, 92, 14);
        ctx.fill();
        ctx.stroke();
        ctx.fillStyle = '#0ea5e9';
        ctx.beginPath();
        ctx.roundRect(-17, -30, 34, 71, 11);
        ctx.fill();
        for (let i = 0; i < 6; i++) {
            const p = ((now * 0.0006) + i * 0.17) % 1;
            ctx.fillStyle = 'rgba(255,255,255,0.85)';
            ctx.beginPath();
            ctx.arc(Math.sin(i * 2.3 + p * 6) * 9, 38 - p * 66, 2.5 + (i % 3), 0, Math.PI * 2);
            ctx.fill();
        }
        ctx.fillStyle = '#f472b6';
        ctx.fillRect(-21, -54, 42, 9);
        ctx.strokeRect(-21, -54, 42, 9);
    } else if (sensoryHudItem === 1) {
        // Terra putty qui s'étire et s'écrase
        ctx.scale(1 + squish * 0.18, 1 - squish * 0.14);
        ctx.fillStyle = '#16a34a';
        ctx.beginPath();
        ctx.moveTo(-34, 6);
        ctx.bezierCurveTo(-36, -28, -8, -36, 6, -26);
        ctx.bezierCurveTo(26, -34, 40, -6, 32, 14);
        ctx.bezierCurveTo(22, 30, -26, 28, -34, 6);
        ctx.closePath();
        ctx.fill();
        ctx.stroke();
        ctx.fillStyle = 'rgba(255,255,255,0.35)';
        ctx.beginPath();
        ctx.ellipse(-12, -14, 9, 5, -0.4, 0, Math.PI * 2);
        ctx.fill();
        ctx.strokeStyle = 'rgba(15,23,42,0.45)';
        ctx.lineWidth = 2;
        ctx.beginPath();
        ctx.moveTo(-6, 4); ctx.quadraticCurveTo(4, -6, 14, 6);
        ctx.moveTo(8, 14); ctx.quadraticCurveTo(16, 6, 24, 12);
        ctx.stroke();
    } else {
        // Balle texturée à picots
        ctx.scale(1 + squish * 0.12, 1 - squish * 0.1);
        ctx.fillStyle = '#f97316';
        ctx.beginPath();
        ctx.arc(0, 0, 30, 0, Math.PI * 2);
        ctx.fill();
        ctx.stroke();
        ctx.fillStyle = '#fed7aa';
        for (let r = 0; r < 3; r++) {
            const n = r === 0 ? 1 : r * 6;
            for (let a = 0; a < n; a++) {
                const ang = (a / n) * Math.PI * 2 + r;
                const rad = r * 10;
                ctx.beginPath();
                ctx.arc(Math.cos(ang) * rad, Math.sin(ang) * rad, 3.2, 0, Math.PI * 2);
                ctx.fill();
            }
        }
    }
    ctx.restore();

    // Arc de progression du temps restant
    const ratio = Math.max(0, Math.min(1, st.sensoryTimer / 4.0));
    ctx.strokeStyle = '#fde047';
    ctx.lineWidth = 4;
    ctx.beginPath();
    ctx.arc(cx, cy, 58, -Math.PI * 0.5, -Math.PI * 0.5 + Math.PI * 2 * ratio);
    ctx.stroke();

    ctx.restore();
}

function drawDrinkingBottleHUD(w, h) {
    const st = gameState.stationState;
    const now = performance.now();
    const prog = Math.max(0, Math.min(1, 1 - (st.drinkingTimer || 0) / 1.4)); // 0 → 1 pendant qu'on boit
    const tilt = -0.35 - Math.min(1, prog * 3) * 0.75 + Math.sin(now * 0.012) * 0.02;
    const cx = w * 0.6;
    const cy = h * 0.74;
    const bw = 40, bh = 130;
    const col = '#f472b6';

    ctx.save();
    ctx.translate(cx, cy);

    // Contour de la bouteille (origine = centre, goulot en haut)
    const bottlePath = () => {
        const hw = bw / 2, nw = 9;
        const top = -bh / 2, bodyTop = -bh * 0.16, bot = bh / 2;
        ctx.beginPath();
        ctx.moveTo(-hw + 4, bot);
        ctx.lineTo(-hw, bot - 5);
        ctx.lineTo(-hw, bodyTop + 6);
        ctx.quadraticCurveTo(-hw, bodyTop - 2, -nw, top + 18);
        ctx.lineTo(-nw, top + 6);
        ctx.lineTo(nw, top + 6);
        ctx.lineTo(nw, top + 18);
        ctx.quadraticCurveTo(hw, bodyTop - 2, hw, bodyTop + 6);
        ctx.lineTo(hw, bot - 5);
        ctx.lineTo(hw - 4, bot);
        ctx.closePath();
    };

    ctx.save();
    ctx.rotate(tilt);
    ctx.lineJoin = 'round';
    ctx.strokeStyle = '#0f172a';
    ctx.lineWidth = 3;

    // Plastique transparent
    ctx.fillStyle = 'rgba(224, 242, 254, 0.75)';
    bottlePath();
    ctx.fill();

    // Eau : niveau qui baisse, surface toujours horizontale
    ctx.save();
    bottlePath();
    ctx.clip();
    ctx.rotate(-tilt);
    const level = 0.92 - prog * 0.62;
    const surfaceY = bh / 2 - level * bh * 0.85;
    const wob = Math.sin(now * 0.015) * 1.5;
    ctx.fillStyle = '#38bdf8';
    ctx.beginPath();
    ctx.moveTo(-100, surfaceY + wob);
    ctx.quadraticCurveTo(0, surfaceY - wob * 2, 100, surfaceY + wob);
    ctx.lineTo(100, 200);
    ctx.lineTo(-100, 200);
    ctx.closePath();
    ctx.fill();
    ctx.fillStyle = '#7dd3fc';
    ctx.fillRect(-100, surfaceY - 1 + wob, 200, 3);
    // Bulles d'air qui remontent vers le goulot quand on boit (glou glou)
    for (let i = 0; i < 5; i++) {
        const p = ((now * 0.0016) + i * 0.21) % 1;
        const ang = -tilt;
        const bx0 = (i - 2) * 6;
        const by0 = surfaceY + 30 - p * 55;
        ctx.fillStyle = 'rgba(255,255,255,0.8)';
        ctx.beginPath();
        ctx.arc(bx0 * Math.cos(ang) * 0.5, by0, 1.8 + (i % 3), 0, Math.PI * 2);
        ctx.fill();
    }
    ctx.restore();

    // Étiquette & reflet
    ctx.save();
    bottlePath();
    ctx.clip();
    ctx.fillStyle = col;
    ctx.globalAlpha = 0.9;
    ctx.fillRect(-bw / 2, 8, bw, 26);
    ctx.globalAlpha = 1;
    ctx.fillStyle = 'rgba(255,255,255,0.6)';
    ctx.fillRect(-bw / 2 + 5, -bh * 0.16, 4, bh * 0.6);
    ctx.restore();

    bottlePath();
    ctx.stroke();

    // Rainures de la bouteille
    ctx.strokeStyle = 'rgba(15,23,42,0.25)';
    ctx.lineWidth = 1.5;
    [-4, 40].forEach((ry) => {
        ctx.beginPath();
        ctx.moveTo(-bw / 2 + 2, ry);
        ctx.lineTo(bw / 2 - 2, ry);
        ctx.stroke();
    });

    // Bouchon dévissé (ouvert) sur le côté du goulot
    ctx.strokeStyle = '#0f172a';
    ctx.lineWidth = 3;
    ctx.fillStyle = col;
    ctx.fillRect(-12, -bh / 2 - 6, 24, 10);
    ctx.strokeRect(-12, -bh / 2 - 6, 24, 10);
    ctx.restore();

    ctx.restore();
}

function drawEquippedLizardHUD(w, h) {
    const p = gameState.player;
    const st = gameState.stationState;
    const t = performance.now() * 0.001;
    const isFalling = !st.lizardEquipped && st.lizardFallAnim > 0;
    const rem = Math.max(0, st.lizardTimer);
    const isSlipping = st.lizardEquipped && rem <= 1.5;
    const slipT = isSlipping ? Math.max(0, Math.min(1, 1 - rem / 1.5)) : 0;

    let dx = 0;
    let dy = Math.sin(t * 2.4) * 2.2 + Math.sin(p.walkBob * 0.5) * 3.5;
    let rot = 0;
    let alpha = 1;

    if (isFalling) {
        const totalDur = st.lizardFallTotal || LIZARD_FALL_ANIM_DURATION;
        const fallT = Math.max(0, Math.min(1, 1 - st.lizardFallAnim / totalDur));
        dx = fallT * 36;
        dy = fallT * fallT * 210;
        rot = fallT * 0.90;
        alpha = fallT > 0.70 ? Math.max(0, 1 - (fallT - 0.70) / 0.30) : 1;
    } else if (isSlipping) {
        dx = slipT * 12 + Math.sin(t * 42) * 3.5 * slipT;
        dy += slipT * 18;
        rot = slipT * 0.34;
    }

    // Ancré au-dessus du pavé tactile bas-gauche, queue bien à l'intérieur du cadre
    const baseX = 110;
    const baseY = h - 122;

    ctx.save();
    ctx.globalAlpha = alpha;
    ctx.translate(baseX + dx, baseY + dy);
    ctx.rotate(rot);
    ctx.lineJoin = 'round';
    ctx.lineCap = 'round';

    // Lignes de mouvement pendant la chute
    if (isFalling) {
        ctx.strokeStyle = 'rgba(226, 232, 240, 0.78)';
        ctx.lineWidth = 2.2;
        [[-38, -36, -48, -56], [-8, -42, -14, -64], [24, -34, 22, -54]].forEach(([x1, y1, x2, y2]) => {
            ctx.beginPath();
            ctx.moveTo(x1, y1);
            ctx.lineTo(x2, y2);
            ctx.stroke();
        });
    }

    // Ombre portée douce sur l'épaule gauche
    if (!isFalling) {
        ctx.fillStyle = 'rgba(15, 23, 42, 0.32)';
        ctx.beginPath();
        ctx.ellipse(-20, 24, 50, 12, 0.22, 0, Math.PI * 2);
        ctx.fill();
    }

    // 1. Queue effilée en peluche recourbée (forme pleine Bézier + bandes turquoise)
    const tailWave = Math.sin(t * 2.8) * 3.2;
    const traceHudTail = () => {
        ctx.beginPath();
        ctx.moveTo(-54, 5);
        ctx.bezierCurveTo(-72, 2, -85, -8 + tailWave * 0.7, -86, -22 + tailWave);
        ctx.bezierCurveTo(-86, -28 + tailWave, -77, -27 + tailWave, -76, -18 + tailWave * 0.8);
        ctx.bezierCurveTo(-74, -8 + tailWave * 0.4, -62, 16, -48, 22);
        ctx.closePath();
    };

    ctx.save();
    traceHudTail();
    const tailGrad = ctx.createLinearGradient(-86, -24, -48, 22);
    tailGrad.addColorStop(0, '#4ade80');
    tailGrad.addColorStop(0.6, '#16a34a');
    tailGrad.addColorStop(1, '#047857');
    ctx.fillStyle = tailGrad;
    ctx.fill();
    ctx.clip();

    ctx.fillStyle = '#14b8a6';
    ctx.beginPath();
    ctx.ellipse(-70, 3 + tailWave * 0.3, 6, 12, -0.45, 0, Math.PI * 2);
    ctx.fill();
    ctx.fillStyle = '#2dd4bf';
    ctx.beginPath();
    ctx.ellipse(-81, -13 + tailWave * 0.8, 5, 7, 0.25, 0, Math.PI * 2);
    ctx.fill();
    ctx.restore();

    ctx.strokeStyle = '#0f172a';
    ctx.lineWidth = 2.4;
    traceHudTail();
    ctx.stroke();

    // 2. Patte arrière agrippant l'épaule
    const legKick = isFalling ? -8 : 0;
    drawGeckoLimb(
        ctx,
        [-46, 21, -55, 29 + legKick, -52, 36 + legKick],
        [[-57, 36 + legKick], [-52, 39 + legKick], [-47, 37 + legKick]],
        6.0,
        2.7
    );

    // 3. Corps organique lesté épousant l'épaule (ventre côtelé + losanges turquoise + coutures)
    const traceHudBody = () => {
        ctx.beginPath();
        ctx.moveTo(-56, 10);
        ctx.bezierCurveTo(-40, -5, -14, -5, 6, 4);
        ctx.bezierCurveTo(14, 9, 14, 24, 3, 29);
        ctx.bezierCurveTo(-15, 34, -40, 32, -55, 22);
        ctx.bezierCurveTo(-61, 18, -61, 13, -56, 10);
        ctx.closePath();
    };

    ctx.save();
    traceHudBody();
    const bodyGrad = ctx.createLinearGradient(-34, -5, -14, 34);
    bodyGrad.addColorStop(0, '#4ade80');
    bodyGrad.addColorStop(0.55, '#16a34a');
    bodyGrad.addColorStop(1, '#047857');
    ctx.fillStyle = bodyGrad;
    ctx.fill();
    ctx.clip();

    // Ventre vert menthe clair + plis doux
    ctx.fillStyle = '#bbf7d0';
    ctx.beginPath();
    ctx.ellipse(-25, 30, 38, 9.5, 0.14, 0, Math.PI * 2);
    ctx.fill();

    ctx.strokeStyle = 'rgba(5, 150, 105, 0.32)';
    ctx.lineWidth = 1.4;
    [[-40, 26], [-26, 27], [-12, 27]].forEach(([rx, ry]) => {
        ctx.beginPath();
        ctx.moveTo(rx, ry);
        ctx.lineTo(rx - 2, ry + 6);
        ctx.stroke();
    });

    // 3 poches lestées en losanges turquoise & pastilles citron
    [[-43, 10, 0.10], [-25, 11, 0.18], [-7, 15, 0.28]].forEach(([bx, by, ba]) => {
        ctx.save();
        ctx.translate(bx, by);
        ctx.rotate(ba);
        ctx.fillStyle = '#14b8a6';
        ctx.beginPath();
        ctx.moveTo(0, -14);
        ctx.lineTo(6.5, 0);
        ctx.lineTo(0, 14);
        ctx.lineTo(-6.5, 0);
        ctx.closePath();
        ctx.fill();

        ctx.fillStyle = '#a3e635';
        ctx.beginPath();
        ctx.arc(0, 0, 2.3, 0, Math.PI * 2);
        ctx.fill();
        ctx.restore();
    });

    // Reflet dorsal soyeux & couture de peluche
    ctx.strokeStyle = 'rgba(220, 252, 231, 0.42)';
    ctx.lineWidth = 2.6;
    ctx.beginPath();
    ctx.moveTo(-48, 7);
    ctx.quadraticCurveTo(-22, -2, 2, 6);
    ctx.stroke();

    ctx.strokeStyle = 'rgba(15, 23, 42, 0.35)';
    ctx.lineWidth = 1.4;
    ctx.setLineDash([4, 3]);
    ctx.beginPath();
    ctx.moveTo(-53, 18);
    ctx.quadraticCurveTo(-24, 26, 5, 23);
    ctx.stroke();
    ctx.restore();

    ctx.strokeStyle = '#0f172a';
    ctx.lineWidth = 2.6;
    traceHudBody();
    ctx.stroke();

    // 4. Crêtes dorsales arrondies
    drawGeckoCrests(ctx, [
        [-40, -1.5, -0.22, 4.4, 3.3],
        [-25, -3.5, -0.02, 4.9, 3.7],
        [-10, -1.5, 0.20, 4.5, 3.4],
        [3, 3.0, 0.42, 3.8, 2.8]
    ]);

    // 5. Patte avant avec 4 doigts collants agrippant l'épaule
    const pawSlide = isSlipping ? slipT * 6 : 0;
    const pawFall = isFalling ? -10 : 0;
    drawGeckoLimb(
        ctx,
        [0, 16, 10 + pawSlide * 0.5, 23 + pawFall * 0.5, 18 + pawSlide, 30 + pawSlide + pawFall],
        [
            [11 + pawSlide, 31 + pawSlide + pawFall],
            [16 + pawSlide, 34 + pawSlide + pawFall],
            [22 + pawSlide, 33 + pawSlide + pawFall],
            [25 + pawSlide, 29 + pawSlide + pawFall]
        ],
        6.6,
        2.8
    );

    // 6. Tête sculptée 3/4 expressive + joues roses + clignement / langue / sueur
    const traceHudHead = () => {
        ctx.beginPath();
        ctx.moveTo(4, -2);
        ctx.bezierCurveTo(6, -15, 19, -20, 31, -14);
        ctx.bezierCurveTo(39, -10, 41, -1, 35, 6);
        ctx.bezierCurveTo(28, 13, 13, 13, 6, 7);
        ctx.closePath();
    };

    const headGrad = ctx.createLinearGradient(5, -18, 38, 12);
    headGrad.addColorStop(0, '#4ade80');
    headGrad.addColorStop(0.65, '#22c55e');
    headGrad.addColorStop(1, '#15803d');
    ctx.fillStyle = headGrad;
    ctx.strokeStyle = '#0f172a';
    ctx.lineWidth = 2.5;
    traceHudHead();
    ctx.fill();
    ctx.stroke();

    // Joue rose douce + petite narine
    ctx.fillStyle = 'rgba(244, 114, 182, 0.62)';
    ctx.beginPath();
    ctx.ellipse(21, 3.5, 4.6, 2.7, 0, 0, Math.PI * 2);
    ctx.fill();

    ctx.fillStyle = '#064e3b';
    ctx.beginPath();
    ctx.arc(34.5, -5.5, 1.3, 0, Math.PI * 2);
    ctx.fill();

    // Yeux expressifs à iris émeraude/ambre
    const isBlinking = !isSlipping && !isFalling && (t % 3.4) < 0.12;
    const isPanicked = isSlipping || isFalling;
    drawGeckoEye(ctx, 14.5, -8.8, isPanicked ? 5.2 : 4.7, { isBlinking, isPanicked, lookX: 0.22 });
    drawGeckoEye(ctx, 27.0, -7.8, isPanicked ? 5.2 : 4.7, { isBlinking, isPanicked, lookX: 0.22 });

    // Sourcils inquiets si en train de glisser
    if (isSlipping) {
        ctx.strokeStyle = '#064e3b';
        ctx.lineWidth = 1.8;
        ctx.beginPath();
        ctx.moveTo(10, -16);
        ctx.lineTo(18, -14.5);
        ctx.moveTo(24, -14.5);
        ctx.lineTo(31, -16);
        ctx.stroke();
    }

    // Bouche (sourire + petit bout de langue rose occasionnel vs 'o' surpris)
    if (isPanicked) {
        ctx.fillStyle = '#7f1d1d';
        ctx.strokeStyle = '#0f172a';
        ctx.lineWidth = 1.4;
        ctx.beginPath();
        ctx.ellipse(30, 3.5, 3.3, 4.1, 0, 0, Math.PI * 2);
        ctx.fill();
        ctx.stroke();

        if (isSlipping) {
            ctx.fillStyle = '#38bdf8';
            ctx.strokeStyle = '#0f172a';
            ctx.lineWidth = 1.3;
            ctx.beginPath();
            ctx.moveTo(43, -18);
            ctx.quadraticCurveTo(48, -10, 43, -7);
            ctx.quadraticCurveTo(38, -10, 43, -18);
            ctx.fill();
            ctx.stroke();

            ctx.font = 'bold 13px monospace';
            ctx.textAlign = 'center';
            ctx.fillStyle = '#facc15';
            ctx.fillText('!', 22, -23);
        }
    } else {
        ctx.strokeStyle = '#064e3b';
        ctx.lineWidth = 1.8;
        ctx.beginPath();
        ctx.arc(27, -0.5, 6.4, 0.10 * Math.PI, 0.72 * Math.PI);
        ctx.stroke();

        // Petit bout de langue rose mignon de temps en temps
        if ((t % 4.6) < 0.22) {
            ctx.fillStyle = '#fb7185';
            ctx.strokeStyle = '#0f172a';
            ctx.lineWidth = 1.2;
            ctx.beginPath();
            ctx.ellipse(33.5, 5.0, 3.2, 2.2, 0.45, 0, Math.PI * 2);
            ctx.fill();
            ctx.stroke();
        }

        // Petites étincelles apaisantes flottantes
        for (let s = 0; s < 3; s++) {
            const sp = (t * 0.9 + s * 0.33) % 1;
            const sx = -20 + s * 22 + Math.sin(t * 2.5 + s) * 4;
            const sy = -18 - sp * 16;
            ctx.fillStyle = `rgba(103, 232, 249, ${((1 - sp) * 0.75).toFixed(2)})`;
            ctx.beginPath();
            ctx.arc(sx, sy, 2.2 - sp * 1.1, 0, Math.PI * 2);
            ctx.fill();
        }
    }

    // Jauge diégétique d'équilibre (5.0s -> 0s) avec temps précis sous le lézard
    if (st.lizardEquipped) {
        const ratio = Math.max(0, Math.min(1, rem / LIZARD_DURATION));
        const barX = -24;
        const barY = 38;
        const barW = 72;
        const barH = 9;
        ctx.fillStyle = 'rgba(15, 23, 42, 0.88)';
        ctx.strokeStyle = isSlipping ? '#facc15' : '#4ade80';
        ctx.lineWidth = 1.5;
        ctx.beginPath();
        ctx.roundRect(barX, barY, barW, barH, 4.5);
        ctx.fill();
        ctx.stroke();

        ctx.fillStyle = rem <= 1.5 ? '#f59e0b' : '#22c55e';
        if (ratio > 0) {
            ctx.beginPath();
            ctx.roundRect(barX + 1.5, barY + 1.5, Math.max(3, (barW - 3) * ratio), barH - 3, 3);
            ctx.fill();
        }

        ctx.font = 'bold 8.5px monospace';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillStyle = '#ffffff';
        ctx.fillText(`${rem.toFixed(1)}s`, barX + barW * 0.5, barY + barH * 0.52);
    }

    ctx.restore();
}


function renderClassroomBackdrop(c, w, h, horizonY, heatTint, blueProx) {
    let ceilTop = heatTint > 0 ? lerpHexColor('#ebe7de', '#7f1d1d', heatTint) : '#ebe7de';
    let ceilBot = heatTint > 0 ? lerpHexColor('#d2ccc0', '#451a14', heatTint) : '#d2ccc0';
    if (blueProx > 0) {
        ceilTop = lerpHexColor(ceilTop, '#0b183d', blueProx);
        ceilBot = lerpHexColor(ceilBot, '#172554', blueProx);
    }
    const ceilGrad = c.createLinearGradient(0, 0, 0, Math.max(1, horizonY));
    ceilGrad.addColorStop(0, ceilTop);
    ceilGrad.addColorStop(1, ceilBot);
    c.fillStyle = ceilGrad;
    c.fillRect(0, 0, w, Math.max(0, Math.ceil(horizonY)));

    let floorTop = heatTint > 0 ? lerpHexColor('#c8bca8', '#4a2511', heatTint) : '#c8bca8';
    let floorBot = heatTint > 0 ? lerpHexColor('#dfd6c5', '#7c2d12', heatTint) : '#dfd6c5';
    if (blueProx > 0) {
        floorTop = lerpHexColor(floorTop, '#0d1b3e', blueProx);
        floorBot = lerpHexColor(floorBot, '#1e3a8a', blueProx);
    }
    const floorGrad = c.createLinearGradient(0, horizonY, 0, h);
    floorGrad.addColorStop(0, floorTop);
    floorGrad.addColorStop(1, floorBot);
    c.fillStyle = floorGrad;
    c.fillRect(0, Math.max(0, Math.floor(horizonY)), w, h - Math.max(0, Math.floor(horizonY)));
}

function renderClassroomFloorDecals(c, horizonY, heatTint, blueProx) {
    // Quadrillage discret du linoléum en perspective (toutes les 2 cases)
    for (let r = 2; r <= 14; r += 2) {
        drawWorldSegment(r, 1, r, 15, 0.0, 'rgba(92, 78, 60, 0.12)', 1);
    }
    for (let cCol = 3; cCol <= 13; cCol += 2) {
        drawWorldSegment(1, cCol, 15, cCol, 0.0, 'rgba(92, 78, 60, 0.12)', 1);
    }

    // Tapis de lecture du Coin Calme (lignes 7.2..10.2, colonnes 12.6..14.8)
    drawWorldQuad(7.2, 12.6, 10.2, 14.8, 0.0, '#38bdf8', '#0284c7', 2);
    drawWorldQuad(7.55, 12.95, 9.85, 14.45, 0.0, '#e0f2fe', '#7dd3fc', 1);

    // 6 néons lumineux au plafond (3 rangées x 2 colonnes)
    const lightRows = [[2.4, 3.8], [7.0, 8.4], [11.5, 12.9]];
    const lightCols = [[3.0, 5.2], [9.8, 12.0]];
    let neonFill = heatTint > 0.5 ? '#fed7aa' : '#fffbeb';
    if (blueProx > 0) {
        neonFill = lerpHexColor(neonFill, '#60a5fa', blueProx);
    }
    lightRows.forEach(([x1, x2]) => {
        lightCols.forEach(([y1, y2]) => {
            drawWorldQuad(x1, y1, x2, y2, 1.0, neonFill, '#94a3b8', 1.5);
        });
    });
}

function renderClassroomForegroundHUD(w, h) {
    const stState = gameState.stationState;
    if (stState.inTent) {
        drawTentInteriorOverlay(w, h);
    } else if (stState.onBike) {
        drawStationaryBikeHUD(w, h);
    } else if (stState.sensoryTimer > 0) {
        drawSensoryObjectHUD(w, h);
    } else if (stState.drinkingTimer > 0) {
        drawDrinkingBottleHUD(w, h);
    } else {
        drawWaterGunHUD(w, h);
    }

    if ((stState.lizardEquipped || stState.lizardFallAnim > 0) && !stState.inTent) {
        drawEquippedLizardHUD(w, h);
    }
}

function renderClassroomMiniMapBase(mCtx, mw, mh, tile) {
    // Sol clair de la classe + quadrillage discret
    mCtx.fillStyle = '#e7dfd1';
    mCtx.fillRect(0, 0, mw, mh);

    mCtx.strokeStyle = 'rgba(120, 100, 78, 0.16)';
    mCtx.lineWidth = 0.5;
    for (let i = 1; i < 16; i++) {
        mCtx.beginPath();
        mCtx.moveTo(i * tile, 0);
        mCtx.lineTo(i * tile, mh);
        mCtx.moveTo(0, i * tile);
        mCtx.lineTo(mw, i * tile);
        mCtx.stroke();
    }

    // Tapis du Coin Calme
    mCtx.fillStyle = '#7dd3fc';
    mCtx.strokeStyle = '#0284c7';
    mCtx.lineWidth = 1;
    mCtx.fillRect(12.6 * tile, 7.2 * tile, 2.2 * tile, 3.0 * tile);
    mCtx.strokeRect(12.6 * tile, 7.2 * tile, 2.2 * tile, 3.0 * tile);

    const wallColors = {
        1: '#a8a29e',
        2: '#15803d', 3: '#15803d', 13: '#15803d', 14: '#15803d', 4: '#15803d',
        5: '#38bdf8',
        6: '#d97706',
        7: '#b45309',
        8: '#06b6d4',
        9: '#7c2d12',
        10: '#475569',
        11: '#ca8a04',
        12: '#854d0e'
    };

    const deskColors = {
        20: '#d9a76a',
        21: '#854d0e',
        22: '#64748b',
        23: '#0284c7'
    };

    // Murs et mobilier de la classe
    for (let r = 0; r < 16; r++) {
        for (let c = 0; c < 16; c++) {
            const cell = WORLD_MAP[r][c];
            if (cell > 0 && cell < 20) {
                mCtx.fillStyle = wallColors[cell] || '#78716c';
                mCtx.fillRect(c * tile, r * tile, tile, tile);
                if (cell === 2 || cell === 3 || cell === 13 || cell === 14 || cell === 4) {
                    mCtx.fillStyle = '#f8fafc';
                    mCtx.fillRect(c * tile, (r + 1) * tile - 1.5, tile, 1.5);
                }
            } else if (cell >= 20) {
                mCtx.fillStyle = deskColors[cell] || '#b47b44';
                mCtx.fillRect(c * tile + 1, r * tile + 1, tile - 2, tile - 2);
                mCtx.strokeStyle = '#451a03';
                mCtx.lineWidth = 0.6;
                mCtx.strokeRect(c * tile + 1, r * tile + 1, tile - 2, tile - 2);
            }
        }
    }

    // Porte battante 3D en temps réel (Row 0, Col 14)
    const classOpen = (gameState.stationState && gameState.stationState.classDoorOpen) || 0;
    const ca = classOpen * (78 * Math.PI / 180);
    mCtx.strokeStyle = '#d97706';
    mCtx.lineWidth = Math.max(1.5, tile * 0.22);
    mCtx.beginPath();
    mCtx.moveTo(14.07 * tile, 1.08 * tile);
    mCtx.lineTo((14.07 + Math.cos(ca) * 0.86) * tile, (1.08 + Math.sin(ca) * 0.86) * tile);
    mCtx.stroke();

    // Marqueurs des 5 moyens externes de la classe + Sortie après victoire + Signe Play
    CLASSROOM_STATIONS.forEach((stObj) => {
        if (stObj.id === 'water_gun_pickup' && (gameState.hasWaterGun || gameState.currentRound !== 1)) return;
        if (stObj.id === 'level_exit_door' && !gameState.levelCleared) return;
        if (stObj.id === 'replay_level_sign' && !gameState.levelReplayIdle) return;
        if (stObj.id === 'weighted_lizard' && gameState.stationState.lizardEquipped) return;
        const sx = stObj.y * tile;
        const sy = stObj.x * tile;
        mCtx.save();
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
        } else if (stObj.id === 'level_exit_door') {
            const pulseR = 5.5 + Math.sin(performance.now() * 0.01) * 1.8;
            mCtx.strokeStyle = 'rgba(74, 222, 128, 0.95)';
            mCtx.lineWidth = 1.6;
            mCtx.beginPath();
            mCtx.arc(sx, sy, pulseR, 0, Math.PI * 2);
            mCtx.stroke();
            mCtx.fillStyle = '#4ade80';
            mCtx.strokeStyle = '#ffffff';
            mCtx.lineWidth = 1.0;
            mCtx.beginPath();
            mCtx.arc(sx, sy, 3.6, 0, Math.PI * 2);
            mCtx.fill();
            mCtx.stroke();
        } else if (stObj.id === 'calm_tent') {
            mCtx.fillStyle = '#06b6d4';
            mCtx.strokeStyle = '#ffffff';
            mCtx.lineWidth = 0.9;
            mCtx.beginPath();
            mCtx.moveTo(sx, sy - 4);
            mCtx.lineTo(sx + 3.8, sy + 3);
            mCtx.lineTo(sx - 3.8, sy + 3);
            mCtx.closePath();
            mCtx.fill();
            mCtx.stroke();
        } else if (stObj.id === 'stationary_bike') {
            mCtx.fillStyle = '#ef4444';
            mCtx.strokeStyle = '#111827';
            mCtx.lineWidth = 1;
            mCtx.beginPath();
            mCtx.moveTo(sx, sy - 4);
            mCtx.lineTo(sx + 4, sy);
            mCtx.lineTo(sx, sy + 4);
            mCtx.lineTo(sx - 4, sy);
            mCtx.closePath();
            mCtx.fill();
            mCtx.stroke();
        } else {
            if (stObj.id === 'weighted_lizard') {
                const isDroppedAway = Math.hypot(stObj.x - LIZARD_HOME_POS.x, stObj.y - LIZARD_HOME_POS.y) >= 0.35;
                if (isDroppedAway) {
                    const pulseR = 4.6 + Math.sin(performance.now() * 0.008) * 1.4;
                    mCtx.strokeStyle = 'rgba(34, 197, 94, 0.85)';
                    mCtx.lineWidth = 1.2;
                    mCtx.beginPath();
                    mCtx.arc(sx, sy, pulseR, 0, Math.PI * 2);
                    mCtx.stroke();
                }
            }
            mCtx.fillStyle = stObj.mapColor;
            mCtx.strokeStyle = stObj.id === 'water_bottles' ? '#ffffff' : '#0f172a';
            mCtx.lineWidth = 0.9;
            mCtx.beginPath();
            mCtx.arc(sx, sy, 3.1, 0, Math.PI * 2);
            mCtx.fill();
            mCtx.stroke();
        }
        mCtx.restore();
    });
}

function buildClassroomDoorBoxes() {
    const dtex = LEVELS[1] && LEVELS[1].doorTextures;
    if (!dtex) return [];
    return [
        // Linteau supérieur « 104 · SORTIE » devant la porte (Row 0, Col 14)
        {
            minX: 1.0, maxX: 1.16, minY: 14.0, maxY: 15.0,
            minZ: 0.76, height: 1.0, noCollision: true,
            topColor: '#78350f', rimColor: '#451a03',
            texture: dtex.classTransomInt,
            sideTextures: {
                south: dtex.classTransomInt,
                north: dtex.classTransomInt,
                east: dtex.classJambTex,
                west: dtex.classJambTex
            }
        },
        // Montant gauche en chêne
        {
            minX: 1.0, maxX: 1.16, minY: 14.0, maxY: 14.07,
            height: 1.0, noCollision: true,
            topColor: '#78350f', rimColor: '#451a03',
            texture: dtex.classJambTex
        },
        // Montant droit en chêne
        {
            minX: 1.0, maxX: 1.16, minY: 14.93, maxY: 15.0,
            height: 1.0, noCollision: true,
            topColor: '#78350f', rimColor: '#451a03',
            texture: dtex.classJambTex
        }
    ];
}

function buildClassroomSwingingDoors() {
    const dtex = LEVELS[1] && LEVELS[1].doorTextures;
    if (!dtex) return [];
    const open = (gameState.stationState && gameState.stationState.classDoorOpen) || 0;
    const a = open * (78 * Math.PI / 180);
    return [
        {
            x1: 1.08, y1: 14.07,
            x2: 1.08 + Math.sin(a) * 0.86, y2: 14.07 + Math.cos(a) * 0.86,
            height: 0.76,
            frontTex: dtex.classDoorBack,
            backTex: dtex.classDoorFront,
            rimColor: '#451a03',
            shadeSide: open > 0.4
        }
    ];
}

function updateClassroomStations(dt) {
    const st = gameState.stationState;
    // Animation de la vraie porte battante 3D de la classe (Row 0, Col 14) : fermée pendant le combat, ouverte dès la victoire
    const nearClassDoor = Boolean(gameState.levelCleared);
    const targetDoorOpen = nearClassDoor ? 1.0 : 0.0;
    const curDoorOpen = st.classDoorOpen || 0;
    if (nearClassDoor && curDoorOpen < 0.15 && !st.classDoorSoundPlayed) {
        st.classDoorSoundPlayed = true;
        sfx.playSensoryPop();
    } else if (!nearClassDoor && curDoorOpen < 0.15) {
        st.classDoorSoundPlayed = false;
    }
    const doorRate = targetDoorOpen > curDoorOpen ? 4.5 : 2.2;
    st.classDoorOpen = curDoorOpen + (targetDoorOpen - curDoorOpen) * Math.min(1, dt * doorRate);
    if (gameState.levelCleared && gameState.exitDoorGraceTimer <= 0 && Math.hypot(gameState.player.x - 1.35, gameState.player.y - 14.5) < 0.78) {
        exitClearedLevelToHub();
        return;
    }
    if (gameState.activeLevelId === 1 && gameState.currentRound === 1 && !gameState.hasWaterGun) {
        const gunSt = CLASSROOM_STATIONS.find(s => s.id === 'water_gun_pickup');
        if (gunSt && Math.hypot(gunSt.x - gameState.player.x, gunSt.y - gameState.player.y) < 1.15) {
            pickupWaterGun();
        }
    }
    if (st.waterCooldown > 0) st.waterCooldown = Math.max(0, st.waterCooldown - dt);
    if (st.drinkingTimer > 0) st.drinkingTimer = Math.max(0, st.drinkingTimer - dt);
    if (st.tentCooldown > 0) st.tentCooldown = Math.max(0, st.tentCooldown - dt);
    if (st.sensoryCooldown > 0) st.sensoryCooldown = Math.max(0, st.sensoryCooldown - dt);
    if (st.lizardPickupCooldown > 0) st.lizardPickupCooldown = Math.max(0, st.lizardPickupCooldown - dt);
    if (st.lizardFallAnim > 0) st.lizardFallAnim = Math.max(0, st.lizardFallAnim - dt);
    if (st.lockedMoveHintCooldown > 0) st.lockedMoveHintCooldown = Math.max(0, st.lockedMoveHintCooldown - dt);

    if (st.inTent) {
        st.tentTimer -= dt;
        applyContinuousCooling(14.0 * dt);
        if (st.tentTimer <= 0) {
            exitCalmTent();
        }
    }

    if (st.onBike) {
        st.bikePedalPhase += dt * 11;
        applyContinuousCooling(12.0 * dt);
    }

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
}

function resetClassroomStations() {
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
        lockedMoveHintCooldown: 0,
        classDoorOpen: 0,
        classDoorSoundPlayed: false
    };
    const lizardStation = CLASSROOM_STATIONS.find(s => s.id === 'weighted_lizard');
    if (lizardStation) {
        lizardStation.x = LIZARD_HOME_POS.x;
        lizardStation.y = LIZARD_HOME_POS.y;
    }
}
