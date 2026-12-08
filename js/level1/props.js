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
    if (station.id === 'water_bottles') {
        return st.waterCooldown > 0
            ? `⏳ 💧 Eau (${Math.ceil(st.waterCooldown)}s)`
            : '[E] 💧 Boire une gorgée';
    }
    if (station.id === 'calm_tent') {
        return st.tentCooldown > 0
            ? `⏳ ⛺ Tente (${Math.ceil(st.tentCooldown)}s)`
            : '[E] ⛺ Entrer dans la tente';
    }
    if (station.id === 'stationary_bike') {
        return '[E] 🚲 Pédaler (vélo rouge)';
    }
    if (station.id === 'sensory_bin') {
        const rem = Math.max(st.sensoryTimer, st.sensoryCooldown);
        return rem > 0
            ? `⏳ 🧸 Sensoriel (${Math.ceil(rem)}s)`
            : '[E] 🧸 Prendre objet sensoriel';
    }
    if (station.id === 'weighted_lizard') {
        const isAtHome = Math.hypot(station.x - LIZARD_HOME_POS.x, station.y - LIZARD_HOME_POS.y) < 0.35;
        return isAtHome
            ? '[E] 🦎 Prendre lézard lourd'
            : '[E] 🦎 Ramasser lézard lourd';
    }
    return `[E] ${station.emoji} ${station.shortName}`;
}

function exitCalmTent() {
    const st = gameState.stationState;
    if (!st.inTent) return;
    st.inTent = false;
    st.tentTimer = 0;
    st.tentCooldown = 15.0;
    if (canWalkTo(8.6, 13.25)) {
        gameState.player.x = 8.6;
        gameState.player.y = 13.25;
    }
    showArenaToast('⛺ Sortie de la tente');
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
    showArenaToast('🚲 Descente du vélo');
    updateHUD();
}

window.dropWeightedLizard = function(autoFell = false) {
    const st = gameState.stationState;
    if (!st.lizardEquipped) return;
    const dropPos = findLizardDropPosition();
    const lizardStation = CLASSROOM_STATIONS.find(s => s.id === 'weighted_lizard');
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
        showArenaToast('🦎 Plouf ! Le lézard a glissé par terre');
    } else {
        st.lizardFallTotal = 0.35;
        st.lizardFallAnim = 0.35;
        sfx.playLizardEquip();
        showArenaToast('🦎 Lézard posé par terre');
    }
    updateHUD();
};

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

    if (nearest.id === 'water_bottles') {
        if (st.waterCooldown > 0) {
            sfx.playDenied();
            showArenaToast(`⏳ Eau prête dans ${Math.ceil(st.waterCooldown)}s`);
            return;
        }
        st.waterCooldown = 8.0;
        st.drinkingTimer = 1.4;
        gameState.toolsUsedCount++;
        sfx.playDrinkWater();
        coolDownWater(18, '💧 Eau fraîche -18%');
    } else if (nearest.id === 'calm_tent') {
        if (st.tentCooldown > 0) {
            sfx.playDenied();
            showArenaToast(`⏳ Tente prête dans ${Math.ceil(st.tentCooldown)}s`);
            return;
        }
        st.inTent = true;
        st.tentTimer = 6.0;
        st.sensoryTimer = 0;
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
        showArenaToast('⛺ Réfugié dans la tente (immobile)');
        updateHUD();
    } else if (nearest.id === 'stationary_bike') {
        st.onBike = true;
        st.sensoryTimer = 0;
        if (canWalkTo(8.5, 1.65)) {
            gameState.player.x = 8.5;
            gameState.player.y = 1.65;
        }
        setPlayerFacing(0, 1);
        st.lockedMoveHintCooldown = 0.4;
        gameState.keys.shoot = false;
        gameState.toolsUsedCount++;
        sfx.playBikeMount();
        showArenaToast('🚲 Tu pédales ! Immobile — surveille les monstres');
        updateHUD();
    } else if (nearest.id === 'sensory_bin') {
        if (st.sensoryTimer > 0 || st.sensoryCooldown > 0) {
            sfx.playDenied();
            showArenaToast(`⏳ Objet sensoriel dans ${Math.ceil(Math.max(st.sensoryTimer, st.sensoryCooldown))}s`);
            return;
        }
        st.sensoryTimer = 4.0;
        st.sensoryCooldown = 9.0;
        gameState.keys.shoot = false;
        gameState.toolsUsedCount++;
        sfx.playSensoryPop();
        showArenaToast('🧸 Objet sensoriel (fusil bloqué 4s)');
        updateHUD();
    } else if (nearest.id === 'weighted_lizard') {
        if (st.lizardPickupCooldown > 0) return;
        if (!st.lizardEquipped) {
            st.lizardEquipped = true;
            st.lizardTimer = LIZARD_DURATION;
            st.lizardFallAnim = 0;
            gameState.toolsUsedCount++;
            sfx.playLizardEquip();
            showArenaToast('🦎 Lézard sur tes épaules (5s)');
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

function drawClassroomProp(ctx, propId, phase, ent = null) {
    ctx.save();
    ctx.lineJoin = 'round';
    ctx.lineCap = 'round';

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
            ctx.fillStyle = col;
            ctx.beginPath();
            ctx.roundRect(bx - 5, 10 - h, 10, h, 3);
            ctx.fill();
            ctx.stroke();
            ctx.fillStyle = '#0f172a';
            ctx.fillRect(bx - 3, 10 - h - 4, 6, 4);
            ctx.fillStyle = 'rgba(255,255,255,0.45)';
            ctx.fillRect(bx - 2, 10 - h + 4, 2, h - 8);
        });
    } else if (propId === 'calm_tent') {
        // Tente du Coin Calme (se reconstruit progressivement pendant les 15s de cooldown)
        const cd = gameState.stationState.tentCooldown || 0;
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
        // Bac d'objets sensoriels
        ctx.fillStyle = 'rgba(0,0,0,0.22)';
        ctx.beginPath();
        ctx.ellipse(0, 47, 30, 5, 0, 0, Math.PI * 2);
        ctx.fill();

        ctx.strokeStyle = '#0f172a';
        ctx.lineWidth = 2.4;

        // Objets sensoriels qui dépassent du bac
        ctx.fillStyle = '#ef4444'; // Balle anti-stress
        ctx.beginPath();
        ctx.arc(-15, 6, 11, 0, Math.PI * 2);
        ctx.fill();
        ctx.stroke();

        ctx.fillStyle = '#a855f7'; // Pop-it / fidget
        ctx.beginPath();
        ctx.roundRect(-2, -6, 18, 22, 5);
        ctx.fill();
        ctx.stroke();
        ctx.fillStyle = '#facc15';
        ctx.beginPath();
        ctx.arc(7, 2, 3, 0, Math.PI * 2);
        ctx.fill();

        ctx.fillStyle = '#22c55e'; // Anneau sensoriel
        ctx.beginPath();
        ctx.arc(19, 8, 9, 0, Math.PI * 2);
        ctx.fill();
        ctx.stroke();

        // Bac bleu à bord jaune
        ctx.fillStyle = '#2563eb';
        ctx.beginPath();
        ctx.moveTo(-28, 12);
        ctx.lineTo(28, 12);
        ctx.lineTo(22, 47);
        ctx.lineTo(-22, 47);
        ctx.closePath();
        ctx.fill();
        ctx.stroke();

        ctx.fillStyle = '#facc15';
        ctx.fillRect(-31, 8, 62, 7);
        ctx.strokeRect(-31, 8, 62, 7);
    } else if (propId === 'weighted_lizard') {
        // Lézard lourd en peluche lestée (sur coussin bleu au Coin Calme, ou à même le sol s'il est tombé)
        const isAtHome = !ent || Math.hypot(ent.x - LIZARD_HOME_POS.x, ent.y - LIZARD_HOME_POS.y) < 0.35;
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
    ctx.fillText(`⛺ COIN CALME — ${st.tentTimer.toFixed(1)}s`, w * 0.5, h * 0.76 + 4);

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

function drawSensoryObjectHUD(w, h) {
    const st = gameState.stationState;
    const t = performance.now() * 0.008;
    const squishX = 1 + Math.sin(t) * 0.12;
    const squishY = 1 - Math.sin(t) * 0.1;
    const cx = w * 0.5;
    const cy = h * 0.77;

    ctx.save();
    // Main qui tient et presse l'objet sensoriel
    ctx.fillStyle = '#fdba74';
    ctx.strokeStyle = '#0f172a';
    ctx.lineWidth = 3;
    ctx.beginPath();
    ctx.roundRect(cx - 34, cy + 10, 68, 70, 14);
    ctx.fill();
    ctx.stroke();

    // Balle anti-stress / fidget colorée au centre
    ctx.save();
    ctx.translate(cx, cy);
    ctx.scale(squishX, squishY);
    ctx.fillStyle = '#f43f5e';
    ctx.beginPath();
    ctx.arc(0, 0, 28, 0, Math.PI * 2);
    ctx.fill();
    ctx.stroke();

    // Pastilles colorées façon Pop-it
    const dots = [
        { dx: -10, dy: -7, col: '#facc15' },
        { dx: 10, dy: -7, col: '#22d3ee' },
        { dx: 0, dy: 9, col: '#4ade80' }
    ];
    dots.forEach(({ dx, dy, col }) => {
        ctx.fillStyle = col;
        ctx.beginPath();
        ctx.arc(dx, dy, 6, 0, Math.PI * 2);
        ctx.fill();
    });
    ctx.restore();

    // Arc de progression du temps restant
    const ratio = Math.max(0, Math.min(1, st.sensoryTimer / 4.0));
    ctx.strokeStyle = '#fde047';
    ctx.lineWidth = 4;
    ctx.beginPath();
    ctx.arc(cx, cy, 38, -Math.PI * 0.5, -Math.PI * 0.5 + Math.PI * 2 * ratio);
    ctx.stroke();

    ctx.restore();
}

function drawDrinkingBottleHUD(w, h) {
    const cx = w * 0.58;
    const cy = h * 0.76;
    const t = performance.now() * 0.01;
    ctx.save();
    ctx.translate(cx, cy);
    ctx.rotate(-0.45 + Math.sin(t) * 0.05);

    ctx.fillStyle = '#38bdf8';
    ctx.strokeStyle = '#0f172a';
    ctx.lineWidth = 3;
    ctx.beginPath();
    ctx.roundRect(-18, -32, 36, 66, 8);
    ctx.fill();
    ctx.stroke();

    ctx.fillStyle = '#0f172a';
    ctx.fillRect(-10, -42, 20, 10);
    ctx.fillStyle = 'rgba(255,255,255,0.5)';
    ctx.fillRect(-11, -22, 6, 44);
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

    // Marqueurs des 5 moyens externes de la classe
    CLASSROOM_STATIONS.forEach((stObj) => {
        if (stObj.id === 'weighted_lizard' && gameState.stationState.lizardEquipped) return;
        const sx = stObj.y * tile;
        const sy = stObj.x * tile;
        mCtx.save();
        if (stObj.id === 'calm_tent') {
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

function updateClassroomStations(dt) {
    const st = gameState.stationState;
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
        lockedMoveHintCooldown: 0
    };
    const lizardStation = CLASSROOM_STATIONS.find(s => s.id === 'weighted_lizard');
    if (lizardStation) {
        lizardStation.x = LIZARD_HOME_POS.x;
        lizardStation.y = LIZARD_HOME_POS.y;
    }
}
