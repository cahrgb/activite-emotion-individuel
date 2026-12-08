// Vérifie si une case (x, y) avec marge de collision est libre (aucun mur autour)
function canWalkTo(nx, ny, margin = 0.24) {
    if (nx < 1 || nx >= 15 || ny < 1 || ny >= 15) return false;
    const worldMap = getActiveMap();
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
        return worldMap[mx] !== undefined && worldMap[mx][my] === 0;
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

// Garantit qu'un monstre n'apparaît JAMAIS dans un mur ni empilé sur un autre
function getSafeMapPosition(prefX, prefY, minPlayerDist = 2.0, minEntityDist = 1.2) {
    const p = gameState.player;
    const isFarFromEntities = (cx, cy) => gameState.entities.every(
        ent => ent.hp <= 0 || Math.hypot(cx - ent.x, cy - ent.y) >= minEntityDist
    );

    if (canWalkTo(prefX, prefY, 0.36) && Math.hypot(prefX - p.x, prefY - p.y) >= minPlayerDist && isFarFromEntities(prefX, prefY)) {
        return { x: prefX, y: prefY };
    }

    const playerSafeCandidates = [];
    for (let r = 1; r < 15; r++) {
        for (let c = 1; c < 15; c++) {
            const cx = r + 0.5;
            const cy = c + 0.5;
            if (canWalkTo(cx, cy, 0.36) && Math.hypot(cx - p.x, cy - p.y) >= minPlayerDist) {
                playerSafeCandidates.push({ x: cx, y: cy, dist: Math.hypot(cx - prefX, cy - prefY) });
            }
        }
    }
    const spacedCandidates = playerSafeCandidates.filter(cand => isFarFromEntities(cand.x, cand.y));
    const pool = spacedCandidates.length > 0 ? spacedCandidates : playerSafeCandidates;
    pool.sort((a, b) => a.dist - b.dist);
    return pool.length > 0 ? { x: pool[0].x, y: pool[0].y } : { x: 7.5, y: 7.5 };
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

// --- Initialisation des entités selon le round (1: Facile, 2: Difficile, 3: Boss) ---
function startRound(roundNum) {
    const roundsCfg = getActiveRoundsConfig();
    const scenarios = getActiveScenarios();
    const safeRound = roundsCfg[roundNum] ? roundNum : 1;
    const cfg = roundsCfg[safeRound];

    gameState.currentRound = safeRound;
    gameState.pendingNextRound = null;
    gameState.entities = [];
    gameState.bossProjectiles = [];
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
            const safePos = getSafeMapPosition(pos.x, pos.y, 2.2, 1.2);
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

// Fait apparaître le Boss du niveau actif sur une case garantie hors des murs
function spawnBossDesBugs(cfg = getActiveRoundsConfig()[3]) {
    if (gameState.bossSpawned) return;
    const lvl = getActiveLevel();
    gameState.bossSpawned = true;
    gameState.bossEnraged = false;
    gameState.bossProximity = 0;
    gameState.bossDistance = Infinity;
    gameState.bossMaxHp = cfg.bossHp;
    gameState.bossHp = cfg.bossHp;

    const pref = cfg.bossPosition || { x: 5.5, y: 7.5 };
    const safeBossPos = getSafeMapPosition(pref.x, pref.y, 3.0, 1.2);

    gameState.entities.push({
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
        knockdownDuration: cfg.bossKnockdownDuration || 2.4,
        knockdownCd: 2.0,
        bellSlamCooldown: 6.0,
        bellSlamTelegraph: 0
    });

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

    if (lvl.id === 2) {
        sfx.playSchoolBellToll();
        showArenaToast("🔔⚡ LA CLOCHE S'EMBALLE !");
        return;
    }

    const minionSpecs = cfg.enrageMinions || [
        { scIdx: 1, pos: { x: 2.5, y: 3.5 } },
        { scIdx: 9, pos: { x: 2.5, y: 12.5 } }
    ];
    minionSpecs.forEach((spec, idx) => {
        const safePos = getSafeMapPosition(spec.pos.x, spec.pos.y, 2.2, 1.2);
        const template = scenarios[spec.scIdx % scenarios.length];
        gameState.entities.push(createBugEntity(template, safePos, {
            hp: 30,
            damage: 12,
            speed: 1.05,
            attackInterval: 1.6,
            initialCooldown: 1.2,
            aggroRange: 4.2,
            deaggroRange: 5.8,
            scale: 0.88
        }, idx * 1.4, true));
    });

    if (lvl.id === 2) {
        sfx.playSchoolBellToll();
        showArenaToast("🔔⚡ LA CLOCHE HURLE ! 2 Inquiétudes en renfort !");
    } else {
        sfx.playBossEntrance();
        showArenaToast("📝⚡ L'EXAMEN S'EMBALLE ! 2 Bugs en renfort !");
    }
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
    if (gameState.paused || gameState.knockdownTimer > 0 || gameState.knockdownImmunity > 0 || lvl.isPlayerSafeInStation()) {
        return;
    }
    if (gameState.swingState.onSwing && typeof exitCourtyardSwing === 'function') {
        exitCourtyardSwing(true);
    }
    gameState.knockdownTimer = duration;
    gameState.knockdownDuration = duration;
    gameState.knockdownTiltDir = Math.random() < 0.5 ? -1 : 1;
    gameState.knockdownsSurvived++;
    gameState.keys.shoot = false;
    sfx.playKnockdownThud();
    showArenaToast(`💥 ${attackerLabel} t'a mis(e) à terre (${duration.toFixed(1)}s) !`);
    updateHUD();
}

function damagePlayer(heatAmount, attackerLabel, attackerEnt = null) {
    const lvl = getActiveLevel();
    if (gameState.paused || lvl.isPlayerSafeInStation()) return;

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
                ? `🚲💥 Tombé du vélo ! (-1.5s !)`
                : (fellFromSwing ? `🪁💥 Éjecté de la balançoire ! (-1.5s !)` : `🔥 ${attackerLabel} (-1.5s !)`)
        );
        updateHUD();
    } else {
        addHeat(heatAmount);
        const applied = gameState.stationState.lizardEquipped ? Math.round(heatAmount * 0.75) : heatAmount;
        showArenaToast(
            fellFromBike
                ? `🚲💥 Tombé du vélo ! (+${applied}%)`
                : (fellFromSwing ? `🪁💥 Éjecté de la balançoire ! (+${applied}%)` : `🔥 ${attackerLabel} (+${applied}%)`)
        );
    }

    if (attackerEnt && attackerEnt.canKnockdown && (attackerEnt.knockdownCd || 0) <= 0) {
        attackerEnt.knockdownCd = attackerEnt.knockdownCooldown || 6.5;
        triggerKnockdown(attackerEnt.knockdownDuration || 2.4, attackerLabel);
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
 * TIR AU FUSIL À EAU (HYDRO-BLASTER)
 ***********************************************************************/
function shootWaterGun() {
    if (gameState.paused || gameState.knockdownTimer > 0) return;
    const lvl = getActiveLevel();
    const st = gameState.stationState;
    if (!lvl.canShoot()) return;

    const now = performance.now();
    if (now - gameState.lastShotTime < 210) return;
    gameState.lastShotTime = now;

    if (st.sensoryTimer > 0) {
        sfx.playDenied();
        showArenaToast("🧸 Mains occupées ! Fusil en pause");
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
        showArenaToast("🔥 Fusil à 100°C !");
        return;
    }

    sfx.playWaterShot();
    gameState.player.shootAnim = 1.0;
    addHeat(2.0);

    const dropletPalette = ['#67e8f9', '#22d3ee', '#e0f2fe'];
    for (let i = 0; i < 16; i++) {
        gameState.waterParticles.push({
            x: canvas.width * 0.5 + (Math.random() - 0.5) * 10,
            y: canvas.height - 148,
            vx: (Math.random() - 0.5) * 3.8,
            vy: -7.5 - Math.random() * 5.5,
            size: 3.5 + Math.random() * 4.5,
            alpha: 1,
            isSteam: false,
            color: dropletPalette[i % dropletPalette.length]
        });
    }

    checkWaterHitOnEntities();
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

function findAimedEntity() {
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

        const aimTol = ent.type === 'boss'
            ? Math.min(0.45, 0.26 + 0.35 / Math.max(1.2, dist))
            : 0.22;
        if (Math.abs(diff) < aimTol && dist < 9.5 && dist < minDistance && hasLineOfSight(p.x, p.y, ent.x, ent.y)) {
            minDistance = dist;
            closestEntity = ent;
        }
    });

    return closestEntity;
}

function checkWaterHitOnEntities() {
    const closestEntity = findAimedEntity();
    const lvl = getActiveLevel();

    if (closestEntity) {
        closestEntity.hitFlash = 0.25;
        if (!lvl.isPlayerSafeInStation()) {
            closestEntity.alerted = true;
            closestEntity.provokedTimer = 4.0;
            closestEntity.wanderTargetX = null;
            closestEntity.wanderTargetY = null;
        }
        if (closestEntity.type === 'bug') {
            closestEntity.hp -= 15;
            if (closestEntity.hp <= 0) {
                gameState.totalBugsDefeatedAllRounds++;
                if (closestEntity.isBossMinion) {
                    showArenaToast('💦 Renfort nettoyé !');
                } else {
                    gameState.bugsDefeated++;
                    const remaining = Math.max(0, gameState.totalBugsToDefeat - gameState.bugsDefeated);
                    if (remaining > 0) {
                        const verbLabel = lvl.id === 2 ? 'Inquiétude apaisée !' : 'Bug nettoyé !';
                        showArenaToast(`💦 ${verbLabel} (${gameState.bugsDefeated}/${gameState.totalBugsToDefeat})`);
                    } else {
                        onRoundCleared();
                        return;
                    }
                }
            }
        } else if (closestEntity.type === 'boss') {
            damageBoss(5);
        }
        updateHUD();
    }
}

/***********************************************************************
 * BOUCLE PRINCIPALE DE MISE À JOUR (MOUVEMENTS, IA BUGS, COOLDOWN)
 ***********************************************************************/
let lastFrameTime = performance.now();

function updateGame(dt) {
    if (gameState.paused) return;

    const p = gameState.player;
    const keys = gameState.keys;
    const st = gameState.stationState;
    const lvl = getActiveLevel();
    const isSafe = lvl.isPlayerSafeInStation();

    // 1. Décrément des recharges des Moyens internes, mise à terre et timers du niveau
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
            showArenaToast('💪 Tu te relèves !');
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
        document.getElementById('boilingCountdownText').textContent = `🔥 100°C — FUSIL BLOQUÉ — ${secLeft}s`;

        if (gameState.boilingCooldownTimer <= 0) {
            triggerGameOver();
            return;
        }
    }

    // 4. Animation du recul de tir
    if (p.shootAnim > 0) {
        p.shootAnim = Math.max(0, p.shootAnim - dt * 5);
    }

    // 5. Déplacement et Rotation du joueur dans le monde 3D
    const speedFactor = st.lizardEquipped ? 0.58 : 1.0;
    const moveSpeed = dt * 3.8 * speedFactor;
    const rotSpeed = dt * 2.4;
    let moved = false;
    const isLocked = lvl.isPlayerLockedInStation();

    if (!isLocked && gameState.knockdownTimer <= 0) {
        if (keys.up) {
            const nx = p.x + p.dirX * moveSpeed;
            const ny = p.y + p.dirY * moveSpeed;
            if (canWalkTo(nx, p.y)) p.x = nx;
            if (canWalkTo(p.x, ny)) p.y = ny;
            moved = true;
        }
        if (keys.down) {
            const nx = p.x - p.dirX * moveSpeed;
            const ny = p.y - p.dirY * moveSpeed;
            if (canWalkTo(nx, p.y)) p.x = nx;
            if (canWalkTo(p.x, ny)) p.y = ny;
            moved = true;
        }
        if (keys.strafeLeft) {
            const nx = p.x - p.planeX * moveSpeed;
            const ny = p.y - p.planeY * moveSpeed;
            if (canWalkTo(nx, p.y)) p.x = nx;
            if (canWalkTo(p.x, ny)) p.y = ny;
            moved = true;
        }
        if (keys.strafeRight) {
            const nx = p.x + p.planeX * moveSpeed;
            const ny = p.y + p.planeY * moveSpeed;
            if (canWalkTo(nx, p.y)) p.x = nx;
            if (canWalkTo(p.x, ny)) p.y = ny;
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
                ? '💫 Tu es à terre ! Ouvre la roue (Clic droit) pour te relever'
                : lvl.getLockedMoveHint()
        );
    }

    if (moved) {
        p.walkBob += dt * 10 * speedFactor;
    }

    // Application du rebond (knockback) avec collision murale et amortissement fluide
    if (!isLocked && (p.knockbackX !== 0 || p.knockbackY !== 0)) {
        const kx = p.x + p.knockbackX * dt;
        const ky = p.y + p.knockbackY * dt;
        if (canWalkTo(kx, p.y)) p.x = kx;
        if (canWalkTo(p.x, ky)) p.y = ky;

        const damping = Math.exp(-8.5 * dt);
        p.knockbackX *= damping;
        p.knockbackY *= damping;
        if (Math.hypot(p.knockbackX, p.knockbackY) < 0.08) {
            p.knockbackX = 0;
            p.knockbackY = 0;
        }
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
                    if (distToPlayer > 1.6 && distToPlayer < 8.5 && ent.rangedCooldown <= 0 && hasLineOfSight(ent.x, ent.y, p.x, p.y)) {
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
                    if (canWalkTo(ent.x + vx, ent.y, 0.32)) ent.x += vx;
                    if (canWalkTo(ent.x, ent.y + vy, 0.32)) ent.y += vy;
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
            if (!isSafe && ent.alerted && distToPlayer < attackRange && ent.attackCooldown <= 0) {
                ent.attackCooldown = ent.attackInterval || 1.6;
                const dmg = ent.damage || (ent.type === 'boss' ? 20 : 12);
                damagePlayer(dmg, ent.label, ent);
            }

            // Attaques à distance du Boss (Feuilles d'examen en Niveau 1 / Ondes sonores + choc Cloche en Niveau 2)
            if (ent.type === 'boss') {
                ent.throwCooldown = Math.max(0, (ent.throwCooldown ?? 1.8) - dt);
                if (!isSafe && ent.alerted && distToPlayer > 1.8 && distToPlayer < 8.5 && ent.throwCooldown <= 0 && hasLineOfSight(ent.x, ent.y, p.x, p.y)) {
                    const missingRatio = Math.max(0, Math.min(1, 1 - ent.hp / ent.maxHp));
                    ent.throwCooldown = Math.max(1.0, 2.5 - missingRatio * 1.5);
                    const sheetCount = 1 + Math.floor(missingRatio * (lvl.id === 2 ? 3 : 4));
                    const projSpeed = (gameState.bossEnraged ? 5.0 : 4.0) + missingRatio * 1.0;
                    const baseAngle = Math.atan2(p.y - ent.y, p.x - ent.x);
                    const spreadStep = 0.16;

                    if (lvl.id === 2) {
                        sfx.playSchoolBellToll();
                    }

                    for (let k = 0; k < sheetCount; k++) {
                        const ang = baseAngle + (k - (sheetCount - 1) / 2) * spreadStep;
                        gameState.bossProjectiles.push({
                            type: lvl.id === 2 ? 'bell_wave' : 'boss_sheet',
                            x: ent.x,
                            y: ent.y,
                            vx: Math.cos(ang) * projSpeed,
                            vy: Math.sin(ang) * projSpeed,
                            angle: lvl.id === 2 ? ang : Math.random() * Math.PI * 2,
                            spin: lvl.id === 2 ? 0 : (Math.random() - 0.5) * 10,
                            scale: lvl.id === 2 ? 0.42 : 0.36,
                            damage: gameState.bossEnraged ? 14 : 10,
                            label: lvl.bossProjectileLabel || "📄 FEUILLE D'EXAMEN",
                            life: 3.5
                        });
                    }
                }

                // Onde de choc sonore de la Cloche (peut mettre à terre même de loin)
                if (lvl.id === 2 && ent.canKnockdown) {
                    ent.bellSlamCooldown = Math.max(0, (ent.bellSlamCooldown ?? 6.0) - dt);
                    if (ent.bellSlamTelegraph > 0) {
                        ent.bellSlamTelegraph -= dt;
                        if (ent.bellSlamTelegraph <= 0) {
                            ent.bellSlamTelegraph = 0;
                            sfx.playSchoolBellToll();
                            if (!isSafe) {
                                damagePlayer(10, "🔔 SONNERIE DE LA CLOCHE", ent);
                                triggerKnockdown(ent.knockdownDuration || 2.4, "🔔 SONNERIE DE LA CLOCHE");
                            }
                        }
                    } else if (!isSafe && ent.bellSlamCooldown <= 0) {
                        ent.bellSlamTelegraph = 1.0;
                        ent.bellSlamCooldown = gameState.bossEnraged ? 6.5 : 8.5;
                        showArenaToast("🔔⚡ LA CLOCHE VA SONNER FORT !");
                    }
                }
            }
        }
    });

    // Mise à jour des projectiles lancés par les Boss et Inquiétudes
    for (let i = gameState.bossProjectiles.length - 1; i >= 0; i--) {
        const proj = gameState.bossProjectiles[i];
        proj.x += proj.vx * dt;
        proj.y += proj.vy * dt;
        proj.angle += (proj.spin || 0) * dt;
        proj.life -= dt;

        if (proj.life <= 0 || !canWalkTo(proj.x, proj.y, 0.08)) {
            gameState.bossProjectiles.splice(i, 1);
            continue;
        }

        if (!isSafe && Math.hypot(proj.x - p.x, proj.y - p.y) < 0.45) {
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
