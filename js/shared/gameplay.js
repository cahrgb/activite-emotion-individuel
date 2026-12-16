// Vérifie si une case (x, y) avec marge de collision est libre (aucun mur autour)
function canWalkTo(nx, ny, margin = 0.24) {
    const worldMap = getActiveMap();
    const maxR = worldMap.length - 1;
    const maxC = (worldMap[0] ? worldMap[0].length : 16) - 1;
    if (nx < 1 || nx >= maxR || ny < 1 || ny >= maxC) return false;
    const lvl = getActiveLevel();
    if (lvl && typeof lvl.isBlockedByExtraBoxes === 'function' && lvl.isBlockedByExtraBoxes(nx, ny, margin)) {
        return false;
    }
    const checks = [
        [nx, ny],
        [nx - margin, ny - margin],
        [nx + margin, ny - margin],
        [nx - margin, ny + margin],
        [nx + margin, ny + margin]
    ];
    return checks.every(([cx, cy]) => {
        const mx = Math.floor(cx);
        const my = Math.floor(cy);
        if (worldMap[mx] === undefined || worldMap[mx][my] === undefined) return false;
        const cell = worldMap[mx][my];
        return cell === 0 || (lvl && typeof lvl.isWalkableTile === 'function' && lvl.isWalkableTile(cell));
    });
}

// Vérifie uniquement les murs pleine hauteur (laisse passer les ballons par-dessus bancs/tapis)
function isFullWallAt(nx, ny, margin = 0.14) {
    const worldMap = getActiveMap();
    const maxR = worldMap.length - 1;
    const maxC = (worldMap[0] ? worldMap[0].length : 16) - 1;
    if (nx < 1 || nx >= maxR || ny < 1 || ny >= maxC) return true;
    const lvl = getActiveLevel();
    if (lvl && typeof lvl.isBlockedByExtraBoxes === 'function' && lvl.isBlockedByExtraBoxes(nx, ny, margin, true)) {
        return true;
    }
    const checks = [
        [nx, ny],
        [nx - margin, ny - margin],
        [nx + margin, ny - margin],
        [nx - margin, ny + margin],
        [nx + margin, ny + margin]
    ];
    return checks.some(([cx, cy]) => {
        const mx = Math.floor(cx);
        const my = Math.floor(cy);
        const cell = worldMap[mx] && worldMap[mx][my];
        if (cell !== undefined && lvl && typeof lvl.isWalkableTile === 'function' && lvl.isWalkableTile(cell)) {
            return false;
        }
        if (cell >= 20) {
            const deskCfg = typeof getActiveDeskConfig === 'function' ? getActiveDeskConfig() : null;
            const cfg = deskCfg && deskCfg[cell];
            if (cfg && cfg.height > 0.55) return true;
        }
        return cell === undefined || (cell > 0 && cell < 20);
    });
}

// Vérifie que le segment (x1,y1) -> (x2,y2) est entièrement marchable sans obstacle
function hasWalkablePath(x1, y1, x2, y2, margin = 0.32) {
    const dist = Math.hypot(x2 - x1, y2 - y1);
    if (dist < 0.05) return canWalkTo(x2, y2, margin);
    const steps = Math.max(2, Math.ceil(dist / 0.3));
    for (let i = 1; i <= steps; i++) {
        const t = i / steps;
        if (!canWalkTo(x1 + (x2 - x1) * t, y1 + (y2 - y1) * t, margin)) {
            return false;
        }
    }
    return true;
}

function getNearestStation() {
    return getActiveLevel().getNearestStation();
}

function getStationPromptLabel(station) {
    return getActiveLevel().getStationPromptLabel(station);
}

window.handleInteractAction = function() {
    return getActiveLevel().handleInteract();
};

// Choisit une destination de patrouille/vie autonome (loin de la zone calme s'il y en a une)
function pickEnemyWanderTarget(ent, forceLeaveTent = false) {
    const safeZone = getActiveLevel().safeZone;
    const homeX = ent.homeX ?? ent.x;
    const homeY = ent.homeY ?? ent.y;
    const distToHome = Math.hypot(homeX - ent.x, homeY - ent.y);
    const distToTentNow = safeZone ? Math.hypot(ent.x - safeZone.pos.x, ent.y - safeZone.pos.y) : Infinity;
    const avoidRad = safeZone ? safeZone.avoidRadius : 0;
    const needToReturn = forceLeaveTent || distToHome > 4.0 || (safeZone && distToTentNow < avoidRad);

    const clampCoord = (v) => Math.max(1.4, Math.min(14.6, v));
    const rawCandidates = [];

    for (let i = 0; i < 16; i++) {
        const angle = (Math.PI * 2 * i) / 16 + (Math.random() - 0.5) * 0.25;
        const radius = 1.4 + Math.random() * 2.8;
        rawCandidates.push({
            x: clampCoord(ent.x + Math.cos(angle) * radius),
            y: clampCoord(ent.y + Math.sin(angle) * radius)
        });
    }

    if (needToReturn) {
        rawCandidates.push({ x: clampCoord(homeX), y: clampCoord(homeY) });
    } else {
        for (let i = 0; i < 8; i++) {
            const angle = (Math.PI * 2 * i) / 8 + (Math.random() - 0.5) * 0.3;
            const radius = 0.8 + Math.random() * 2.6;
            rawCandidates.push({
                x: clampCoord(homeX + Math.cos(angle) * radius),
                y: clampCoord(homeY + Math.sin(angle) * radius)
            });
        }
    }

    const walkable = [];
    const valid = [];

    rawCandidates.forEach((cand) => {
        const stepDist = Math.hypot(cand.x - ent.x, cand.y - ent.y);
        if (stepDist < 0.7) return;
        if (!hasWalkablePath(ent.x, ent.y, cand.x, cand.y, 0.32)) return;

        const distTent = safeZone ? Math.hypot(cand.x - safeZone.pos.x, cand.y - safeZone.pos.y) : 99;
        const candDistHome = Math.hypot(cand.x - homeX, cand.y - homeY);
        walkable.push({ x: cand.x, y: cand.y, distTent, candDistHome });

        if (safeZone && distTent < avoidRad) return;
        if (!needToReturn && candDistHome > 4.2) return;

        const score = needToReturn
            ? candDistHome - Math.min(2.0, distTent * 0.25) + Math.random() * 0.6
            : Math.random() * 4.0 + candDistHome * 0.25;
        valid.push({ x: cand.x, y: cand.y, score });
    });

    if (valid.length > 0) {
        valid.sort((a, b) => a.score - b.score);
        ent.wanderTargetX = valid[0].x;
        ent.wanderTargetY = valid[0].y;
        return;
    }

    if (safeZone && distToTentNow < avoidRad && walkable.length > 0) {
        walkable.sort((a, b) => b.distTent - a.distTent);
        ent.wanderTargetX = walkable[0].x;
        ent.wanderTargetY = walkable[0].y;
        return;
    }

    ent.wanderTargetX = null;
    ent.wanderTargetY = null;
    ent.wanderWait = 0.6 + Math.random() * 0.8;
}

// Garantit qu'un monstre n'apparaît JAMAIS dans un mur, empilé sur un autre, ni à côté du joueur
function getSafeMapPosition(prefX, prefY, minPlayerDist = 5.5, minEntityDist = 1.4) {
    const p = gameState.player;
    const isFarFromEntities = (cx, cy) => gameState.entities.every(
        ent => ent.hp <= 0 || Math.hypot(cx - ent.x, cy - ent.y) >= minEntityDist
    );

    if (canWalkTo(prefX, prefY, 0.36) && Math.hypot(prefX - p.x, prefY - p.y) >= minPlayerDist && isFarFromEntities(prefX, prefY)) {
        return { x: prefX, y: prefY };
    }

    const playerSafeCandidates = [];
    const allWalkableCandidates = [];
    for (let r = 1; r < 15; r++) {
        for (let c = 1; c < 15; c++) {
            const cx = r + 0.5;
            const cy = c + 0.5;
            if (!canWalkTo(cx, cy, 0.36)) continue;
            const playerDist = Math.hypot(cx - p.x, cy - p.y);
            const cand = { x: cx, y: cy, dist: Math.hypot(cx - prefX, cy - prefY), playerDist };
            allWalkableCandidates.push(cand);
            if (playerDist >= minPlayerDist) {
                playerSafeCandidates.push(cand);
            }
        }
    }

    if (playerSafeCandidates.length > 0) {
        const spacedCandidates = playerSafeCandidates.filter(cand => isFarFromEntities(cand.x, cand.y));
        const pool = spacedCandidates.length > 0 ? spacedCandidates : playerSafeCandidates;
        pool.sort((a, b) => a.dist - b.dist);
        return { x: pool[0].x, y: pool[0].y };
    }

    // Fallback : choisir la case marchable la plus éloignée du joueur
    const spacedFallback = allWalkableCandidates.filter(cand => isFarFromEntities(cand.x, cand.y));
    const fallbackPool = spacedFallback.length > 0 ? spacedFallback : allWalkableCandidates;
    fallbackPool.sort((a, b) => b.playerDist - a.playerDist);
    return fallbackPool.length > 0 ? { x: fallbackPool[0].x, y: fallbackPool[0].y } : { x: 1.5, y: 7.5 };
}

function createBugEntity(template, safePos, stats, animOffset, isBossMinion = false) {
    const finalHp = Math.round(stats.hp * (template.hpMult || 1));
    const finalSpeed = stats.speed * (template.speedMult || 1);
    return {
        type: 'bug',
        x: safePos.x,
        y: safePos.y,
        homeX: safePos.x,
        homeY: safePos.y,
        hp: finalHp,
        maxHp: finalHp,
        damage: stats.damage,
        speed: finalSpeed,
        attackInterval: stats.attackInterval,
        attackCooldown: stats.initialCooldown,
        aggroRange: stats.aggroRange,
        deaggroRange: stats.deaggroRange || (stats.aggroRange + 1.6),
        alerted: false,
        provokedTimer: 0,
        wanderTargetX: null,
        wanderTargetY: null,
        wanderWait: 0.4 + Math.random() * 1.4,
        scale: template.scale || stats.scale,
        isBossMinion,
        scenarioData: template,
        spriteId: template.spriteId,
        animOffset,
        label: template.shortLabel,
        thought: template.thought,
        color: template.color,
        aiTrait: template.aiTrait || 'standard',
        canKnockdown: Boolean(template.canKnockdown),
        knockdownDuration: template.knockdownDuration || 2.4,
        knockdownCooldown: template.knockdownCooldown || 6.5,
        knockdownCd: 1.2,
        telegraphTimer: 0,
        projectileType: template.projectileType || null,
        projectileLabel: template.projectileLabel || '',
        rangedCooldown: 1.8 + Math.random() * 1.2,
        burstPhase: Math.random() * Math.PI * 2
    };
}

// --- Cinématique d'introduction du Boss style Zelda ---
function isBossIntroActive() {
    return Boolean(gameState.bossIntro && gameState.bossIntro.active);
}

function setCameraFromAngle(cam, angle) {
    cam.dirX = Math.cos(angle);
    cam.dirY = Math.sin(angle);
    cam.planeX = 0.66 * cam.dirY;
    cam.planeY = -0.66 * cam.dirX;
}

function lerpAngle(a, b, t) {
    let diff = b - a;
    while (diff < -Math.PI) diff += Math.PI * 2;
    while (diff > Math.PI) diff -= Math.PI * 2;
    return a + diff * t;
}

function easeInOutCubic(t) {
    const c = Math.max(0, Math.min(1, t));
    return c < 0.5 ? 4 * c * c * c : 1 - Math.pow(-2 * c + 2, 3) / 2;
}

function scoreBossSightlineObstruction(cx, cy, bx, by) {
    const worldMap = getActiveMap();
    const props = typeof getActiveProps === 'function' ? getActiveProps() : [];
    const dist = Math.hypot(bx - cx, by - cy);
    const steps = Math.max(8, Math.ceil(dist / 0.16));
    let score = 0;

    for (let i = 1; i < steps; i++) {
        const t = i / steps;
        const sx = cx + (bx - cx) * t;
        const sy = cy + (by - cy) * t;
        const mx = Math.floor(sx);
        const my = Math.floor(sy);
        const cell = worldMap[mx] && worldMap[mx][my];
        if (cell >= 20) {
            score += 2;
        }
        for (let j = 0; j < props.length; j++) {
            const prop = props[j];
            if (prop && prop.onDesk && Math.hypot(sx - prop.x, sy - prop.y) < 0.55) {
                score += 3;
            }
        }
    }
    return score;
}

function computeBossIntroFraming(bossEnt, player) {
    const dx = player.x - bossEnt.x;
    const dy = player.y - bossEnt.y;
    const dist = Math.hypot(dx, dy);
    const baseAng = dist > 0.01 ? Math.atan2(dy, dx) : 0;
    const scale = bossEnt.scale || 2.05;

    const desiredStart = Math.min(Math.max(2.3, scale * 1.72), Math.max(2.3, dist - 0.5));
    const desiredEnd = Math.max(2.0, Math.min(desiredStart - 0.35, scale * 1.50));
    const candidateAngles = [0, -0.58, 0.58, -0.42, 0.42, -0.78, 0.78, -0.92, 0.92, -1.05, 1.05];
    const distFactors = [1.0, 0.88, 0.76, 0.65];

    let best = null;
    for (let fIdx = 0; fIdx < distFactors.length; fIdx++) {
        const d = Math.max(1.6, desiredStart * distFactors[fIdx]);
        const candidates = [];
        for (let aIdx = 0; aIdx < candidateAngles.length; aIdx++) {
            const angOffset = candidateAngles[aIdx];
            const ang = baseAng + angOffset;
            const cx = bossEnt.x + Math.cos(ang) * d;
            const cy = bossEnt.y + Math.sin(ang) * d;
            if (!canWalkTo(cx, cy, 0.28)) continue;
            if (!hasLineOfSight(cx, cy, bossEnt.x, bossEnt.y)) continue;
            const obstruction = scoreBossSightlineObstruction(cx, cy, bossEnt.x, bossEnt.y);
            candidates.push({
                targetX: cx,
                targetY: cy,
                ang,
                d,
                obstruction,
                absOffset: Math.abs(angOffset)
            });
        }
        if (candidates.length > 0) {
            candidates.sort((a, b) => (a.obstruction - b.obstruction) || (a.absOffset - b.absOffset));
            best = candidates[0];
            break;
        }
    }

    if (!best) {
        const fallbackD = Math.min(2.4, Math.max(1.2, dist * 0.5));
        const fx = bossEnt.x + Math.cos(baseAng) * fallbackD;
        const fy = bossEnt.y + Math.sin(baseAng) * fallbackD;
        best = canWalkTo(fx, fy, 0.24)
            ? { targetX: fx, targetY: fy, ang: baseAng, d: fallbackD, obstruction: 0 }
            : { targetX: player.x, targetY: player.y, ang: baseAng, d: dist, obstruction: 0 };
    }

    const creepDist = Math.min(best.d, Math.max(1.6, desiredEnd * (best.d / Math.max(0.1, desiredStart))));
    let creepX = bossEnt.x + Math.cos(best.ang) * creepDist;
    let creepY = bossEnt.y + Math.sin(best.ang) * creepDist;
    if (!canWalkTo(creepX, creepY, 0.28) || !hasLineOfSight(creepX, creepY, bossEnt.x, bossEnt.y)) {
        creepX = best.targetX;
        creepY = best.targetY;
        for (let t = 0.75; t >= 0.25; t -= 0.25) {
            const tx = best.targetX + (bossEnt.x + Math.cos(best.ang) * creepDist - best.targetX) * t;
            const ty = best.targetY + (bossEnt.y + Math.sin(best.ang) * creepDist - best.targetY) * t;
            if (canWalkTo(tx, ty, 0.28) && hasLineOfSight(tx, ty, bossEnt.x, bossEnt.y)) {
                creepX = tx;
                creepY = ty;
                break;
            }
        }
    }

    const perpX = -Math.sin(best.ang);
    const perpY = Math.cos(best.ang);
    let maxSway = 0;
    const swayTests = [0.30, 0.20, 0.12];
    for (let sIdx = 0; sIdx < swayTests.length; sIdx++) {
        const s = swayTests[sIdx];
        const midX = (best.targetX + creepX) * 0.5 + perpX * s;
        const midY = (best.targetY + creepY) * 0.5 + perpY * s;
        if (canWalkTo(midX, midY, 0.28) && hasLineOfSight(midX, midY, bossEnt.x, bossEnt.y)) {
            maxSway = s;
            break;
        }
    }

    return {
        targetX: best.targetX,
        targetY: best.targetY,
        creepX,
        creepY,
        perpX,
        perpY,
        maxSway
    };
}

function startBossIntro(bossEnt) {
    if (!bossEnt || !gameState.bossIntro) return;
    const p = gameState.player;
    const intro = gameState.bossIntro;
    const framing = computeBossIntroFraming(bossEnt, p);

    intro.active = true;
    intro.phase = 'zoom_in';
    intro.elapsed = 0;
    intro.bossRef = bossEnt;
    intro.zoomSoundPlayed = false;
    intro.revealTriggered = false;
    intro.titleFading = false;
    intro.skipHintShown = false;
    intro.skipRequested = false;
    intro.skipElapsed = 0;
    intro.skipFrom = null;
    intro.returnFrom = null;
    intro.revealPulse = 0;
    intro.shakeTimer = 0;

    intro.startX = p.x;
    intro.startY = p.y;
    intro.startAngle = Math.atan2(p.dirY, p.dirX);
    intro.endAngle = Math.atan2(bossEnt.y - p.y, bossEnt.x - p.x);

    intro.targetX = framing.targetX;
    intro.targetY = framing.targetY;
    intro.creepX = framing.creepX;
    intro.creepY = framing.creepY;
    intro.perpX = framing.perpX;
    intro.perpY = framing.perpY;
    intro.maxSway = framing.maxSway;

    intro.cam.x = p.x;
    intro.cam.y = p.y;
    intro.cam.dirX = p.dirX;
    intro.cam.dirY = p.dirY;
    intro.cam.planeX = p.planeX;
    intro.cam.planeY = p.planeY;
    intro.cam.eyeZ = 0.5;
    intro.cam.pitchOffset = 0;
    intro.cam.shakeX = 0;
    intro.cam.shakeY = 0;

    if (typeof clearInputKeys === 'function') {
        clearInputKeys();
    }

    const lvl = getActiveLevel();
    const meta = (lvl && lvl.bossIntro) || {};
    const subtitle = meta.subtitle || 'BOSS DU NIVEAU';
    const title = meta.title || (lvl && lvl.bossName ? lvl.bossName.toUpperCase() : 'BOSS');
    const accent = meta.accent || (lvl && lvl.bossColor) || '#fbbf24';
    const glow = meta.glow || 'rgba(245, 158, 11, 0.78)';

    const overlay = document.getElementById('bossIntroOverlay');
    const subEl = document.getElementById('bossIntroSubtitle');
    const nameEl = document.getElementById('bossIntroName');
    if (subEl) subEl.textContent = subtitle;
    if (nameEl) nameEl.textContent = title;
    if (overlay) {
        overlay.style.setProperty('--boss-intro-accent', accent);
        overlay.style.setProperty('--boss-intro-glow', glow);
        overlay.classList.remove('hidden', 'is-entering', 'is-revealed', 'is-title-fading', 'is-exiting', 'can-skip', 'is-flash');
        void overlay.offsetWidth;
        overlay.classList.add('is-entering');
    }
    document.body.classList.add('boss-intro-active');
}

function skipBossIntro() {
    const intro = gameState.bossIntro;
    if (!intro || !intro.active || intro.skipRequested || intro.elapsed < 0.65) return;
    intro.skipRequested = true;
    intro.skipElapsed = 0;
    intro.skipFrom = {
        x: intro.cam.x,
        y: intro.cam.y,
        angle: Math.atan2(intro.cam.dirY, intro.cam.dirX),
        pitchOffset: intro.cam.pitchOffset
    };
    const overlay = document.getElementById('bossIntroOverlay');
    if (overlay) {
        overlay.classList.add('is-title-fading', 'is-exiting');
    }
}

function stopBossIntro() {
    const intro = gameState.bossIntro;
    if (intro) {
        intro.active = false;
        intro.phase = 'idle';
        intro.bossRef = null;
        intro.skipRequested = false;
        intro.revealPulse = 0;
        intro.shakeTimer = 0;
        intro.cam.pitchOffset = 0;
        intro.cam.shakeX = 0;
        intro.cam.shakeY = 0;
    }
    document.body.classList.remove('boss-intro-active');
    const overlay = document.getElementById('bossIntroOverlay');
    if (overlay) {
        overlay.classList.add('hidden');
        overlay.classList.remove('is-entering', 'is-revealed', 'is-title-fading', 'is-exiting', 'can-skip', 'is-flash');
    }
}

function finishBossIntro() {
    const intro = gameState.bossIntro;
    const p = gameState.player;
    if (intro) {
        setCameraFromAngle(p, intro.endAngle);
    }
    stopBossIntro();
    gameState.invincibilityTimer = Math.max(gameState.invincibilityTimer || 0, 2.0);
    if (typeof clearInputKeys === 'function') {
        clearInputKeys();
    }
    const cfg = getActiveRoundsConfig()[gameState.currentRound];
    if (cfg && cfg.startToast && typeof showArenaToast === 'function') {
        showArenaToast(cfg.startToast);
    }
    if (typeof updateHUD === 'function') {
        updateHUD();
    }
}

function updateBossIntro(dt) {
    const intro = gameState.bossIntro;
    if (!intro || !intro.active) return false;

    const boss = intro.bossRef;
    const p = gameState.player;
    if (!boss || boss.hp <= 0) {
        finishBossIntro();
        return false;
    }

    if (intro.revealPulse > 0) {
        intro.revealPulse = Math.max(0, intro.revealPulse - dt * 1.45);
    }
    if (intro.shakeTimer > 0) {
        intro.shakeTimer = Math.max(0, intro.shakeTimer - dt);
        const amp = (intro.shakeTimer / 0.32) * 4.5;
        const tMs = performance.now();
        intro.cam.shakeX = Math.sin(tMs * 0.09) * amp;
        intro.cam.shakeY = Math.cos(tMs * 0.11) * amp * 0.8;
    } else {
        intro.cam.shakeX = 0;
        intro.cam.shakeY = 0;
    }

    if (intro.skipRequested) {
        intro.skipElapsed += dt;
        const t = Math.min(1, intro.skipElapsed / intro.skipDur);
        const e = easeInOutCubic(t);
        const sf = intro.skipFrom;
        intro.cam.x = sf.x + (p.x - sf.x) * e;
        intro.cam.y = sf.y + (p.y - sf.y) * e;
        intro.cam.pitchOffset = sf.pitchOffset * (1 - e);
        intro.cam.eyeZ = 0.5;
        setCameraFromAngle(intro.cam, lerpAngle(sf.angle, intro.endAngle, e));
        if (t >= 1) {
            finishBossIntro();
        }
        return true;
    }

    if (!intro.zoomSoundPlayed) {
        intro.zoomSoundPlayed = true;
        sfx.playBossIntroZoom();
    }

    intro.elapsed += dt;
    const tZoomEnd = intro.zoomInDur;
    const tHoldEnd = tZoomEnd + intro.holdDur;
    const overlay = document.getElementById('bossIntroOverlay');

    if (intro.elapsed < tZoomEnd) {
        intro.phase = 'zoom_in';
        const e = easeInOutCubic(intro.elapsed / intro.zoomInDur);
        intro.cam.x = intro.startX + (intro.targetX - intro.startX) * e;
        intro.cam.y = intro.startY + (intro.targetY - intro.startY) * e;
        intro.cam.pitchOffset = 34 * e;
        intro.cam.eyeZ = 0.5;
        const aimBossAngle = Math.atan2(boss.y - intro.cam.y, boss.x - intro.cam.x);
        setCameraFromAngle(intro.cam, lerpAngle(intro.startAngle, aimBossAngle, Math.min(1, e * 1.25)));
    } else if (intro.elapsed < tHoldEnd) {
        intro.phase = 'hold';
        if (!intro.revealTriggered) {
            intro.revealTriggered = true;
            intro.revealPulse = 1.0;
            intro.shakeTimer = 0.32;
            if (overlay) {
                overlay.classList.add('is-revealed', 'is-flash');
            }
            sfx.playBossTitleSting();
            const lvl = getActiveLevel();
            if (lvl.bossSoundType === 'bell') sfx.playSchoolBellToll();
            else if (lvl.bossSoundType === 'whistle') sfx.playGymWhistle();
            else sfx.playBossEntrance();
        }

        const u = Math.max(0, Math.min(1, (intro.elapsed - tZoomEnd) / intro.holdDur));
        const sway = Math.sin(u * Math.PI) * intro.maxSway;
        intro.cam.x = intro.targetX + (intro.creepX - intro.targetX) * u + intro.perpX * sway;
        intro.cam.y = intro.targetY + (intro.creepY - intro.targetY) * u + intro.perpY * sway;
        intro.cam.pitchOffset = 34 + Math.sin(u * Math.PI) * 4;
        intro.cam.eyeZ = 0.5;
        const aimAngle = Math.atan2(boss.y - intro.cam.y, boss.x - intro.cam.x);
        setCameraFromAngle(intro.cam, aimAngle);

        if (!intro.skipHintShown && intro.elapsed >= tZoomEnd + 0.25) {
            intro.skipHintShown = true;
            if (overlay) overlay.classList.add('can-skip');
        }
        if (!intro.titleFading && intro.elapsed >= tHoldEnd - 0.22) {
            intro.titleFading = true;
            if (overlay) overlay.classList.add('is-title-fading');
        }
    } else {
        if (intro.phase !== 'zoom_out') {
            intro.phase = 'zoom_out';
            intro.returnFrom = {
                x: intro.cam.x,
                y: intro.cam.y,
                angle: Math.atan2(intro.cam.dirY, intro.cam.dirX),
                pitchOffset: intro.cam.pitchOffset
            };
            if (overlay) {
                overlay.classList.add('is-title-fading', 'is-exiting');
            }
        }
        const t = Math.min(1, (intro.elapsed - tHoldEnd) / intro.zoomOutDur);
        const e = easeInOutCubic(t);
        const rf = intro.returnFrom;
        intro.cam.x = rf.x + (p.x - rf.x) * e;
        intro.cam.y = rf.y + (p.y - rf.y) * e;
        intro.cam.pitchOffset = rf.pitchOffset * (1 - e);
        intro.cam.eyeZ = 0.5;
        setCameraFromAngle(intro.cam, lerpAngle(rf.angle, intro.endAngle, e));
        if (t >= 1) {
            finishBossIntro();
        }
    }
    return true;
}

// --- Initialisation des entités selon le round (1: Facile, 2: Difficile, 3: Boss) ---
function startRound(roundNum) {
    stopBossIntro();
    const roundsCfg = getActiveRoundsConfig();
    const scenarios = getActiveScenarios();
    const safeRound = roundsCfg[roundNum] ? roundNum : 1;
    const cfg = roundsCfg[safeRound];

    gameState.currentRound = safeRound;
    gameState.levelCleared = false;
    gameState.levelReplayIdle = false;
    const alreadyDoneL1 = typeof isLevelCompleted === 'function' && isLevelCompleted(1);
    gameState.hasWaterGun = (!(gameState.activeLevelId === 1 && safeRound === 1) || alreadyDoneL1) && !getActiveLevel().isPrologue;
    gameState.pendingNextRound = null;
    gameState.entities = [];
    gameState.bossProjectiles = [];
    gameState.bellWaves = [];
    gameState.bossSpawned = false;
    gameState.bossEnraged = false;
    gameState.bossProximity = 0;
    gameState.bossDistance = Infinity;
    gameState.bugsDefeated = 0;
    gameState.bugsDefeatedBeforeCurrentRound = gameState.totalBugsDefeatedAllRounds;

    if (!cfg.isBossRound) {
        gameState.totalBugsToDefeat = cfg.scenarioIndices.length;
        cfg.scenarioIndices.forEach((scIdx, idx) => {
            const pos = cfg.positions[idx % cfg.positions.length];
            const safePos = getSafeMapPosition(pos.x, pos.y, 5.5, 1.4);
            const template = scenarios[scIdx % scenarios.length];
            gameState.entities.push(createBugEntity(template, safePos, {
                hp: cfg.bugHp,
                damage: cfg.bugDamage,
                speed: cfg.bugSpeed,
                attackInterval: cfg.bugAttackInterval,
                initialCooldown: cfg.bugInitialCooldown,
                aggroRange: cfg.bugAggroRange,
                deaggroRange: cfg.bugDeaggroRange,
                scale: cfg.bugScale
            }, idx * 1.15, false));
        });
    } else {
        gameState.totalBugsToDefeat = 0;
        spawnBossDesBugs(cfg);
    }

    updateHUD();
}

// Fait apparaître le Boss du niveau actif au bout de la salle, loin du joueur
function spawnBossDesBugs(cfg = getActiveRoundsConfig()[3]) {
    if (gameState.bossSpawned) return;
    const lvl = getActiveLevel();
    const p = gameState.player;
    gameState.bossSpawned = true;
    gameState.bossEnraged = false;
    gameState.bossProximity = 0;
    gameState.bossDistance = Infinity;
    gameState.bossMaxHp = cfg.bossHp;
    gameState.bossHp = cfg.bossHp;

    const farCandidates = [cfg.bossPosition, ...(cfg.bossFarPositions || [])]
        .filter(Boolean)
        .filter(c => canWalkTo(c.x, c.y, 0.36));

    let safeBossPos = farCandidates.find(c => Math.hypot(c.x - p.x, c.y - p.y) >= 7.5);
    if (!safeBossPos) {
        if (farCandidates.length > 0) {
            farCandidates.sort((a, b) => Math.hypot(b.x - p.x, b.y - p.y) - Math.hypot(a.x - p.x, a.y - p.y));
            const bestFar = farCandidates[0];
            safeBossPos = Math.hypot(bestFar.x - p.x, bestFar.y - p.y) >= 7.5
                ? bestFar
                : getSafeMapPosition(bestFar.x, bestFar.y, 7.5, 1.4);
        } else {
            const pref = cfg.bossPosition || { x: 1.5, y: 7.5 };
            safeBossPos = getSafeMapPosition(pref.x, pref.y, 7.5, 1.4);
        }
    }

    const bossEnt = {
        type: 'boss',
        x: safeBossPos.x,
        y: safeBossPos.y,
        homeX: safeBossPos.x,
        homeY: safeBossPos.y,
        hp: cfg.bossHp,
        maxHp: cfg.bossHp,
        damage: cfg.bossDamage,
        speed: cfg.bossSpeed,
        attackInterval: cfg.bossAttackInterval,
        aggroRange: cfg.bossAggroRange,
        deaggroRange: cfg.bossDeaggroRange || (cfg.bossAggroRange + 1.8),
        alerted: false,
        provokedTimer: 0,
        wanderTargetX: null,
        wanderTargetY: null,
        wanderWait: 0.6,
        spriteId: cfg.bossSpriteId || 'boss',
        animOffset: 0,
        label: cfg.bossLabel || lvl.bossEnemyLabel,
        thought: cfg.bossThought || lvl.bossThought,
        color: cfg.bossColor || lvl.bossColor,
        scale: cfg.bossScale || 2.05,
        attackCooldown: 1.0,
        canKnockdown: Boolean(cfg.bossCanKnockdown),
        knockdownDuration: cfg.bossKnockdownDuration || 2.2,
        knockdownCd: 2.0,
        bellSlamCooldown: 6.0,
        bellSlamTelegraph: 0,
        waveCooldown: 2.0,
        waveTelegraph: 0,
        pendingWaveHeavy: false,
        doubleWaveTimer: 0,
        heavyWaveCounter: 0,
        detourSign: 0
    };
    gameState.entities.push(bossEnt);

    startBossIntro(bossEnt);
    updateHUD();
}

function triggerBossEnrage(bossEnt) {
    if (gameState.bossEnraged) return;
    gameState.bossEnraged = true;
    const lvl = getActiveLevel();
    const cfg = getActiveRoundsConfig()[3];
    const scenarios = getActiveScenarios();
    bossEnt.speed = cfg.bossEnragedSpeed;
    bossEnt.attackInterval = cfg.bossEnragedAttackInterval;
    bossEnt.label = cfg.bossEnragedLabel || lvl.bossEnragedEnemyLabel;

    if (lvl.bossSoundType === 'bell') {
        sfx.playSchoolBellToll();
        showArenaToast('🔔⚡ Cloche enragée !');
        return;
    }
    if (lvl.bossSoundType === 'whistle') {
        sfx.playGymWhistle();
        showArenaToast("📢⚡ Prof d'Éduc enragé !");
        return;
    }
    if (!lvl.enrageSpawnsMinions) {
        return;
    }

    const p = gameState.player;
    const farCorners = [
        { x: 1.5, y: 2.5 },
        { x: 1.5, y: 13.5 },
        { x: 14.5, y: 2.5 },
        { x: 14.5, y: 13.5 }
    ].sort((a, b) => Math.hypot(b.x - p.x, b.y - p.y) - Math.hypot(a.x - p.x, a.y - p.y));

    const minionSpecs = cfg.enrageMinions || [
        { scIdx: 1, pos: farCorners[0] },
        { scIdx: 9, pos: farCorners[1] }
    ];
    minionSpecs.forEach((spec, idx) => {
        const corner = farCorners[idx % farCorners.length] || spec.pos;
        const safePos = getSafeMapPosition(corner.x, corner.y, 6.0, 1.4);
        const template = scenarios[spec.scIdx % scenarios.length];
        gameState.entities.push(createBugEntity(template, safePos, {
            hp: 22,
            damage: 8,
            speed: 0.85,
            attackInterval: 1.95,
            initialCooldown: 1.4,
            aggroRange: 3.8,
            deaggroRange: 5.4,
            scale: 0.88
        }, idx * 1.4, true));
    });

    sfx.playBossEntrance();
    showArenaToast('📝⚡ Renforts !');
}

function damageBoss(amount) {
    const bossEnt = gameState.entities.find(e => e.type === 'boss' && e.hp > 0);
    if (!bossEnt) return;

    bossEnt.hp = Math.max(0, bossEnt.hp - amount);
    bossEnt.hitFlash = 0.25;
    gameState.bossHp = bossEnt.hp;

    if (bossEnt.hp <= 0) {
        gameState.entities.forEach(e => { e.hp = 0; });
        updateHUD();
        triggerVictory();
        return;
    }

    if (!gameState.bossEnraged && bossEnt.hp <= bossEnt.maxHp * 0.5) {
        triggerBossEnrage(bossEnt);
    }
}

/***********************************************************************
 * LOGIQUE DE LA JAUGE DE SURCHAUFFE & ÉBULLITION DU FUSIL À EAU
 ***********************************************************************/
function addHeat(amount, reasonText = "") {
    if (gameState.isBoilingLocked) return;

    const effectiveAmount = gameState.stationState.lizardEquipped ? amount * 0.75 : amount;
    gameState.overheat = Math.min(100, Math.max(0, gameState.overheat + effectiveAmount));

    if (reasonText) {
        showArenaToast(`🔥 ${reasonText}`);
    }

    if (gameState.overheat >= 100 && !gameState.isBoilingLocked) {
        triggerBoilingLockdown();
    }

    updateHUD();
}

function triggerBoilingLockdown() {
    gameState.overheat = 100;
    gameState.isBoilingLocked = true;
    gameState.boilingCooldownTimer = 10.0;
    sfx.playBoilAlarm();

    document.getElementById('overheatLockBanner').classList.remove('hidden');
    updateHUD();
}

function triggerKnockdown(duration, attackerLabel) {
    const lvl = getActiveLevel();
    if (gameState.paused || gameState.invincibilityTimer > 0 || gameState.knockdownTimer > 0 || gameState.knockdownImmunity > 0 || lvl.isPlayerSafeInStation()) {
        return;
    }
    if (gameState.swingState.onSwing && typeof exitCourtyardSwing === 'function') {
        exitCourtyardSwing(true);
    }
    gameState.player.jumpZ = 0;
    gameState.player.jumpVz = 0;
    gameState.player.jumpBuffer = 0;
    gameState.knockdownTimer = duration;
    gameState.knockdownDuration = duration;
    gameState.knockdownTiltDir = Math.random() < 0.5 ? -1 : 1;
    gameState.knockdownsSurvived++;
    gameState.keys.shoot = false;
    sfx.playKnockdownThud();
    showArenaToast(`💥 À terre (${duration.toFixed(1)}s)`);
    updateHUD();
}

function damagePlayer(heatAmount, attackerLabel, attackerEnt = null) {
    const lvl = getActiveLevel();
    if (gameState.paused || gameState.invincibilityTimer > 0 || gameState.knockdownTimer > 0 || lvl.isPlayerSafeInStation()) return;

    sfx.playPlayerHurt();

    const fellFromBike = gameState.stationState.onBike;
    if (fellFromBike) {
        exitStationaryBike();
    }

    const fellFromSwing = gameState.swingState.onSwing;
    if (fellFromSwing && typeof exitCourtyardSwing === 'function') {
        exitCourtyardSwing(true);
    }

    // Rebond du joueur dans la direction inverse de l'ennemi
    if (attackerEnt && !fellFromBike && !fellFromSwing) {
        const p = gameState.player;
        const dx = p.x - attackerEnt.x;
        const dy = p.y - attackerEnt.y;
        const dist = Math.hypot(dx, dy);
        const nx = dist > 0.001 ? dx / dist : -p.dirX;
        const ny = dist > 0.001 ? dy / dist : -p.dirY;
        const knockSpeed = attackerEnt.type === 'boss' ? 9.5 : 7.0;
        p.knockbackX = nx * knockSpeed;
        p.knockbackY = ny * knockSpeed;
    }

    const hitFlash = document.getElementById('damageHitFlash');
    if (hitFlash) {
        hitFlash.classList.remove('opacity-0');
        hitFlash.classList.add('opacity-100');
        clearTimeout(window.hitFlashTimeout);
        window.hitFlashTimeout = setTimeout(() => {
            hitFlash.classList.remove('opacity-100');
            hitFlash.classList.add('opacity-0');
        }, 180);
    }

    if (gameState.isBoilingLocked) {
        gameState.boilingCooldownTimer = Math.max(0, gameState.boilingCooldownTimer - 1.5);
        showArenaToast(
            fellFromBike
                ? '🚲💥 -1.5s !'
                : (fellFromSwing ? '🪁💥 -1.5s !' : `🔥 ${attackerLabel} (-1.5s)`)
        );
        updateHUD();
    } else {
        addHeat(heatAmount);
        const applied = gameState.stationState.lizardEquipped ? Math.round(heatAmount * 0.75) : heatAmount;
        showArenaToast(
            fellFromBike
                ? `🚲💥 +${applied}%`
                : (fellFromSwing ? `🪁💥 +${applied}%` : `🔥 ${attackerLabel} (+${applied}%)`)
        );
    }

    if (attackerEnt && attackerEnt.canKnockdown && (attackerEnt.knockdownCd || 0) <= 0) {
        attackerEnt.knockdownCd = attackerEnt.knockdownCooldown || 6.5;
        triggerKnockdown(attackerEnt.knockdownDuration || 2.2, attackerLabel);
    }
}

function applyContinuousCooling(amount) {
    if (amount <= 0 || gameState.overheat <= 0) return;
    gameState.overheat = Math.max(0, gameState.overheat - amount);
    if (gameState.overheat < 100 && gameState.isBoilingLocked) {
        gameState.isBoilingLocked = false;
        gameState.boilingCooldownTimer = 0;
        document.getElementById('overheatLockBanner').classList.add('hidden');
    }
}

function coolDownWater(amount, message) {
    applyContinuousCooling(amount);
    sfx.playCryoCool();
    if (message) {
        showArenaToast(message);
    }
    updateHUD();
}

/***********************************************************************
 * TIR AU FUSIL À EAU & CHANGEMENT D'ARMES (PISTOLET / MITRAILLETTE / CANON)
 ***********************************************************************/
window.switchWeapon = function(deltaOrId) {
    const unlocked = gameState.unlockedWeapons || ['pistol'];
    let targetId = gameState.activeWeaponId || 'pistol';

    if (typeof deltaOrId === 'string') {
        if (!unlocked.includes(deltaOrId)) return false;
        targetId = deltaOrId;
    } else if (typeof deltaOrId === 'number' && unlocked.length > 1) {
        const curIdx = Math.max(0, unlocked.indexOf(targetId));
        const nextIdx = (curIdx + (deltaOrId >= 0 ? 1 : -1) + unlocked.length) % unlocked.length;
        targetId = unlocked[nextIdx];
    } else {
        return false;
    }

    if (targetId === gameState.activeWeaponId) return false;

    gameState.activeWeaponId = targetId;
    gameState.weaponSwitchAnim = 1.0;
    gameState.lastWeaponSwitchTime = performance.now();
    sfx.playWeaponSwitch();

    const w = getActiveWeapon();
    showArenaToast(`${w.emoji} ${w.shortName} (${w.fireRating})`);
    updateHUD();
    return true;
};

window.unlockWeapon = function(weaponId, autoEquip = true) {
    if (!WEAPONS[weaponId]) return;
    if (!Array.isArray(gameState.unlockedWeapons)) {
        gameState.unlockedWeapons = ['pistol'];
    }
    if (!gameState.unlockedWeapons.includes(weaponId)) {
        gameState.unlockedWeapons.push(weaponId);
        gameState.unlockedWeapons.sort((a, b) => (WEAPONS[a]?.order ?? 99) - (WEAPONS[b]?.order ?? 99));
    }
    if (autoEquip) {
        gameState.activeWeaponId = weaponId;
        gameState.weaponSwitchAnim = 1.0;
    }
    if (typeof updateWeaponMenuUI === 'function') {
        updateWeaponMenuUI(true);
    }
};

function shootWaterGun() {
    if (gameState.paused || gameState.knockdownTimer > 0) return;
    const lvl = getActiveLevel();
    const st = gameState.stationState;
    if (lvl.isPrologue) return;
    if (!gameState.hasWaterGun) {
        sfx.playDenied();
        showArenaToast('🔫 Va chercher ton fusil à eau !');
        return;
    }
    if (!lvl.canShoot()) return;

    const weapon = getActiveWeapon();
    const now = performance.now();
    if (now - gameState.lastShotTime < weapon.fireIntervalMs) return;
    gameState.lastShotTime = now;

    if (st.sensoryTimer > 0) {
        sfx.playDenied();
        showArenaToast('🧸 Mains occupées');
        return;
    }

    if (gameState.isBoilingLocked || gameState.overheat >= 100) {
        sfx.playBoilAlarm();
        gameState.player.shootAnim = 0.4;
        for (let i = 0; i < 8; i++) {
            const ventSide = i < 2 ? -50 : (i < 4 ? 50 : 0);
            gameState.waterParticles.push({
                x: canvas.width * 0.5 + ventSide + (Math.random() - 0.5) * 24,
                y: canvas.height - (ventSide !== 0 ? 124 : 148),
                vx: (ventSide !== 0 ? Math.sign(ventSide) * 1.4 : 0) + (Math.random() - 0.5) * 2.2,
                vy: -2.2 - Math.random() * 3.0,
                size: 7 + Math.random() * 9,
                alpha: 0.85,
                isSteam: true
            });
        }
        showArenaToast('🔥 100°C !');
        return;
    }

    if (lvl.hasBasketballs && gameState.gymState.holdingBall && typeof throwPlayerBasketball === 'function') {
        throwPlayerBasketball();
        return;
    }

    sfx.playWaterShot(weapon.soundType);
    gameState.player.shootAnim = weapon.id === 'cannon' ? 1.55 : (weapon.id === 'smg' ? 0.72 : 1.0);
    addHeat(weapon.heatPerShot);

    if (weapon.id === 'cannon') {
        gameState.cannonShakeTimer = 0.24;
        gameState.cannonFlashTimer = 0.16;

        // 1. Gouttes & éclats haute pression au cœur du tir
        const dropletPalette = ['#ffffff', '#e0f2fe', '#38bdf8', '#fde047', '#f87171'];
        for (let i = 0; i < 36; i++) {
            const isSpark = i % 5 === 0;
            const spread = isSpark ? 10.5 : 8.2;
            gameState.waterParticles.push({
                x: canvas.width * 0.5 + (Math.random() - 0.5) * 32,
                y: canvas.height - 158 + (Math.random() - 0.5) * 12,
                vx: (Math.random() - 0.5) * spread,
                vy: -10.5 - Math.random() * 9.5,
                size: isSpark ? (3.2 + Math.random() * 3.0) : (5.0 + Math.random() * 7.0),
                alpha: 1,
                decay: isSpark ? 0.055 : 0.040,
                isSteam: false,
                isStreak: i % 2 === 0,
                color: dropletPalette[i % dropletPalette.length]
            });
        }

        // 2. Bouffées de vapeur jaillissant des deux pistons hydrauliques latéraux
        [-1, 1].forEach((side) => {
            for (let s = 0; s < 5; s++) {
                gameState.waterParticles.push({
                    x: canvas.width * 0.5 + side * (46 + Math.random() * 14),
                    y: canvas.height - 122 + (Math.random() - 0.5) * 16,
                    vx: side * (2.6 + Math.random() * 3.4),
                    vy: -1.8 - Math.random() * 2.6,
                    size: 6 + Math.random() * 7,
                    alpha: 0.85,
                    decay: 0.036,
                    isSteam: true
                });
            }
        });
    } else if (weapon.id === 'smg') {
        const dropletPalette = ['#67e8f9', '#fbbf24', '#e0f2fe'];
        for (let i = 0; i < 14; i++) {
            gameState.waterParticles.push({
                x: canvas.width * 0.5 + (Math.random() - 0.5) * 8,
                y: canvas.height - 148,
                vx: (Math.random() - 0.5) * 2.8,
                vy: -9.0 - Math.random() * 6.0,
                size: 3.0 + Math.random() * 3.5,
                alpha: 1,
                isSteam: false,
                color: dropletPalette[i % dropletPalette.length]
            });
        }
    } else {
        const dropletPalette = ['#67e8f9', '#22d3ee', '#e0f2fe'];
        for (let i = 0; i < 10; i++) {
            gameState.waterParticles.push({
                x: canvas.width * 0.5 + (Math.random() - 0.5) * 10,
                y: canvas.height - 144,
                vx: (Math.random() - 0.5) * 3.4,
                vy: -7.0 - Math.random() * 4.8,
                size: 3.2 + Math.random() * 3.8,
                alpha: 1,
                isSteam: false,
                color: dropletPalette[i % dropletPalette.length]
            });
        }
    }

    checkWaterHitOnEntities(weapon);
}

function hasLineOfSight(x1, y1, x2, y2) {
    const worldMap = getActiveMap();
    const dx = x2 - x1;
    const dy = y2 - y1;
    const dist = Math.hypot(dx, dy);
    if (dist < 0.15) return true;
    const steps = Math.ceil(dist / 0.15);
    for (let i = 1; i < steps; i++) {
        const t = i / steps;
        const mx = Math.floor(x1 + dx * t);
        const my = Math.floor(y1 + dy * t);
        const cell = worldMap[mx] && worldMap[mx][my];
        if (cell > 0 && cell < 20) return false;
    }
    return true;
}

function findAimedEntity(extraTol = 0) {
    const p = gameState.player;
    let closestEntity = null;
    let minDistance = 999;

    gameState.entities.forEach(ent => {
        if (ent.hp <= 0) return;

        const dx = ent.x - p.x;
        const dy = ent.y - p.y;
        const dist = Math.hypot(dx, dy);

        const angleToEnt = Math.atan2(dy, dx);
        const playerAngle = Math.atan2(p.dirY, p.dirX);
        let diff = angleToEnt - playerAngle;
        while (diff < -Math.PI) diff += Math.PI * 2;
        while (diff > Math.PI) diff -= Math.PI * 2;

        const aimTol = (ent.type === 'boss'
            ? Math.min(0.45, 0.26 + 0.35 / Math.max(1.2, dist))
            : 0.22) + extraTol;
        if (Math.abs(diff) < aimTol && dist < 9.5 && dist < minDistance && hasLineOfSight(p.x, p.y, ent.x, ent.y)) {
            minDistance = dist;
            closestEntity = ent;
        }
    });

    return closestEntity;
}

function onBugDefeated(ent) {
    gameState.totalBugsDefeatedAllRounds++;
    if (ent.isBossMinion) {
        showArenaToast('💦 Renfort !');
    } else {
        gameState.bugsDefeated++;
        const remaining = Math.max(0, gameState.totalBugsToDefeat - gameState.bugsDefeated);
        if (remaining > 0) {
            showArenaToast(`💦 ${gameState.bugsDefeated}/${gameState.totalBugsToDefeat}`);
        } else {
            onRoundCleared();
            return true;
        }
    }
    return false;
}

function checkWaterHitOnEntities(weapon = getActiveWeapon()) {
    const extraTol = weapon && weapon.id === 'cannon' ? 0.05 : 0;
    const closestEntity = findAimedEntity(extraTol);
    const lvl = getActiveLevel();

    if (closestEntity) {
        const isCannon = Boolean(weapon && weapon.id === 'cannon');
        closestEntity.hitFlash = isCannon ? 0.34 : 0.25;
        closestEntity.hitHeavy = isCannon;
        gameState.hitmarkerTimer = isCannon ? 0.20 : 0.14;
        gameState.hitmarkerHeavy = isCannon;
        if (!lvl.isPlayerSafeInStation()) {
            closestEntity.alerted = true;
            closestEntity.provokedTimer = 4.0;
            closestEntity.wanderTargetX = null;
            closestEntity.wanderTargetY = null;
        }
        if (closestEntity.type === 'bug') {
            closestEntity.hp -= weapon.bugDamage;
            if (isCannon && closestEntity.hp > 0) {
                // Recul physique de l'ennemi sous la puissance du Méga-Canon
                const p = gameState.player;
                const pushDx = closestEntity.x - p.x;
                const pushDy = closestEntity.y - p.y;
                const pushDist = Math.hypot(pushDx, pushDy) || 1;
                const nx = closestEntity.x + (pushDx / pushDist) * 0.42;
                const ny = closestEntity.y + (pushDy / pushDist) * 0.42;
                if (canWalkTo(nx, closestEntity.y, 0.32)) closestEntity.x = nx;
                if (canWalkTo(closestEntity.x, ny, 0.32)) closestEntity.y = ny;
            }
            if (closestEntity.hp <= 0) {
                if (onBugDefeated(closestEntity)) return;
            }
        } else if (closestEntity.type === 'boss') {
            damageBoss(weapon.bossDamage);
            if (isCannon) {
                closestEntity.hitFlash = 0.34;
                closestEntity.hitHeavy = true;
            }
        }
        updateHUD();
    }
}

function spawnBellShockwave(bossEnt, isHeavy) {
    sfx.playBellWave(isHeavy);
    gameState.bellWaves.push({
        originX: bossEnt.x,
        originY: bossEnt.y,
        radius: 0.6,
        maxRadius: 16.0,
        speed: isHeavy ? (gameState.bossEnraged ? 4.4 : 3.9) : (gameState.bossEnraged ? 4.2 : 3.6),
        height: isHeavy ? 0.27 : 0.22,
        damage: isHeavy ? 16 : (gameState.bossEnraged ? 14 : 12),
        canKnockdown: isHeavy,
        knockdownDuration: bossEnt.knockdownDuration || 2.2,
        isHeavy,
        hitPlayer: false,
        jumpedOver: false,
        label: isHeavy ? '🔔 VAGUE CHOC' : '🔔 VAGUE'
    });
}

/***********************************************************************
 * BOUCLE PRINCIPALE DE MISE À JOUR (MOUVEMENTS, IA BUGS, COOLDOWN)
 ***********************************************************************/
let lastFrameTime = performance.now();

function updateGame(dt) {
    if (gameState.paused) return;
    if (updateBossIntro(dt)) return;

    const p = gameState.player;
    const keys = gameState.keys;
    const st = gameState.stationState;
    const lvl = getActiveLevel();
    const isSafe = lvl.isPlayerSafeInStation();

    // 1. Décrément des recharges des Moyens internes, invincibilité, mise à terre et timers du niveau
    if (gameState.exitDoorGraceTimer > 0) {
        gameState.exitDoorGraceTimer = Math.max(0, gameState.exitDoorGraceTimer - dt);
    }
    if (gameState.invincibilityTimer > 0) {
        gameState.invincibilityTimer = Math.max(0, gameState.invincibilityTimer - dt);
    }

    Object.keys(gameState.internalCooldowns).forEach((k) => {
        if (gameState.internalCooldowns[k] > 0) {
            gameState.internalCooldowns[k] = Math.max(0, gameState.internalCooldowns[k] - dt);
        }
    });

    if (gameState.knockdownImmunity > 0) {
        gameState.knockdownImmunity = Math.max(0, gameState.knockdownImmunity - dt);
    }
    if (gameState.knockdownTimer > 0) {
        gameState.knockdownTimer = Math.max(0, gameState.knockdownTimer - dt);
        if (gameState.knockdownTimer === 0) {
            gameState.knockdownDuration = 0;
            gameState.knockdownImmunity = 2.5;
            gameState.invincibilityTimer = Math.max(gameState.invincibilityTimer, 2.0);
            showArenaToast('💪 Debout !');
        }
    }
    if (lvl.id !== 1 && st.lockedMoveHintCooldown > 0) {
        st.lockedMoveHintCooldown = Math.max(0, st.lockedMoveHintCooldown - dt);
    }

    // 2. Mise à jour et effets continus des moyens externes du niveau actif
    lvl.updateStations(dt);

    // 3. Compte à rebours fatal de 10 secondes si l'eau bout (100%) et qu'on n'est pas en zone calme
    if (gameState.isBoilingLocked && !isSafe) {
        gameState.boilingCooldownTimer -= dt;
        const secLeft = Math.max(0, gameState.boilingCooldownTimer).toFixed(1);
        const pctLeft = Math.max(0, (gameState.boilingCooldownTimer / 10.0) * 100);
        document.getElementById('passiveCooldownBar').style.width = `${pctLeft}%`;
        document.getElementById('boilingCountdownText').textContent = `🔥 100°C · ${secLeft}s`;

        if (gameState.boilingCooldownTimer <= 0) {
            triggerGameOver();
            return;
        }
    }

    // 4. Animation du recul de tir et changement d'arme
    if (p.shootAnim > 0) {
        p.shootAnim = Math.max(0, p.shootAnim - dt * 5);
    }
    if (gameState.weaponSwitchAnim > 0) {
        gameState.weaponSwitchAnim = Math.max(0, gameState.weaponSwitchAnim - dt * 4.5);
    }

    // 5. Déplacement, Saut et Rotation du joueur dans le monde 3D
    const JUMP_VELOCITY = 1.88;
    const JUMP_GRAVITY = 4.35;
    const speedFactor = st.lizardEquipped ? 0.58 : 1.0;
    const moveSpeed = dt * 3.8 * speedFactor;
    const rotSpeed = dt * 2.4;
    let moved = false;
    const isLocked = lvl.isPlayerLockedInStation();

    // Autorise le passage au-dessus des obstacles mi-hauteur (cell >= 20) lorsque le joueur est en hauteur
    const canPlayerMoveTo = (nx, ny, margin = 0.24) => {
        if (p.jumpZ >= 0.14) {
            return !isFullWallAt(nx, ny, margin);
        }
        return canWalkTo(nx, ny, margin);
    };

    if (p.backstepCd > 0) {
        p.backstepCd = Math.max(0, p.backstepCd - dt);
    }

    if (isLocked || gameState.knockdownTimer > 0) {
        p.jumpZ = 0;
        p.jumpVz = 0;
        p.jumpBuffer = 0;
    } else {
        const floorZ = canWalkTo(p.x, p.y, 0.24) ? 0 : 0.24;
        if (p.jumpBuffer > 0) {
            p.jumpBuffer = Math.max(0, p.jumpBuffer - dt);
        }
        if (p.jumpBuffer > 0 && p.jumpZ <= floorZ + 0.001) {
            p.jumpZ = floorZ + 0.001;
            p.jumpVz = JUMP_VELOCITY;
            p.jumpBuffer = 0;
            sfx.playJump();

            // Saut « prise de recul » (esquive d'urgence en reculant)
            if (keys.down && !keys.up && !(p.backstepCd > 0)) {
                p.knockbackX -= p.dirX * 6.8;
                p.knockbackY -= p.dirY * 6.8;
                p.backstepCd = 1.1;
                showArenaToast('⬆️ Prise de recul !');
            }
        }
        if (p.jumpZ > floorZ || p.jumpVz > 0) {
            p.jumpZ += p.jumpVz * dt;
            p.jumpVz -= JUMP_GRAVITY * dt;
            if (p.jumpZ <= floorZ) {
                p.jumpZ = floorZ;
                p.jumpVz = 0;
            }
        }
    }

    if (!isLocked && gameState.knockdownTimer <= 0) {
        if (keys.up) {
            const nx = p.x + p.dirX * moveSpeed;
            const ny = p.y + p.dirY * moveSpeed;
            if (canPlayerMoveTo(nx, p.y)) p.x = nx;
            if (canPlayerMoveTo(p.x, ny)) p.y = ny;
            moved = true;
        }
        if (keys.down) {
            const nx = p.x - p.dirX * moveSpeed;
            const ny = p.y - p.dirY * moveSpeed;
            if (canPlayerMoveTo(nx, p.y)) p.x = nx;
            if (canPlayerMoveTo(p.x, ny)) p.y = ny;
            moved = true;
        }
        if (keys.strafeLeft) {
            const nx = p.x - p.planeX * moveSpeed;
            const ny = p.y - p.planeY * moveSpeed;
            if (canPlayerMoveTo(nx, p.y)) p.x = nx;
            if (canPlayerMoveTo(p.x, ny)) p.y = ny;
            moved = true;
        }
        if (keys.strafeRight) {
            const nx = p.x + p.planeX * moveSpeed;
            const ny = p.y + p.planeY * moveSpeed;
            if (canPlayerMoveTo(nx, p.y)) p.x = nx;
            if (canPlayerMoveTo(p.x, ny)) p.y = ny;
            moved = true;
        }

        if (keys.left) {
            rotatePlayer(rotSpeed);
        }
        if (keys.right) {
            rotatePlayer(-rotSpeed);
        }
    } else if ((keys.up || keys.down || keys.strafeLeft || keys.strafeRight || keys.left || keys.right || (gameState.knockdownTimer > 0 && keys.shoot)) && st.lockedMoveHintCooldown <= 0) {
        st.lockedMoveHintCooldown = 1.8;
        showArenaToast(
            gameState.knockdownTimer > 0
                ? '💫 À terre ! Clic droit'
                : lvl.getLockedMoveHint()
        );
    }

    if (moved && p.jumpZ <= 0.001) {
        p.walkBob += dt * 10 * speedFactor;
    }

    // Application du rebond (knockback) avec collision murale et amortissement fluide
    if (!isLocked && (p.knockbackX !== 0 || p.knockbackY !== 0)) {
        const kx = p.x + p.knockbackX * dt;
        const ky = p.y + p.knockbackY * dt;
        if (canPlayerMoveTo(kx, p.y)) p.x = kx;
        if (canPlayerMoveTo(p.x, ky)) p.y = ky;

        const damping = Math.exp(-8.5 * dt);
        p.knockbackX *= damping;
        p.knockbackY *= damping;
        if (Math.hypot(p.knockbackX, p.knockbackY) < 0.08) {
            p.knockbackX = 0;
            p.knockbackY = 0;
        }
    }

    if (gameState.hitmarkerTimer > 0) {
        gameState.hitmarkerTimer = Math.max(0, gameState.hitmarkerTimer - dt);
        if (gameState.hitmarkerTimer === 0) {
            gameState.hitmarkerHeavy = false;
        }
    }
    if (gameState.cannonShakeTimer > 0) {
        gameState.cannonShakeTimer = Math.max(0, gameState.cannonShakeTimer - dt);
    }
    if (gameState.cannonFlashTimer > 0) {
        gameState.cannonFlashTimer = Math.max(0, gameState.cannonFlashTimer - dt);
    }

    if (keys.shoot && gameState.knockdownTimer <= 0) {
        shootWaterGun();
    }

    // 6. IA des Ennemis & du Boss : détection locale, comportements uniques et patrouille
    const safeZone = lvl.safeZone;
    gameState.entities.forEach(ent => {
        if (ent.hitFlash > 0) ent.hitFlash = Math.max(0, ent.hitFlash - dt);
        if (ent.provokedTimer > 0) ent.provokedTimer = Math.max(0, ent.provokedTimer - dt);
        if (ent.knockdownCd > 0) ent.knockdownCd = Math.max(0, ent.knockdownCd - dt);
        if (ent.telegraphTimer > 0) ent.telegraphTimer = Math.max(0, ent.telegraphTimer - dt);
        if (ent.rangedCooldown > 0) ent.rangedCooldown = Math.max(0, ent.rangedCooldown - dt);

        if ((ent.type === 'bug' || ent.type === 'boss') && ent.hp > 0) {
            const distToPlayer = Math.hypot(ent.x - p.x, ent.y - p.y);
            const detectRange = ent.aggroRange || (ent.type === 'boss' ? 5.2 : 4.0);
            const leashRange = ent.deaggroRange || (detectRange + 1.6);
            const baseSpeed = ent.speed || (ent.type === 'boss' ? 0.98 : 1.05);

            // Détection du joueur (désactivée en zone refuge comme la tente)
            if (isSafe) {
                if (ent.alerted) {
                    ent.wanderTargetX = null;
                    ent.wanderTargetY = null;
                    ent.wanderWait = 0;
                }
                ent.alerted = false;
                ent.provokedTimer = 0;
            } else {
                if (distToPlayer <= detectRange && hasLineOfSight(ent.x, ent.y, p.x, p.y)) {
                    ent.alerted = true;
                } else if (distToPlayer > leashRange && ent.provokedTimer <= 0) {
                    ent.alerted = false;
                }
            }

            if (ent.alerted && !isSafe) {
                let minStopDist = ent.type === 'boss' ? 1.25 : 0.95;
                let moveMult = 1.0;
                let strafeWeight = 0;

                if (ent.aiTrait === 'zigzag') {
                    strafeWeight = Math.sin(performance.now() * 0.005 + (ent.animOffset || 0)) * 0.72;
                } else if (ent.aiTrait === 'burst') {
                    ent.burstPhase = (ent.burstPhase || 0) + dt * 2.4;
                    moveMult = Math.sin(ent.burstPhase) > 0.05 ? 1.48 : 0.22;
                } else if (ent.aiTrait === 'ranged' || ent.aiTrait === 'ranged_strafe') {
                    minStopDist = 3.0;
                    if (ent.aiTrait === 'ranged_strafe') {
                        strafeWeight = Math.sin(performance.now() * 0.0035 + (ent.animOffset || 0)) * 0.85;
                    }
                    if (gameState.knockdownTimer <= 0 && distToPlayer > 1.6 && distToPlayer < 8.5 && ent.rangedCooldown <= 0 && hasLineOfSight(ent.x, ent.y, p.x, p.y)) {
                        ent.rangedCooldown = ent.aiTrait === 'ranged_strafe' ? 2.4 : 2.8;
                        const ang = Math.atan2(p.y - ent.y, p.x - ent.x);
                        const projSpeed = 4.2;
                        sfx.playWorryProjectile();
                        gameState.bossProjectiles.push({
                            type: ent.projectileType || 'worry_gaze',
                            x: ent.x,
                            y: ent.y,
                            vx: Math.cos(ang) * projSpeed,
                            vy: Math.sin(ang) * projSpeed,
                            angle: ang,
                            spin: 4.0,
                            scale: 0.34,
                            damage: 10,
                            label: ent.projectileLabel || ent.label,
                            life: 3.0
                        });
                    }
                } else if (ent.canKnockdown && (ent.aiTrait === 'charger' || ent.aiTrait === 'stomp' || ent.aiTrait === 'cyclone')) {
                    if (distToPlayer < 2.6 && ent.knockdownCd <= 0 && ent.telegraphTimer <= 0 && hasLineOfSight(ent.x, ent.y, p.x, p.y)) {
                        ent.telegraphTimer = 0.55;
                    }
                    if (ent.telegraphTimer > 0) {
                        moveMult = 1.38;
                    }
                }

                if (distToPlayer > minStopDist || strafeWeight !== 0) {
                    const ux = (p.x - ent.x) / Math.max(0.001, distToPlayer);
                    const uy = (p.y - ent.y) / Math.max(0.001, distToPlayer);
                    const fwd = distToPlayer > minStopDist ? 1.0 : 0.0;
                    const dirMx = ux * fwd - uy * strafeWeight;
                    const dirMy = uy * fwd + ux * strafeWeight;
                    const step = baseSpeed * moveMult * dt;
                    const vx = dirMx * step;
                    const vy = dirMy * step;
                    const prevX = ent.x;
                    const prevY = ent.y;
                    if (canWalkTo(ent.x + vx, ent.y, 0.32)) ent.x += vx;
                    if (canWalkTo(ent.x, ent.y + vy, 0.32)) ent.y += vy;

                    if (Math.hypot(ent.x - prevX, ent.y - prevY) < step * 0.25) {
                        if (!ent.detourSign) ent.detourSign = 1;
                        const dStep = step * 0.9;
                        const trySide = (sign) => {
                            const sx = -uy * sign * dStep;
                            const sy = ux * sign * dStep;
                            let movedSide = false;
                            if (canWalkTo(ent.x + sx, ent.y, 0.32)) {
                                ent.x += sx;
                                movedSide = true;
                            }
                            if (canWalkTo(ent.x, ent.y + sy, 0.32)) {
                                ent.y += sy;
                                movedSide = true;
                            }
                            return movedSide;
                        };
                        if (!trySide(ent.detourSign)) {
                            ent.detourSign = -ent.detourSign;
                            trySide(ent.detourSign);
                        }
                    }
                }
            } else {
                // Vie autonome / patrouille calme (évite la zone calme si définie)
                const distToTent = safeZone ? Math.hypot(ent.x - safeZone.pos.x, ent.y - safeZone.pos.y) : Infinity;
                const avoidRad = safeZone ? safeZone.avoidRadius : 0;
                const targetInTentZone = safeZone && ent.wanderTargetX !== null && ent.wanderTargetY !== null
                    && Math.hypot(ent.wanderTargetX - safeZone.pos.x, ent.wanderTargetY - safeZone.pos.y) < avoidRad;

                if (targetInTentZone) {
                    ent.wanderTargetX = null;
                    ent.wanderTargetY = null;
                    ent.wanderWait = 0;
                }

                if (ent.wanderTargetX === null || ent.wanderTargetY === null) {
                    if (safeZone && distToTent < avoidRad) {
                        ent.wanderWait = 0;
                        pickEnemyWanderTarget(ent, true);
                    } else {
                        ent.wanderWait = (ent.wanderWait || 0) - dt;
                        if (ent.wanderWait <= 0) {
                            pickEnemyWanderTarget(ent, false);
                        }
                    }
                }

                if (ent.wanderTargetX !== null && ent.wanderTargetY !== null) {
                    const dx = ent.wanderTargetX - ent.x;
                    const dy = ent.wanderTargetY - ent.y;
                    const distToTarget = Math.hypot(dx, dy);
                    if (distToTarget < 0.28) {
                        ent.wanderTargetX = null;
                        ent.wanderTargetY = null;
                        ent.wanderWait = 0.8 + Math.random() * 1.8;
                    } else {
                        const wanderSpeed = (safeZone && distToTent < avoidRad) ? baseSpeed * 0.75 : baseSpeed * 0.52;
                        const step = Math.min(distToTarget, wanderSpeed * dt);
                        const prevX = ent.x;
                        const prevY = ent.y;
                        const vx = (dx / distToTarget) * step;
                        const vy = (dy / distToTarget) * step;
                        if (canWalkTo(ent.x + vx, ent.y, 0.32)) ent.x += vx;
                        if (canWalkTo(ent.x, ent.y + vy, 0.32)) ent.y += vy;
                        if (Math.hypot(ent.x - prevX, ent.y - prevY) < step * 0.2) {
                            ent.wanderTargetX = null;
                            ent.wanderTargetY = null;
                            ent.wanderWait = 0.5 + Math.random() * 1.0;
                        }
                    }
                }
            }

            const attackRange = ent.type === 'boss' ? 1.75 : 1.35;
            ent.attackCooldown = Math.max(0, (ent.attackCooldown || 0) - dt);
            if (!isSafe && gameState.knockdownTimer <= 0 && ent.alerted && distToPlayer < attackRange && ent.attackCooldown <= 0) {
                ent.attackCooldown = ent.attackInterval || 1.6;
                const dmg = ent.damage || (ent.type === 'boss' ? 20 : 12);
                damagePlayer(dmg, ent.label, ent);
            }

            // Attaques à distance du Boss (Feuilles / Ballons rebondissants / Vagues sonores)
            if (ent.type === 'boss' && gameState.knockdownTimer <= 0) {
                const missingRatio = Math.max(0, Math.min(1, 1 - ent.hp / ent.maxHp));
                const attackMode = lvl.bossAttackMode || 'sheets';
                if (attackMode === 'sheets') {
                    ent.throwCooldown = Math.max(0, (ent.throwCooldown ?? 2.2) - dt);
                    if (!isSafe && ent.alerted && distToPlayer > 1.8 && distToPlayer < 8.5 && ent.throwCooldown <= 0 && hasLineOfSight(ent.x, ent.y, p.x, p.y)) {
                        ent.throwCooldown = Math.max(1.5, 3.0 - missingRatio * 1.2);
                        const sheetCount = 1 + Math.floor(missingRatio * 2.5);
                        const projSpeed = (gameState.bossEnraged ? 4.2 : 3.4) + missingRatio * 0.7;
                        const baseAngle = Math.atan2(p.y - ent.y, p.x - ent.x);
                        const spreadStep = 0.18;

                        for (let k = 0; k < sheetCount; k++) {
                            const ang = baseAngle + (k - (sheetCount - 1) / 2) * spreadStep;
                            gameState.bossProjectiles.push({
                                type: 'boss_sheet',
                                x: ent.x,
                                y: ent.y,
                                vx: Math.cos(ang) * projSpeed,
                                vy: Math.sin(ang) * projSpeed,
                                angle: Math.random() * Math.PI * 2,
                                spin: (Math.random() - 0.5) * 10,
                                scale: 0.36,
                                damage: gameState.bossEnraged ? 10 : 7,
                                label: lvl.bossProjectileLabel || '📄 FEUILLE',
                                life: 3.5
                            });
                        }
                    }
                } else if (attackMode === 'gym_bouncers') {
                    ent.throwCooldown = Math.max(0, (ent.throwCooldown ?? 2.1) - dt);
                    if (!isSafe && (ent.alerted || distToPlayer < 12.5) && ent.throwCooldown <= 0 && hasLineOfSight(ent.x, ent.y, p.x, p.y)) {
                        ent.throwCooldown = Math.max(1.8, 2.7 - missingRatio * 0.7);
                        const ballCount = gameState.bossEnraged ? 2 : 1;
                        const projSpeed = gameState.bossEnraged ? 4.6 : 3.9;
                        const baseAngle = Math.atan2(p.y - ent.y, p.x - ent.x);
                        const spreadStep = 0.24;

                        sfx.playGymWhistle();
                        sfx.playBasketballThrow();

                        for (let k = 0; k < ballCount; k++) {
                            const ang = baseAngle + (k - (ballCount - 1) / 2) * spreadStep;
                            gameState.bossProjectiles.push({
                                type: 'gym_bounce_ball',
                                x: ent.x,
                                y: ent.y,
                                vx: Math.cos(ang) * projSpeed,
                                vy: Math.sin(ang) * projSpeed,
                                z: 0.48,
                                vz: 1.3,
                                gravity: 6.0,
                                bouncesLeft: gameState.bossEnraged ? 2 : 1,
                                angle: Math.random() * Math.PI * 2,
                                spin: (Math.random() < 0.5 ? -1 : 1) * 7.5,
                                scale: 0.36,
                                damage: gameState.bossEnraged ? 10 : 8,
                                label: lvl.bossProjectileLabel || '🔴 BALLON',
                                life: 5.5
                            });
                        }
                    }
                } else if (attackMode === 'bell_waves') {
                    if (ent.doubleWaveTimer > 0) {
                        ent.doubleWaveTimer -= dt;
                        if (ent.doubleWaveTimer <= 0) {
                            ent.doubleWaveTimer = 0;
                            if (!isSafe) {
                                spawnBellShockwave(ent, false);
                            }
                        }
                    }

                    if (ent.waveTelegraph > 0) {
                        ent.waveTelegraph -= dt;
                        ent.bellSlamTelegraph = Math.max(0, ent.waveTelegraph);
                        if (ent.waveTelegraph <= 0) {
                            ent.waveTelegraph = 0;
                            ent.bellSlamTelegraph = 0;
                            const isHeavy = Boolean(ent.pendingWaveHeavy);
                            ent.pendingWaveHeavy = false;
                            spawnBellShockwave(ent, isHeavy);
                            if (gameState.bossEnraged && !isHeavy) {
                                ent.doubleWaveTimer = 1.0;
                            }
                        }
                    } else {
                        ent.waveCooldown = Math.max(0, (ent.waveCooldown ?? 2.0) - dt);
                        if (!isSafe && (ent.alerted || distToPlayer < 12.5) && ent.waveCooldown <= 0) {
                            ent.heavyWaveCounter = (ent.heavyWaveCounter || 0) + 1;
                            const isHeavy = (ent.heavyWaveCounter % (gameState.bossEnraged ? 3 : 4)) === 0;
                            ent.pendingWaveHeavy = isHeavy;
                            ent.waveTelegraph = isHeavy ? 0.70 : 0.32;
                            ent.bellSlamTelegraph = ent.waveTelegraph;
                            ent.waveCooldown = Math.max(1.85, 2.9 - missingRatio * 0.9) + (isHeavy ? 0.55 : 0);
                            if (isHeavy) {
                                showArenaToast('🔔 Vague forte ! Saute !');
                            }
                        }
                    }
                }
            }
        }
    });

    // Mise à jour des vagues sonores au sol de La Cloche (Niveau 3 — évitables en sautant)
    for (let i = gameState.bellWaves.length - 1; i >= 0; i--) {
        const wave = gameState.bellWaves[i];
        const prevRadius = wave.radius;
        wave.radius += wave.speed * dt;
        if (wave.radius >= wave.maxRadius) {
            gameState.bellWaves.splice(i, 1);
            continue;
        }
        const distP = Math.hypot(p.x - wave.originX, p.y - wave.originY);
        if (prevRadius - 0.35 <= distP && wave.radius + 0.35 >= distP) {
            if (p.jumpZ >= 0.10) {
                if (!wave.jumpedOver) {
                    wave.jumpedOver = true;
                    sfx.playJumpDodge();
                }
            } else if (!wave.hitPlayer && Math.abs(distP - wave.radius) <= 0.36) {
                wave.hitPlayer = true;
                if (!isSafe && gameState.invincibilityTimer <= 0 && gameState.knockdownTimer <= 0) {
                    damagePlayer(wave.damage, wave.label, {
                        x: wave.originX,
                        y: wave.originY,
                        type: 'boss',
                        canKnockdown: wave.canKnockdown,
                        knockdownDuration: wave.knockdownDuration,
                        knockdownCd: 0
                    });
                }
            }
        }
    }

    // Mise à jour des projectiles lancés par les Boss et ennemis (y compris ballons rebondissants)
    for (let i = gameState.bossProjectiles.length - 1; i >= 0; i--) {
        const proj = gameState.bossProjectiles[i];
        const prevX = proj.x;
        const prevY = proj.y;
        proj.x += proj.vx * dt;
        proj.y += proj.vy * dt;
        proj.angle += (proj.spin || 0) * dt;
        proj.life -= dt;

        if (proj.life <= 0) {
            gameState.bossProjectiles.splice(i, 1);
            continue;
        }

        if (proj.bouncesLeft !== undefined) {
            let bounced = false;
            if (isFullWallAt(proj.x, prevY, 0.14)) {
                proj.vx = -proj.vx;
                proj.x = prevX;
                bounced = true;
            }
            if (isFullWallAt(proj.x, proj.y, 0.14)) {
                proj.vy = -proj.vy;
                proj.y = prevY;
                bounced = true;
            }
            if (bounced) {
                proj.bouncesLeft--;
                if (proj.bouncesLeft < 0) {
                    gameState.bossProjectiles.splice(i, 1);
                    continue;
                }
                sfx.playBallBounce();
            }

            proj.z = (proj.z ?? 0.45) + (proj.vz || 0) * dt;
            proj.vz = (proj.vz || 0) - (proj.gravity || 6.0) * dt;
            if (proj.z <= 0.14) {
                proj.z = 0.14;
                proj.vz = Math.max(1.5, Math.abs(proj.vz) * 0.85);
                sfx.playBallBounce();
            }
        } else if (!canWalkTo(proj.x, proj.y, 0.08)) {
            gameState.bossProjectiles.splice(i, 1);
            continue;
        }

        const jumpedOverLowBall = proj.bouncesLeft !== undefined && (proj.z ?? 0.5) < 0.22 && p.jumpZ >= 0.24;
        if (!isSafe && gameState.invincibilityTimer <= 0 && gameState.knockdownTimer <= 0 && !jumpedOverLowBall && Math.hypot(proj.x - p.x, proj.y - p.y) < 0.45) {
            damagePlayer(proj.damage, proj.label, proj);
            gameState.bossProjectiles.splice(i, 1);
        }
    }

    // Calcul fluide de la proximité du Boss (effets visuels & pensées envahissantes)
    const activeBoss = gameState.entities.find(e => e.type === 'boss' && e.hp > 0);
    let targetProx = 0;
    if (activeBoss) {
        gameState.bossDistance = Math.hypot(activeBoss.x - p.x, activeBoss.y - p.y);
        if (!isSafe) {
            targetProx = Math.max(0, Math.min(1, (6.2 - gameState.bossDistance) / (6.2 - 1.8)));
        }
    } else {
        gameState.bossDistance = Infinity;
    }
    gameState.bossProximity += (targetProx - gameState.bossProximity) * Math.min(1, dt * 4.5);
    if (gameState.bossProximity < 0.005 && targetProx === 0) {
        gameState.bossProximity = 0;
    }

    updateHUD();

    const heatNow = Math.round(gameState.overheat);
    if (
        lvl.id > 0 &&
        heatNow >= 40 &&
        heatNow < 70 &&
        !gameState.preventionAskedByLevel[lvl.id] &&
        !gameState.paused &&
        !gameState.wheelOpen &&
        !hasAnyBlockingModalOpen() &&
        !isSafe &&
        !lvl.isPlayerLockedInStation() &&
        gameState.knockdownTimer <= 0
    ) {
        openAngerPreventionModal();
    }
}

function rotatePlayer(angle) {
    if (getActiveLevel().isPlayerLockedInStation() || gameState.knockdownTimer > 0) return;
    const p = gameState.player;
    const oldDirX = p.dirX;
    p.dirX = p.dirX * Math.cos(angle) - p.dirY * Math.sin(angle);
    p.dirY = oldDirX * Math.sin(angle) + p.dirY * Math.cos(angle);
    const oldPlaneX = p.planeX;
    p.planeX = p.planeX * Math.cos(angle) - p.planeY * Math.sin(angle);
    p.planeY = oldPlaneX * Math.sin(angle) + p.planeY * Math.cos(angle);
}
