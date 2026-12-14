/***********************************************************************
 * DESSIN DES 3 ARMES À EAU (PISTOLET / MITRAILLETTE / MÉGA-CANON) + ARSENAL
 ***********************************************************************/
const WEAPON_SVG_ICONS = {
    pistol: `
        <svg viewBox="0 0 64 36" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
            <!-- Réservoir d'eau transparent sur le dessus -->
            <rect x="16" y="4" width="24" height="9" rx="4.5" fill="#0c4a6e" stroke="#67e8f9" stroke-width="1.6"/>
            <rect x="18" y="6.5" width="20" height="5" rx="2.5" fill="#22d3ee"/>
            <rect x="20" y="7" width="13" height="1.8" rx="0.9" fill="#e0f2fe" opacity="0.8"/>
            <!-- Poignée & pontet -->
            <path d="M14 21 L23 21 L19.5 33 L11.5 33 Z" fill="#334155" stroke="#0f172a" stroke-width="1.6" stroke-linejoin="round"/>
            <path d="M23 21 L31 21 L29 27 L21.5 27" stroke="#64748b" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"/>
            <path d="M25.5 21.5 L24.5 25" stroke="#22d3ee" stroke-width="1.8" stroke-linecap="round"/>
            <!-- Corps principal du pistolet à eau -->
            <rect x="11" y="12" width="36" height="10" rx="3" fill="#0284c7" stroke="#0f172a" stroke-width="1.6"/>
            <rect x="14" y="14.5" width="28" height="3" rx="1.5" fill="#38bdf8" opacity="0.65"/>
            <!-- Buse avant -->
            <rect x="47" y="13.5" width="8" height="7" rx="1.5" fill="#1e293b" stroke="#0f172a" stroke-width="1.4"/>
            <path d="M55 12.5 L60 14 L60 20 L55 21.5 Z" fill="#22d3ee" stroke="#0f172a" stroke-width="1.4" stroke-linejoin="round"/>
            <circle cx="15" cy="17" r="1.5" fill="#e0f2fe"/>
        </svg>`,
    smg: `
        <svg viewBox="0 0 64 36" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
            <!-- Crosse compacte -->
            <path d="M3 13 L11 13 L11 23 L5 23 L3 20 Z" fill="#334155" stroke="#0f172a" stroke-width="1.5" stroke-linejoin="round"/>
            <!-- Poignée arrière & poignée avant -->
            <path d="M13 21 L21 21 L18.5 33 L11.5 33 Z" fill="#334155" stroke="#0f172a" stroke-width="1.5" stroke-linejoin="round"/>
            <rect x="36" y="21" width="6" height="10" rx="1.5" fill="#475569" stroke="#0f172a" stroke-width="1.4"/>
            <!-- Bonbonne pressurisée latérale -->
            <rect x="23" y="21" width="11" height="12" rx="3" fill="#0c4a6e" stroke="#f59e0b" stroke-width="1.5"/>
            <rect x="25" y="23" width="7" height="8" rx="1.5" fill="#22d3ee"/>
            <rect x="26" y="24" width="2" height="6" rx="1" fill="#e0f2fe" opacity="0.8"/>
            <!-- Rail supérieur -->
            <rect x="14" y="7" width="24" height="4" rx="1.5" fill="#1e293b" stroke="#0f172a" stroke-width="1.3"/>
            <rect x="18" y="8" width="16" height="1.8" rx="0.9" fill="#fbbf24"/>
            <!-- Châssis ambre/orange -->
            <rect x="10" y="11" width="32" height="11" rx="2.5" fill="#f59e0b" stroke="#0f172a" stroke-width="1.6"/>
            <rect x="13" y="13.5" width="24" height="3" rx="1.2" fill="#fde68a" opacity="0.65"/>
            <!-- Long canon perforé -->
            <rect x="42" y="12.5" width="14" height="7.5" rx="1.5" fill="#1e293b" stroke="#0f172a" stroke-width="1.5"/>
            <rect x="44.5" y="14.8" width="2.5" height="3" rx="0.6" fill="#f59e0b"/>
            <rect x="48.5" y="14.8" width="2.5" height="3" rx="0.6" fill="#f59e0b"/>
            <rect x="52.5" y="14.8" width="2" height="3" rx="0.6" fill="#f59e0b"/>
            <!-- Buse rapide -->
            <rect x="56" y="13.5" width="6" height="5.5" rx="1.5" fill="#f59e0b" stroke="#0f172a" stroke-width="1.4"/>
        </svg>`,
    cannon: `
        <svg viewBox="0 0 64 36" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
            <!-- Poignée lourde arrière & poignée avant -->
            <path d="M10 23 L19 23 L17 34 L9 34 Z" fill="#334155" stroke="#0f172a" stroke-width="1.6" stroke-linejoin="round"/>
            <rect x="33" y="25" width="8" height="8" rx="2" fill="#475569" stroke="#0f172a" stroke-width="1.5"/>
            <!-- Châssis blindé rouge -->
            <rect x="5" y="8" width="40" height="18" rx="4" fill="#dc2626" stroke="#0f172a" stroke-width="1.8"/>
            <!-- Grand réservoir cylindrique bleu central -->
            <rect x="13" y="11" width="22" height="12" rx="3" fill="#082f49" stroke="#fbbf24" stroke-width="1.5"/>
            <rect x="15" y="13" width="18" height="8" rx="2" fill="#38bdf8"/>
            <rect x="16.5" y="14" width="13" height="2.2" rx="1" fill="#e0f2fe" opacity="0.85"/>
            <!-- Pistons hydrauliques dorés -->
            <rect x="37" y="9.5" width="8" height="4.5" rx="1.2" fill="#fbbf24" stroke="#0f172a" stroke-width="1.3"/>
            <rect x="37" y="20" width="8" height="4.5" rx="1.2" fill="#fbbf24" stroke="#0f172a" stroke-width="1.3"/>
            <!-- Large bouche évasée du Méga-Canon -->
            <path d="M45 10 L59 6.5 L61 9 L61 25 L59 27.5 L45 24 Z" fill="#f59e0b" stroke="#0f172a" stroke-width="1.7" stroke-linejoin="round"/>
            <path d="M46 12.5 L57 10.5 L57 23.5 L46 21.5 Z" fill="#991b1b" opacity="0.6"/>
            <rect x="58.5" y="10" width="3" height="14" rx="1" fill="#e0f2fe"/>
        </svg>`
};

function getWeaponSvgIcon(weaponId, className = 'weapon-svg-icon') {
    const raw = WEAPON_SVG_ICONS[weaponId] || WEAPON_SVG_ICONS.pistol;
    return raw.replace('<svg ', `<svg class="${className}" `);
}

let _lastWeaponHudKey = '';
let _lastPauseWeaponKey = '';
let _lastHelpArsenalKey = '';

window.selectWeaponById = function(weaponId) {
    if (!WEAPONS[weaponId]) return false;
    const unlocked = gameState.unlockedWeapons || ['pistol'];
    if (!unlocked.includes(weaponId)) return false;
    if (gameState.activeWeaponId === weaponId) return true;
    gameState.activeWeaponId = weaponId;
    gameState.weaponSwitchAnim = 1.0;
    gameState.lastWeaponSwitchTime = performance.now();
    if (typeof sfx !== 'undefined' && sfx.playWeaponSwitch) sfx.playWeaponSwitch();
    updateWeaponMenuUI(true);
    if (typeof updateHUD === 'function') updateHUD();
    return true;
};

function updateWeaponMenuUI(force = false) {
    const unlocked = gameState.unlockedWeapons || ['pistol'];
    const activeId = gameState.activeWeaponId || 'pistol';
    const lvl = typeof getActiveLevel === 'function' ? getActiveLevel() : null;
    const showHud = Boolean(
        unlocked.length > 1 &&
        ((lvl && !lvl.isPrologue && gameState.hasWaterGun) ||
         (lvl && lvl.isPrologue && gameState.morningIntro && gameState.morningIntro.completed))
    );

    // 1. Sélecteur HUD en bas à gauche (vraies icônes SVG)
    const hudEl = document.getElementById('weaponSelectorHUD');
    if (hudEl) {
        const hudKey = `${showHud}|${activeId}|${unlocked.join(',')}`;
        if (force || hudKey !== _lastWeaponHudKey) {
            _lastWeaponHudKey = hudKey;
            hudEl.classList.toggle('hidden', !showHud);
            if (showHud) {
                const slotsEl = document.getElementById('weaponSelectorSlots');
                if (slotsEl) {
                    slotsEl.innerHTML = unlocked.map((wId) => {
                        const wDef = WEAPONS[wId];
                        if (!wDef) return '';
                        const isActive = wId === activeId;
                        return `
                            <div class="weapon-hud-slot ${isActive ? 'is-active' : ''}" style="--weapon-accent: ${wDef.accentColor};">
                                ${getWeaponSvgIcon(wId, 'weapon-svg-hud')}
                                <div class="weapon-hud-meta">
                                    <span class="weapon-hud-name">${wDef.shortName}</span>
                                    <span class="weapon-hud-heat">${wDef.fireRating}</span>
                                </div>
                            </div>
                        `;
                    }).join('');
                }
            }
        }
    }

    // 2. Sélecteur d'arsenal cliquable dans le menu Pause
    const pauseSec = document.getElementById('pauseWeaponSection');
    const pauseGrid = document.getElementById('pauseWeaponGrid');
    if (pauseSec && pauseGrid) {
        const showPauseWeapons = Boolean(
            gameState.hasWaterGun || (gameState.morningIntro && gameState.morningIntro.completed)
        );
        const pauseKey = `${showPauseWeapons}|${activeId}|${unlocked.join(',')}`;
        if (force || pauseKey !== _lastPauseWeaponKey) {
            _lastPauseWeaponKey = pauseKey;
            pauseSec.classList.toggle('hidden', !showPauseWeapons);
            if (showPauseWeapons) {
                pauseGrid.innerHTML = WEAPON_ORDER.map((wId) => {
                    const wDef = WEAPONS[wId];
                    if (!wDef) return '';
                    const isUnlocked = unlocked.includes(wId);
                    const isActive = wId === activeId;
                    if (!isUnlocked) {
                        return `
                            <div class="weapon-menu-card is-locked" title="Arme secrète cachée dans le Hub">
                                ${getWeaponSvgIcon(wId, 'weapon-svg-menu')}
                                <span class="text-[11px] font-bold text-stone-500 leading-tight">🔒 Secret</span>
                            </div>
                        `;
                    }
                    return `
                        <button type="button" onclick="event.stopPropagation(); selectWeaponById('${wId}')" class="weapon-menu-card ${isActive ? 'is-active' : ''}" style="--weapon-accent: ${wDef.accentColor};">
                            ${getWeaponSvgIcon(wId, 'weapon-svg-menu')}
                            <span class="text-xs font-bold ${isActive ? 'text-white' : 'text-stone-300'} leading-tight">${wDef.shortName}</span>
                            <span class="text-[10px] leading-none">${wDef.fireRating}</span>
                        </button>
                    `;
                }).join('');
            }
        }
    }

    // 3. Aperçu Arsenal dans le Guide (#helpModal)
    const helpArsenal = document.getElementById('helpArsenalSection');
    if (helpArsenal) {
        const helpKey = `${activeId}|${unlocked.join(',')}`;
        if (force || helpKey !== _lastHelpArsenalKey) {
            _lastHelpArsenalKey = helpKey;
            helpArsenal.innerHTML = `
                <div class="doom-inset p-2.5 rounded-lg border border-stone-700/80 mb-3">
                    <div class="flex items-center justify-between mb-2">
                        <span class="font-pixel text-[9px] sm:text-[10px] text-amber-300">ARSENAL À EAU</span>
                        <span class="text-[11px] text-stone-400">Molette / C pour changer</span>
                    </div>
                    <div class="grid grid-cols-3 gap-2">
                        ${WEAPON_ORDER.map((wId) => {
                            const wDef = WEAPONS[wId];
                            if (!wDef) return '';
                            const isUnlocked = unlocked.includes(wId);
                            const isActive = wId === activeId;
                            if (!isUnlocked) {
                                return `
                                    <div class="weapon-menu-card is-locked">
                                        ${getWeaponSvgIcon(wId, 'weapon-svg-menu')}
                                        <span class="text-[11px] font-bold text-stone-500">🔒 Secret</span>
                                    </div>
                                `;
                            }
                            return `
                                <div class="weapon-menu-card ${isActive ? 'is-active' : ''}" style="--weapon-accent: ${wDef.accentColor};">
                                    ${getWeaponSvgIcon(wId, 'weapon-svg-menu')}
                                    <span class="text-xs font-bold text-stone-100 leading-tight">${wDef.shortName}</span>
                                    <span class="text-[10px] leading-none text-amber-300">Chaleur ${wDef.fireRating}</span>
                                </div>
                            `;
                        }).join('')}
                    </div>
                </div>
            `;
        }
    }
}

function drawWeaponSelectorHUD(w, h) {
    updateWeaponMenuUI();
}

function drawWaterGunHUD(w, h) {
    if (!gameState.hasWaterGun || getActiveLevel().isPrologue) return;
    const p = gameState.player;
    const weapon = typeof getActiveWeapon === 'function' ? getActiveWeapon() : { id: 'pistol', accentColor: '#22d3ee' };
    const wId = weapon.id;
    const heat = gameState.overheat;
    const heatRatio = Math.max(0, Math.min(1, heat / 100));
    const isBoiling = gameState.isBoilingLocked || heat >= 100;
    const nowMs = performance.now();

    // Animation de marche + recul du tir + transition de changement d'arme + tremblement ébullition
    const switchDrop = (gameState.weaponSwitchAnim || 0) * 58;
    const recoilScale = wId === 'cannon' ? 32 : (wId === 'smg' ? 8 : 12);
    const cannonBlastShakeX = (wId === 'cannon' && p.shootAnim > 0.15)
        ? Math.sin(nowMs * 0.12) * Math.min(1, p.shootAnim) * 6.5
        : 0;
    const bobX = Math.cos(p.walkBob * 0.5) * 7 + cannonBlastShakeX + (isBoiling ? (Math.random() - 0.5) * 6.5 : 0);
    const bobY = Math.abs(Math.sin(p.walkBob)) * 6 + (p.shootAnim * recoilScale) + switchDrop + (isBoiling ? (Math.random() - 0.5) * 5.5 : 0);

    const gunCenterX = w * 0.5 + bobX;
    const gunBottomY = h + bobY + 8 + (p.jumpZ || 0) * 28;

    // Palette dynamique selon la température
    let waterTop = '#67e8f9';
    let waterBot = '#0284c7';
    let accentColor = weapon.accentColor || '#22d3ee';
    let ventGlow = 'rgba(56, 189, 248, 0.35)';
    if (heat >= 85) {
        waterTop = '#fca5a5';
        waterBot = '#dc2626';
        accentColor = '#ef4444';
        ventGlow = 'rgba(239, 68, 68, 0.95)';
    } else if (heat >= 55) {
        waterTop = '#fdba74';
        waterBot = '#ea580c';
        accentColor = '#f97316';
        ventGlow = 'rgba(249, 115, 22, 0.80)';
    } else if (heat >= 30) {
        waterTop = '#fde047';
        waterBot = '#ca8a04';
        accentColor = '#eab308';
        ventGlow = 'rgba(250, 204, 21, 0.65)';
    }

    ctx.save();
    ctx.lineJoin = 'round';
    ctx.lineCap = 'round';

    const nozzleY = wId === 'cannon' ? gunBottomY - 170 : (wId === 'smg' ? gunBottomY - 162 : gunBottomY - 146);

    // 1. Jet d'eau pressurisé & cône d'éclaboussure vers le viseur lors du tir
    if (p.shootAnim > 0.12 && !isBoiling) {
        const aimX = w * 0.5;
        const aimY = h * 0.50;

        if (wId === 'cannon') {
            const blastT = Math.min(1, p.shootAnim / 1.55);
            const jetAlpha = Math.min(1, blastT * 1.35);
            const prog = 1 - blastT;

            // Halo lumineux radial de bouche qui éclaire le canon
            const muzzleGlow = ctx.createRadialGradient(gunCenterX, nozzleY, 6, gunCenterX, nozzleY, 118);
            muzzleGlow.addColorStop(0, `rgba(255, 255, 255, ${(jetAlpha * 0.95).toFixed(2)})`);
            muzzleGlow.addColorStop(0.28, `rgba(254, 240, 138, ${(jetAlpha * 0.72).toFixed(2)})`);
            muzzleGlow.addColorStop(0.58, `rgba(239, 68, 68, ${(jetAlpha * 0.42).toFixed(2)})`);
            muzzleGlow.addColorStop(1, 'rgba(56, 189, 248, 0)');
            ctx.fillStyle = muzzleGlow;
            ctx.beginPath();
            ctx.arc(gunCenterX, nozzleY, 118, 0, Math.PI * 2);
            ctx.fill();

            // Aura rouge/or externe du méga-jet
            const outerSpreadW = 72 + prog * 26;
            const outerCone = ctx.createLinearGradient(gunCenterX, nozzleY, aimX, aimY);
            outerCone.addColorStop(0, `rgba(239, 68, 68, ${(jetAlpha * 0.62).toFixed(2)})`);
            outerCone.addColorStop(0.45, `rgba(251, 191, 36, ${(jetAlpha * 0.44).toFixed(2)})`);
            outerCone.addColorStop(0.8, `rgba(56, 189, 248, ${(jetAlpha * 0.28).toFixed(2)})`);
            outerCone.addColorStop(1, 'rgba(224, 242, 254, 0)');
            ctx.fillStyle = outerCone;
            ctx.beginPath();
            ctx.moveTo(gunCenterX - 24, nozzleY);
            ctx.lineTo(aimX - outerSpreadW, aimY);
            ctx.lineTo(aimX + outerSpreadW, aimY);
            ctx.lineTo(gunCenterX + 24, nozzleY);
            ctx.closePath();
            ctx.fill();

            // Cône hydro-pressurisé principal (cyan électrique -> blanc)
            const innerSpreadW = 46 + prog * 12;
            const innerCone = ctx.createLinearGradient(gunCenterX, nozzleY, aimX, aimY);
            innerCone.addColorStop(0, `rgba(255, 255, 255, ${(jetAlpha * 0.96).toFixed(2)})`);
            innerCone.addColorStop(0.35, `rgba(186, 230, 253, ${(jetAlpha * 0.80).toFixed(2)})`);
            innerCone.addColorStop(0.75, `rgba(34, 211, 238, ${(jetAlpha * 0.46).toFixed(2)})`);
            innerCone.addColorStop(1, 'rgba(224, 242, 254, 0)');
            ctx.fillStyle = innerCone;
            ctx.beginPath();
            ctx.moveTo(gunCenterX - 15, nozzleY);
            ctx.lineTo(aimX - innerSpreadW, aimY);
            ctx.lineTo(aimX + innerSpreadW, aimY);
            ctx.lineTo(gunCenterX + 15, nozzleY);
            ctx.closePath();
            ctx.fill();

            // Faisceau central ultra-dense + double ruban hélicoïdal d'eau
            ctx.strokeStyle = `rgba(255, 255, 255, ${(jetAlpha * 0.95).toFixed(2)})`;
            ctx.lineWidth = 11 * Math.min(1.15, blastT + 0.25);
            ctx.beginPath();
            ctx.moveTo(gunCenterX, nozzleY);
            ctx.lineTo(aimX + (Math.random() - 0.5) * 6, aimY + 4);
            ctx.stroke();

            [-1, 1].forEach((strand) => {
                ctx.strokeStyle = strand > 0
                    ? `rgba(254, 240, 138, ${(jetAlpha * 0.85).toFixed(2)})`
                    : `rgba(56, 189, 248, ${(jetAlpha * 0.85).toFixed(2)})`;
                ctx.lineWidth = 3.2;
                ctx.beginPath();
                const steps = 10;
                for (let s = 0; s <= steps; s++) {
                    const t = s / steps;
                    const sxBase = gunCenterX + (aimX - gunCenterX) * t;
                    const sy = nozzleY + (aimY - nozzleY) * t;
                    const amp = (14 + t * 22) * blastT;
                    const sx = sxBase + Math.sin(t * Math.PI * 3.5 + nowMs * 0.045) * amp * strand;
                    if (s === 0) ctx.moveTo(sx, sy);
                    else ctx.lineTo(sx, sy);
                }
                ctx.stroke();
            });

            // 3 anneaux d'onde de choc en expansion propulsés vers le viseur
            for (let r = 0; r < 3; r++) {
                const ringT = Math.min(1, prog * 1.15 + r * 0.26);
                const ringAlpha = Math.max(0, (1 - ringT) * jetAlpha);
                if (ringAlpha <= 0.04) continue;
                const rx = gunCenterX + (aimX - gunCenterX) * ringT;
                const ry = nozzleY + (aimY - nozzleY) * ringT;
                const radX = 24 + ringT * 52;
                const radY = 7 + ringT * 18;
                ctx.strokeStyle = r === 0
                    ? `rgba(254, 240, 138, ${(ringAlpha * 0.92).toFixed(2)})`
                    : `rgba(186, 230, 253, ${(ringAlpha * 0.82).toFixed(2)})`;
                ctx.lineWidth = 3.8 - r * 0.7;
                ctx.beginPath();
                ctx.ellipse(rx, ry, radX, radY, 0, 0, Math.PI * 2);
                ctx.stroke();
            }

            // Étoile de souffle style DOOM à la bouche du canon
            if (blastT > 0.32) {
                const starAlpha = Math.min(1, (blastT - 0.32) / 0.68);
                const spikes = 10;
                const outerR = (34 + Math.random() * 14) * starAlpha;
                const innerR = 13 * starAlpha;
                ctx.save();
                ctx.translate(gunCenterX, nozzleY - 4);
                ctx.rotate(nowMs * 0.012);
                ctx.fillStyle = `rgba(254, 249, 195, ${(starAlpha * 0.92).toFixed(2)})`;
                ctx.strokeStyle = `rgba(239, 68, 68, ${(starAlpha * 0.85).toFixed(2)})`;
                ctx.lineWidth = 2.2;
                ctx.beginPath();
                for (let k = 0; k < spikes * 2; k++) {
                    const rad = k % 2 === 0 ? outerR : innerR;
                    const ang = (k * Math.PI) / spikes;
                    if (k === 0) ctx.moveTo(Math.cos(ang) * rad, Math.sin(ang) * rad * 0.65);
                    else ctx.lineTo(Math.cos(ang) * rad, Math.sin(ang) * rad * 0.65);
                }
                ctx.closePath();
                ctx.fill();
                ctx.stroke();
                ctx.restore();
            }

            // Éclat d'impact au point de visée
            if (blastT > 0.38) {
                const burstAlpha = Math.min(1, (blastT - 0.38) / 0.62);
                const burstR = 18 + (1 - burstAlpha) * 32;
                const burstGrad = ctx.createRadialGradient(aimX, aimY, 2, aimX, aimY, burstR);
                burstGrad.addColorStop(0, `rgba(255, 255, 255, ${(burstAlpha * 0.85).toFixed(2)})`);
                burstGrad.addColorStop(0.45, `rgba(56, 189, 248, ${(burstAlpha * 0.55).toFixed(2)})`);
                burstGrad.addColorStop(1, 'rgba(239, 68, 68, 0)');
                ctx.fillStyle = burstGrad;
                ctx.beginPath();
                ctx.arc(aimX, aimY, burstR, 0, Math.PI * 2);
                ctx.fill();
            }
        } else {
            const jetAlpha = Math.min(1, p.shootAnim * 1.1);
            const spreadW = wId === 'smg' ? 18 : 20;
            const baseW = 6;

            const coneGrad = ctx.createLinearGradient(gunCenterX, nozzleY, aimX, aimY);
            coneGrad.addColorStop(0, `rgba(103, 232, 249, ${(jetAlpha * 0.58).toFixed(2)})`);
            coneGrad.addColorStop(0.55, wId === 'smg'
                ? `rgba(251, 191, 36, ${(jetAlpha * 0.30).toFixed(2)})`
                : `rgba(34, 211, 238, ${(jetAlpha * 0.34).toFixed(2)})`);
            coneGrad.addColorStop(1, 'rgba(224, 242, 254, 0)');

            ctx.fillStyle = coneGrad;
            ctx.beginPath();
            ctx.moveTo(gunCenterX - baseW, nozzleY);
            ctx.lineTo(aimX - spreadW, aimY);
            ctx.lineTo(aimX + spreadW, aimY);
            ctx.lineTo(gunCenterX + baseW, nozzleY);
            ctx.closePath();
            ctx.fill();

            ctx.strokeStyle = `rgba(224, 242, 254, ${(jetAlpha * 0.85).toFixed(2)})`;
            ctx.lineWidth = (wId === 'smg' ? 3.5 : 4.0) * Math.min(1.1, p.shootAnim);
            ctx.beginPath();
            ctx.moveTo(gunCenterX, nozzleY);
            ctx.lineTo(aimX + (Math.random() - 0.5) * (wId === 'smg' ? 9 : 4), aimY + 8);
            ctx.stroke();

            // Anneau d'éclaboussure à la bouche du canon
            ctx.strokeStyle = `rgba(165, 243, 252, ${(jetAlpha * 0.72).toFixed(2)})`;
            ctx.lineWidth = 2.0;
            ctx.beginPath();
            ctx.ellipse(gunCenterX, nozzleY - 3, 15 + (1 - Math.min(1, p.shootAnim)) * 10, 6, 0, 0, Math.PI * 2);
            ctx.stroke();
        }
    }

    // 2. Particules de tir d'eau et vapeur brûlante
    for (let i = gameState.waterParticles.length - 1; i >= 0; i--) {
        const pt = gameState.waterParticles[i];
        pt.x += pt.vx;
        pt.y += pt.vy;
        pt.alpha -= pt.decay || (pt.isSteam ? 0.032 : 0.045);

        if (pt.alpha <= 0) {
            gameState.waterParticles.splice(i, 1);
            continue;
        }

        if (pt.isSteam) {
            ctx.beginPath();
            ctx.fillStyle = `rgba(248, 250, 252, ${(pt.alpha * 0.60).toFixed(2)})`;
            ctx.arc(pt.x, pt.y, pt.size * 1.35, 0, Math.PI * 2);
            ctx.fill();
        } else if (pt.isStreak) {
            ctx.save();
            ctx.globalAlpha = Math.max(0, pt.alpha);
            ctx.strokeStyle = pt.color || '#38bdf8';
            ctx.lineWidth = Math.max(2, pt.size * 0.65);
            ctx.beginPath();
            ctx.moveTo(pt.x, pt.y);
            ctx.lineTo(pt.x - pt.vx * 1.6, pt.y - pt.vy * 1.6);
            ctx.stroke();
            ctx.restore();
        } else {
            ctx.beginPath();
            ctx.fillStyle = pt.color || '#22d3ee';
            ctx.globalAlpha = Math.max(0, pt.alpha);
            ctx.arc(pt.x, pt.y, pt.size, 0, Math.PI * 2);
            ctx.fill();
            ctx.fillStyle = '#ffffff';
            ctx.beginPath();
            ctx.arc(pt.x - pt.size * 0.25, pt.y - pt.size * 0.25, Math.max(1, pt.size * 0.35), 0, Math.PI * 2);
            ctx.fill();
            ctx.globalAlpha = 1;
        }
    }

    // Échappement continu de vapeur par la buse ET les évents latéraux dès 65%
    if (heat >= 65 && Math.random() < (isBoiling ? 0.88 : 0.35)) {
        const fromSide = Math.random() < 0.45;
        const sideDir = Math.random() < 0.5 ? -1 : 1;
        gameState.waterParticles.push({
            x: fromSide ? gunCenterX + sideDir * 32 : gunCenterX + (Math.random() - 0.5) * 18,
            y: fromSide ? gunBottomY - 128 : nozzleY,
            vx: fromSide ? sideDir * (1.1 + Math.random() * 1.4) : (Math.random() - 0.5) * 1.4,
            vy: -1.4 - Math.random() * 2.2,
            size: 5 + Math.random() * 6,
            alpha: 0.72,
            isSteam: true
        });
    }

    // 3. Mains gantées style DOOM
    const handOffsetX = wId === 'cannon' ? 98 : (wId === 'smg' ? 88 : 74);
    ctx.strokeStyle = '#0f172a';
    ctx.lineWidth = 2.6;
    [-1, 1].forEach((side) => {
        ctx.save();
        ctx.translate(gunCenterX + side * handOffsetX, gunBottomY - 16);
        ctx.rotate(side * -0.18);
        ctx.fillStyle = '#334155';
        ctx.beginPath();
        ctx.roundRect(-14, -18, 28, 34, 9);
        ctx.fill();
        ctx.stroke();

        ctx.fillStyle = '#475569';
        ctx.beginPath();
        ctx.roundRect(-10, -14, 20, 12, 4);
        ctx.fill();
        ctx.strokeStyle = '#1e293b';
        ctx.lineWidth = 1.6;
        [-5, 0, 5].forEach((fx) => {
            ctx.beginPath();
            ctx.moveTo(fx, -2);
            ctx.lineTo(fx, 10);
            ctx.stroke();
        });
        ctx.restore();
    });

    // 4. Canon & châssis spécifiques à chaque arme
    if (wId === 'smg') {
        // --- MITRAILLETTE À EAU (HYDRO-SMG) : canon perforé long + double bonbonne latérale ---
        // Canon perforé allongé
        ctx.fillStyle = '#1e293b';
        ctx.strokeStyle = '#0f172a';
        ctx.lineWidth = 2.4;
        ctx.beginPath();
        ctx.roundRect(gunCenterX - 14, gunBottomY - 166, 28, 48, 5);
        ctx.fill();
        ctx.stroke();

        // Fentes de refroidissement sur le canon
        ctx.fillStyle = isBoiling ? '#ef4444' : '#f59e0b';
        for (let sy = 0; sy < 4; sy++) {
            ctx.fillRect(gunCenterX - 9, gunBottomY - 154 + sy * 8, 6, 3.5);
            ctx.fillRect(gunCenterX + 3, gunBottomY - 154 + sy * 8, 6, 3.5);
        }

        // Buse rapide orange/ambre
        ctx.fillStyle = isBoiling ? '#dc2626' : '#f59e0b';
        ctx.beginPath();
        ctx.roundRect(gunCenterX - 11, gunBottomY - 172, 22, 10, 4);
        ctx.fill();
        ctx.stroke();

        // Double bonbonne latérale pressurisée
        [-1, 1].forEach((side) => {
            const cx = gunCenterX + side * 56;
            const cy = gunBottomY - 96;
            ctx.fillStyle = '#0f172a';
            ctx.beginPath();
            ctx.roundRect(cx - 11, cy, 22, 56, 7);
            ctx.fill();
            ctx.fillStyle = waterBot;
            ctx.beginPath();
            ctx.roundRect(cx - 8, cy + 8, 16, 42, 5);
            ctx.fill();
            ctx.fillStyle = 'rgba(255,255,255,0.28)';
            ctx.fillRect(cx - 5, cy + 11, 4, 34);
            ctx.strokeStyle = '#f59e0b';
            ctx.lineWidth = 1.8;
            ctx.beginPath();
            ctx.roundRect(cx - 11, cy, 22, 56, 7);
            ctx.stroke();
        });
    } else if (wId === 'cannon') {
        // --- MÉGA-CANON À EAU : large bouche évasée + pistons hydrauliques dorés/rouges ---
        const cannonFiring = p.shootAnim > 0.15 && !isBoiling;
        const pistonKick = Math.min(1, p.shootAnim / 1.55) * 18;

        // Buse évasée massive (s'illumine au tir)
        const cannonTip = ctx.createLinearGradient(gunCenterX - 30, 0, gunCenterX + 30, 0);
        cannonTip.addColorStop(0, cannonFiring ? '#dc2626' : '#991b1b');
        cannonTip.addColorStop(0.5, cannonFiring ? '#fef08a' : '#fbbf24');
        cannonTip.addColorStop(1, cannonFiring ? '#dc2626' : '#991b1b');
        ctx.fillStyle = cannonTip;
        ctx.strokeStyle = '#0f172a';
        ctx.lineWidth = 2.8;
        ctx.beginPath();
        ctx.moveTo(gunCenterX - 28, gunBottomY - 174);
        ctx.lineTo(gunCenterX + 28, gunBottomY - 174);
        ctx.lineTo(gunCenterX + 22, gunBottomY - 146);
        ctx.lineTo(gunCenterX - 22, gunBottomY - 146);
        ctx.closePath();
        ctx.fill();
        ctx.stroke();

        // Orifice géant du canon
        ctx.fillStyle = '#0f172a';
        ctx.beginPath();
        ctx.ellipse(gunCenterX, gunBottomY - 172, 18, 6.5, 0, 0, Math.PI * 2);
        ctx.fill();
        ctx.fillStyle = isBoiling ? '#ef4444' : (cannonFiring ? '#ffffff' : '#e0f2fe');
        ctx.beginPath();
        ctx.ellipse(gunCenterX, gunBottomY - 172, cannonFiring ? 15 : 12, cannonFiring ? 5.2 : 4, 0, 0, Math.PI * 2);
        ctx.fill();

        // Pistons latéraux lourds animés au recul
        [-1, 1].forEach((side) => {
            ctx.fillStyle = cannonFiring ? '#f59e0b' : '#d97706';
            ctx.strokeStyle = '#0f172a';
            ctx.lineWidth = 2.2;
            ctx.beginPath();
            ctx.roundRect(gunCenterX + side * 46 - 8, gunBottomY - 134 + pistonKick, 16, 48, 4);
            ctx.fill();
            ctx.stroke();

            // Lueur rouge/or dans la fente du piston lors du recul
            if (cannonFiring) {
                ctx.fillStyle = 'rgba(254, 240, 138, 0.9)';
                ctx.fillRect(gunCenterX + side * 46 - 5, gunBottomY - 130 + pistonKick, 10, 6);
            }
        });
    } else {
        // --- PISTOLET À EAU COMPACT ---
        const nozzleTipGrad = ctx.createLinearGradient(gunCenterX - 15, 0, gunCenterX + 15, 0);
        nozzleTipGrad.addColorStop(0, isBoiling ? '#b91c1c' : '#0369a1');
        nozzleTipGrad.addColorStop(0.45, isBoiling ? '#f87171' : '#38bdf8');
        nozzleTipGrad.addColorStop(1, isBoiling ? '#991b1b' : '#0c4a6e');
        ctx.fillStyle = nozzleTipGrad;
        ctx.strokeStyle = '#0f172a';
        ctx.lineWidth = 2.4;
        ctx.beginPath();
        ctx.roundRect(gunCenterX - 14, gunBottomY - 150, 28, 16, 5);
        ctx.fill();
        ctx.stroke();

        ctx.fillStyle = '#0f172a';
        ctx.beginPath();
        ctx.ellipse(gunCenterX, gunBottomY - 148, 8.5, 4, 0, 0, Math.PI * 2);
        ctx.fill();
        ctx.fillStyle = isBoiling ? '#ef4444' : (p.shootAnim > 0.2 ? '#e0f2fe' : '#22d3ee');
        ctx.beginPath();
        ctx.ellipse(gunCenterX, gunBottomY - 148, 5.2, 2.2, 0, 0, Math.PI * 2);
        ctx.fill();
    }

    // Collier de refroidissement métallique
    const collarW = wId === 'cannon' ? 32 : 24;
    const collarGrad = ctx.createLinearGradient(gunCenterX - collarW, 0, gunCenterX + collarW, 0);
    collarGrad.addColorStop(0, '#1e293b');
    collarGrad.addColorStop(0.5, '#64748b');
    collarGrad.addColorStop(1, '#1e293b');
    ctx.fillStyle = collarGrad;
    ctx.strokeStyle = '#0f172a';
    ctx.lineWidth = 2.4;
    ctx.beginPath();
    ctx.moveTo(gunCenterX - collarW, gunBottomY - 136);
    ctx.lineTo(gunCenterX + collarW, gunBottomY - 136);
    ctx.lineTo(gunCenterX + collarW + 10, gunBottomY - 116);
    ctx.lineTo(gunCenterX - collarW - 10, gunBottomY - 116);
    ctx.closePath();
    ctx.fill();
    ctx.stroke();

    // Fentes d'aération latérales
    [-1, 1].forEach((side) => {
        for (let v = 0; v < 3; v++) {
            const vx = gunCenterX + side * (16 + v * 3);
            const vy = gunBottomY - 132 + v * 5.5;
            ctx.fillStyle = ventGlow;
            ctx.strokeStyle = '#0f172a';
            ctx.lineWidth = 1.1;
            ctx.beginPath();
            ctx.roundRect(vx - 5, vy, 10, 3.4, 1.5);
            ctx.fill();
            ctx.stroke();
        }
    });

    // 5. Tubes pressurisés latéraux (pistolet / canon)
    if (wId !== 'smg') {
        [-1, 1].forEach((side) => {
            const spread = wId === 'cannon' ? 54 : 42;
            ctx.strokeStyle = '#0f172a';
            ctx.lineWidth = wId === 'cannon' ? 12 : 9;
            ctx.beginPath();
            ctx.moveTo(gunCenterX + side * spread, gunBottomY - 104);
            ctx.quadraticCurveTo(gunCenterX + side * (spread + 26), gunBottomY - 72, gunCenterX + side * (spread + 20), gunBottomY - 26);
            ctx.stroke();

            ctx.strokeStyle = waterBot;
            ctx.lineWidth = wId === 'cannon' ? 7 : 5;
            ctx.beginPath();
            ctx.moveTo(gunCenterX + side * spread, gunBottomY - 104);
            ctx.quadraticCurveTo(gunCenterX + side * (spread + 26), gunBottomY - 72, gunCenterX + side * (spread + 20), gunBottomY - 26);
            ctx.stroke();
        });
    }

    // 6. Châssis principal biseauté style DOOM
    const halfBase = wId === 'cannon' ? 96 : (wId === 'smg' ? 86 : 76);
    const halfTop = wId === 'cannon' ? 54 : 46;
    const bodyGrad = ctx.createLinearGradient(gunCenterX - halfBase, 0, gunCenterX + halfBase, 0);
    bodyGrad.addColorStop(0, wId === 'cannon' ? '#291515' : '#1e293b');
    bodyGrad.addColorStop(0.25, wId === 'smg' ? '#453520' : '#475569');
    bodyGrad.addColorStop(0.5, '#64748b');
    bodyGrad.addColorStop(0.75, '#334155');
    bodyGrad.addColorStop(1, '#0f172a');

    ctx.fillStyle = bodyGrad;
    ctx.strokeStyle = '#0f172a';
    ctx.lineWidth = 2.8;
    ctx.beginPath();
    ctx.moveTo(gunCenterX - halfBase, gunBottomY);
    ctx.lineTo(gunCenterX - halfBase + 18, gunBottomY - 62);
    ctx.lineTo(gunCenterX - halfTop, gunBottomY - 118);
    ctx.lineTo(gunCenterX + halfTop, gunBottomY - 118);
    ctx.lineTo(gunCenterX + halfBase - 18, gunBottomY - 62);
    ctx.lineTo(gunCenterX + halfBase, gunBottomY);
    ctx.closePath();
    ctx.fill();
    ctx.stroke();

    // Rails stabilisateurs latéraux luminescents
    [-1, 1].forEach((side) => {
        ctx.fillStyle = accentColor;
        ctx.strokeStyle = '#0f172a';
        ctx.lineWidth = 1.6;
        ctx.beginPath();
        ctx.moveTo(gunCenterX + side * (halfTop + 6), gunBottomY - 108);
        ctx.lineTo(gunCenterX + side * (halfTop + 12), gunBottomY - 108);
        ctx.lineTo(gunCenterX + side * (halfBase - 10), gunBottomY - 58);
        ctx.lineTo(gunCenterX + side * (halfBase - 16), gunBottomY - 58);
        ctx.closePath();
        ctx.fill();
        ctx.stroke();
    });

    // 7. GRAND RÉSERVOIR CYLINDRIQUE TRANSPARENT AU CENTRE
    const tankW = wId === 'cannon' ? 96 : 82;
    const tankH = 60;
    const tankX = gunCenterX - tankW * 0.5;
    const tankY = gunBottomY - 104;

    ctx.fillStyle = 'rgba(9, 15, 28, 0.92)';
    ctx.beginPath();
    ctx.roundRect(tankX, tankY, tankW, tankH, 9);
    ctx.fill();

    const waveAmp = isBoiling ? 5.5 : (heat >= 60 ? 3.2 : 1.6);
    const waveSpeed = isBoiling ? 0.025 : 0.008;
    const wt = nowMs * waveSpeed;

    ctx.save();
    ctx.beginPath();
    ctx.roundRect(tankX + 3, tankY + 3, tankW - 6, tankH - 6, 7);
    ctx.clip();

    ctx.fillStyle = waterBot;
    ctx.beginPath();
    ctx.moveTo(tankX, tankY + tankH);
    for (let wx = 0; wx <= tankW; wx += 6) {
        const wy = tankY + 12 + Math.sin(wt + 1.4 + wx * 0.14) * waveAmp;
        ctx.lineTo(tankX + wx, wy);
    }
    ctx.lineTo(tankX + tankW, tankY + tankH);
    ctx.closePath();
    ctx.fill();

    const liqGrad = ctx.createLinearGradient(0, tankY + 10, 0, tankY + tankH);
    liqGrad.addColorStop(0, waterTop);
    liqGrad.addColorStop(1, waterBot);
    ctx.fillStyle = liqGrad;
    ctx.beginPath();
    ctx.moveTo(tankX, tankY + tankH);
    for (let wx = 0; wx <= tankW; wx += 5) {
        const wy = tankY + 14 + Math.sin(wt + wx * 0.16) * waveAmp;
        ctx.lineTo(tankX + wx, wy);
    }
    ctx.lineTo(tankX + tankW, tankY + tankH);
    ctx.closePath();
    ctx.fill();

    ctx.strokeStyle = 'rgba(255, 255, 255, 0.72)';
    ctx.lineWidth = 1.6;
    ctx.beginPath();
    for (let wx = 0; wx <= tankW; wx += 5) {
        const wy = tankY + 14 + Math.sin(wt + wx * 0.16) * waveAmp;
        if (wx === 0) ctx.moveTo(tankX + wx, wy);
        else ctx.lineTo(tankX + wx, wy);
    }
    ctx.stroke();

    const activeBubblesCount = isBoiling ? 18 : Math.max(3, Math.floor(heatRatio * 14));
    ctx.fillStyle = isBoiling ? 'rgba(254, 240, 138, 0.92)' : 'rgba(255, 255, 255, 0.68)';
    for (let i = 0; i < activeBubblesCount; i++) {
        const b = gameState.steamBubbles[i];
        b.y -= b.speed * (isBoiling ? 0.055 : 0.018);
        if (b.y < 0.12) {
            b.y = 0.94;
            b.x = 0.12 + Math.random() * 0.76;
        }
        ctx.beginPath();
        ctx.arc(tankX + b.x * tankW, tankY + b.y * tankH, b.r * (isBoiling ? 1.25 : 0.72), 0, Math.PI * 2);
        ctx.fill();
    }

    ctx.fillStyle = 'rgba(255, 255, 255, 0.24)';
    ctx.beginPath();
    ctx.roundRect(tankX + 8, tankY + 6, 9, tankH - 12, 4);
    ctx.fill();
    ctx.restore();

    ctx.strokeStyle = isBoiling ? '#ef4444' : accentColor;
    ctx.lineWidth = 2.6;
    ctx.beginPath();
    ctx.roundRect(tankX, tankY, tankW, tankH, 9);
    ctx.stroke();

    // 8. MINI MANOMÈTRE ANALOGIQUE DE PRESSION SUR L'ÉPAULE DROITE
    const gx = gunCenterX + (wId === 'cannon' ? 68 : 58);
    const gy = gunBottomY - 76;
    const gr = 15;
    ctx.fillStyle = '#1e293b';
    ctx.strokeStyle = '#0f172a';
    ctx.lineWidth = 2.4;
    ctx.beginPath();
    ctx.arc(gx, gy, gr, 0, Math.PI * 2);
    ctx.fill();
    ctx.stroke();

    ctx.fillStyle = '#090d16';
    ctx.beginPath();
    ctx.arc(gx, gy, gr - 3, 0, Math.PI * 2);
    ctx.fill();

    [
        { a0: Math.PI * 0.78, a1: Math.PI * 1.25, col: '#22d3ee' },
        { a0: Math.PI * 1.25, a1: Math.PI * 1.72, col: '#facc15' },
        { a0: Math.PI * 1.72, a1: Math.PI * 2.22, col: '#ef4444' }
    ].forEach(({ a0, a1, col }) => {
        ctx.strokeStyle = col;
        ctx.lineWidth = 2.5;
        ctx.beginPath();
        ctx.arc(gx, gy, gr - 5.2, a0, a1);
        ctx.stroke();
    });

    const needleJitter = isBoiling ? Math.sin(nowMs * 0.08) * 0.14 : 0;
    const needleAngle = Math.PI * 0.78 + heatRatio * (Math.PI * 1.44) + needleJitter;
    ctx.strokeStyle = '#f8fafc';
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.moveTo(gx, gy);
    ctx.lineTo(gx + Math.cos(needleAngle) * (gr - 5), gy + Math.sin(needleAngle) * (gr - 5));
    ctx.stroke();

    // 9. ÉCRAN LCD NUMÉRIQUE ENCASTRÉ SOUS LE RÉSERVOIR + BARRE LED 8 SEGMENTS
    const lcdX = gunCenterX - 44;
    const lcdY = gunBottomY - 37;
    const lcdW = 88;
    const lcdH = 26;

    ctx.fillStyle = '#090d16';
    ctx.strokeStyle = isBoiling ? '#ef4444' : accentColor;
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.roundRect(lcdX, lcdY, lcdW, lcdH, 5);
    ctx.fill();
    ctx.stroke();

    ctx.font = 'bold 10px monospace';
    ctx.textAlign = 'center';
    const tempC = Math.round(20 + heat * 0.8);
    if (isBoiling) {
        const blink = Math.floor(nowMs / 180) % 2 === 0;
        ctx.fillStyle = blink ? '#fef08a' : '#ef4444';
        ctx.fillText('🔥 100°C', gunCenterX, lcdY + 11.5);
    } else {
        ctx.fillStyle = accentColor;
        ctx.fillText(`${tempC}°C`, gunCenterX, lcdY + 11.5);
    }

    const segCount = 8;
    const litSegs = isBoiling ? segCount : Math.ceil(heatRatio * segCount);
    const segGap = 2;
    const segTotalW = lcdW - 12;
    const segW = (segTotalW - segGap * (segCount - 1)) / segCount;
    const segColors = ['#22d3ee', '#22d3ee', '#22d3ee', '#facc15', '#facc15', '#f97316', '#f97316', '#ef4444'];
    for (let s = 0; s < segCount; s++) {
        const sx = lcdX + 6 + s * (segW + segGap);
        const sy = lcdY + 16;
        ctx.fillStyle = s < litSegs ? segColors[s] : 'rgba(51, 65, 85, 0.55)';
        ctx.fillRect(sx, sy, segW, 5.5);
    }

    // 10. HITMARKER AU CENTRE DU RÉTICULE LORS D'UN IMPACT
    if (gameState.hitmarkerTimer > 0) {
        const isHeavy = Boolean(gameState.hitmarkerHeavy);
        const maxDur = isHeavy ? 0.20 : 0.14;
        const alpha = Math.min(1, gameState.hitmarkerTimer / maxDur);
        const cx = canvas.width * 0.5;
        const cy = canvas.height * 0.5;
        const inner = isHeavy ? 8 : 6;
        const outer = isHeavy ? 21 : 13;
        ctx.save();
        ctx.lineCap = 'round';
        if (isHeavy) {
            ctx.strokeStyle = `rgba(239, 68, 68, ${(alpha * 0.85).toFixed(2)})`;
            ctx.lineWidth = 5.4;
            ctx.beginPath();
            ctx.moveTo(cx - outer, cy - outer); ctx.lineTo(cx - inner, cy - inner);
            ctx.moveTo(cx + outer, cy - outer); ctx.lineTo(cx + inner, cy - inner);
            ctx.moveTo(cx - outer, cy + outer); ctx.lineTo(cx - inner, cy + inner);
            ctx.moveTo(cx + outer, cy + outer); ctx.lineTo(cx + inner, cy + inner);
            ctx.stroke();
        }
        ctx.strokeStyle = isHeavy
            ? `rgba(254, 240, 138, ${alpha.toFixed(2)})`
            : `rgba(34, 211, 238, ${alpha.toFixed(2)})`;
        ctx.lineWidth = isHeavy ? 2.8 : 2.6;
        ctx.beginPath();
        ctx.moveTo(cx - outer, cy - outer); ctx.lineTo(cx - inner, cy - inner);
        ctx.moveTo(cx + outer, cy - outer); ctx.lineTo(cx + inner, cy - inner);
        ctx.moveTo(cx - outer, cy + outer); ctx.lineTo(cx - inner, cy + inner);
        ctx.moveTo(cx + outer, cy + outer); ctx.lineTo(cx + inner, cy + inner);
        ctx.stroke();
        ctx.restore();
    }

    ctx.restore();
    drawWeaponSelectorHUD(w, h);
}
