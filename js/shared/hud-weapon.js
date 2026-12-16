/***********************************************************************
 * DESSIN DES 3 ARMES À EAU (PISTOLET / MITRAILLETTE / MÉGA-CANON) + ARSENAL
 ***********************************************************************/
const WEAPON_SVG_ICONS = {
    pistol: `
        <svg viewBox="0 0 64 36" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
            <!-- Bouchon jaune vissable sur le réservoir -->
            <rect x="23" y="1.8" width="9" height="3.2" rx="1.2" fill="#facc15" stroke="#0f172a" stroke-width="1.3"/>
            <line x1="25.5" y1="2.1" x2="25.5" y2="4.7" stroke="#b45309" stroke-width="0.9"/>
            <line x1="29.5" y1="2.1" x2="29.5" y2="4.7" stroke="#b45309" stroke-width="0.9"/>
            <!-- Grand réservoir transparent sur le dessus avec eau visible -->
            <rect x="13" y="4.5" width="29" height="10.5" rx="5.2" fill="#e0f2fe" fill-opacity="0.82" stroke="#0f172a" stroke-width="1.5"/>
            <path d="M14.6 9.8 Q20 8.2 26 9.8 T40.4 9.5 L40.4 12.2 C40.4 13.4 39.4 14 38 14 L17 14 C15.5 14 14.6 13.2 14.6 12 Z" fill="#0ea5e9"/>
            <path d="M14.6 9.8 Q20 8.2 26 9.8 T40.4 9.5" stroke="#ffffff" stroke-width="1.1" stroke-linecap="round"/>
            <circle cx="20.5" cy="11.8" r="1.2" fill="#e0f2fe"/>
            <circle cx="31.5" cy="11.5" r="1.5" fill="#ffffff" opacity="0.88"/>
            <circle cx="36" cy="12.2" r="0.9" fill="#e0f2fe"/>
            <rect x="16.5" y="6.2" width="15" height="1.7" rx="0.85" fill="#ffffff" opacity="0.85"/>
            <!-- Poignée jouet jaune & pontet blanc + gâchette orange -->
            <path d="M14 21.5 L23.5 21.5 L20.5 33.5 C20 34.4 19 34.5 17.8 34.5 L12.5 34.5 C11.3 34.5 11 33.6 11.4 32.5 Z" fill="#facc15" stroke="#0f172a" stroke-width="1.5" stroke-linejoin="round"/>
            <line x1="14.2" y1="25.5" x2="20.2" y2="25.5" stroke="#ca8a04" stroke-width="1.2" stroke-linecap="round"/>
            <line x1="13.4" y1="28.5" x2="19.4" y2="28.5" stroke="#ca8a04" stroke-width="1.2" stroke-linecap="round"/>
            <line x1="12.8" y1="31.3" x2="18.6" y2="31.3" stroke="#ca8a04" stroke-width="1.2" stroke-linecap="round"/>
            <path d="M23 22 L31.5 22 Q32.5 27.5 28 28 L21.5 28" stroke="#f8fafc" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>
            <path d="M26 22.3 Q25.4 25 24 26.2" stroke="#f97316" stroke-width="2.1" stroke-linecap="round"/>
            <!-- Corps plastique bleu piscine brillant -->
            <rect x="9.5" y="13" width="37.5" height="10.5" rx="5.2" fill="#06b6d4" stroke="#0f172a" stroke-width="1.6"/>
            <rect x="13" y="15.2" width="29" height="2.6" rx="1.3" fill="#f8fafc" opacity="0.9"/>
            <rect x="14" y="19.3" width="26" height="2" rx="1" fill="#0284c7" opacity="0.55"/>
            <circle cx="14.5" cy="18.2" r="1.4" fill="#facc15" stroke="#0f172a" stroke-width="0.8"/>
            <!-- Collier jaune + buse orange sécurité jouet -->
            <rect x="46.5" y="14" width="5" height="8.5" rx="1.8" fill="#facc15" stroke="#0f172a" stroke-width="1.4"/>
            <path d="M51.5 14.5 L59.5 12.8 C60.6 12.6 61.5 13.5 61.5 14.7 L61.5 21.8 C61.5 23 60.6 23.9 59.5 23.7 L51.5 22 Z" fill="#f97316" stroke="#0f172a" stroke-width="1.5" stroke-linejoin="round"/>
            <rect x="53.5" y="15.4" width="5.5" height="1.8" rx="0.9" fill="#fed7aa" opacity="0.9"/>
        </svg>`,
    smg: `
        <svg viewBox="0 0 64 36" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
            <!-- Crosse jouet arrondie jaune/blanche -->
            <path d="M2.5 14.5 C2.5 13 3.8 12 5.3 12 L11 12 L11 23 L5.3 23 C3.8 23 2.5 21.8 2.5 20.2 Z" fill="#facc15" stroke="#0f172a" stroke-width="1.5"/>
            <!-- Poignée arrière jaune & poignée-pompe avant vert lime -->
            <path d="M12.5 21.5 L20.5 21.5 L18.2 33.5 L11 33.5 Z" fill="#facc15" stroke="#0f172a" stroke-width="1.5" stroke-linejoin="round"/>
            <rect x="35.5" y="21.5" width="11" height="8" rx="3.2" fill="#84cc16" stroke="#0f172a" stroke-width="1.5"/>
            <line x1="38.5" y1="22.4" x2="38.5" y2="28.6" stroke="#3f6212" stroke-width="1.1"/>
            <line x1="41.2" y1="22.4" x2="41.2" y2="28.6" stroke="#3f6212" stroke-width="1.1"/>
            <line x1="43.8" y1="22.4" x2="43.8" y2="28.6" stroke="#3f6212" stroke-width="1.1"/>
            <!-- Bonbonne inférieure transparente remplie d'eau -->
            <rect x="22" y="21.5" width="11.5" height="12.2" rx="4" fill="#e0f2fe" fill-opacity="0.82" stroke="#0f172a" stroke-width="1.4"/>
            <rect x="23.4" y="25.5" width="8.7" height="6.8" rx="2.5" fill="#0ea5e9"/>
            <path d="M23.6 25.7 Q26 24.7 28 25.7 T32 25.5" stroke="#ffffff" stroke-width="1" stroke-linecap="round"/>
            <circle cx="27.2" cy="29.4" r="1.1" fill="#ffffff" opacity="0.85"/>
            <rect x="24.5" y="23" width="2" height="8" rx="1" fill="#ffffff" opacity="0.72"/>
            <!-- Grand réservoir supérieur transparent Super Soaker avec eau visible & bouchon jaune -->
            <rect x="19" y="1.6" width="7.5" height="2.8" rx="1.1" fill="#facc15" stroke="#0f172a" stroke-width="1.2"/>
            <rect x="12" y="4.2" width="24" height="8.6" rx="4.3" fill="#e0f2fe" fill-opacity="0.82" stroke="#0f172a" stroke-width="1.5"/>
            <path d="M13.5 8.5 Q18.5 7.2 24 8.5 T34.5 8.3 L34.5 10.2 C34.5 11.3 33.5 11.8 32.3 11.8 L15.5 11.8 C14.3 11.8 13.5 11.2 13.5 10.2 Z" fill="#22d3ee"/>
            <path d="M13.5 8.5 Q18.5 7.2 24 8.5 T34.5 8.3" stroke="#ffffff" stroke-width="1" stroke-linecap="round"/>
            <circle cx="29" cy="10" r="1.1" fill="#ffffff" opacity="0.88"/>
            <rect x="15" y="5.6" width="12" height="1.5" rx="0.75" fill="#ffffff" opacity="0.85"/>
            <!-- Châssis plastique orange vif + bande blanche -->
            <rect x="9.5" y="11.5" width="33.5" height="11" rx="4.5" fill="#f97316" stroke="#0f172a" stroke-width="1.6"/>
            <rect x="13" y="14" width="25" height="2.6" rx="1.3" fill="#f8fafc" opacity="0.92"/>
            <rect x="14" y="18.2" width="22" height="1.8" rx="0.9" fill="#fed7aa" opacity="0.65"/>
            <!-- Canon jouet blanc & orange + buse splash vert lime -->
            <rect x="42.5" y="13" width="12.5" height="8" rx="3" fill="#f8fafc" stroke="#0f172a" stroke-width="1.5"/>
            <rect x="44.8" y="15.3" width="3" height="3.2" rx="1" fill="#84cc16"/>
            <rect x="49.5" y="15.3" width="3" height="3.2" rx="1" fill="#84cc16"/>
            <path d="M55 13.2 L61 12 C62 11.8 62.5 12.6 62.5 13.7 L62.5 20.3 C62.5 21.4 62 22.2 61 22 L55 20.8 Z" fill="#84cc16" stroke="#0f172a" stroke-width="1.5" stroke-linejoin="round"/>
            <rect x="56.5" y="14.2" width="4" height="1.6" rx="0.8" fill="#ecfccb"/>
        </svg>`,
    cannon: `
        <svg viewBox="0 0 64 36" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
            <!-- Poignée arrière & poignée-pompe avant jaunes jouet -->
            <path d="M9.5 23 L19 23 L17 34 L8.5 34 Z" fill="#facc15" stroke="#0f172a" stroke-width="1.5" stroke-linejoin="round"/>
            <rect x="31.5" y="24.5" width="11" height="8.5" rx="3.2" fill="#facc15" stroke="#0f172a" stroke-width="1.5"/>
            <line x1="34.5" y1="25.5" x2="34.5" y2="32" stroke="#ca8a04" stroke-width="1.1"/>
            <line x1="37" y1="25.5" x2="37" y2="32" stroke="#ca8a04" stroke-width="1.1"/>
            <line x1="39.5" y1="25.5" x2="39.5" y2="32" stroke="#ca8a04" stroke-width="1.1"/>
            <!-- Bouchon jaune géant sur le dessus -->
            <rect x="19" y="3.5" width="9.5" height="3.8" rx="1.4" fill="#facc15" stroke="#0f172a" stroke-width="1.4"/>
            <line x1="21.8" y1="3.8" x2="21.8" y2="7" stroke="#b45309" stroke-width="1"/>
            <line x1="25.5" y1="3.8" x2="25.5" y2="7" stroke="#b45309" stroke-width="1"/>
            <!-- Châssis jouet rouge cerise arrondi + bandes blanches -->
            <rect x="4" y="7" width="41" height="18.5" rx="7" fill="#ef4444" stroke="#0f172a" stroke-width="1.7"/>
            <rect x="7" y="8.8" width="34" height="2.4" rx="1.2" fill="#fca5a5" opacity="0.72"/>
            <!-- Énorme réservoir cylindrique transparent avec eau bleue visible -->
            <rect x="11.5" y="10" width="25" height="13" rx="5.5" fill="#e0f2fe" fill-opacity="0.86" stroke="#facc15" stroke-width="1.7"/>
            <path d="M13 15.8 Q18.5 13.8 24 15.8 T35 15.5 L35 19.8 C35 21 33.8 21.8 32.2 21.8 L15.8 21.8 C14.2 21.8 13 21 13 19.8 Z" fill="#0ea5e9"/>
            <path d="M13 15.8 Q18.5 13.8 24 15.8 T35 15.5" stroke="#ffffff" stroke-width="1.2" stroke-linecap="round"/>
            <circle cx="18.5" cy="18.8" r="1.4" fill="#e0f2fe"/>
            <circle cx="26.5" cy="18.4" r="1.7" fill="#ffffff" opacity="0.9"/>
            <circle cx="31.5" cy="19.3" r="1" fill="#e0f2fe"/>
            <rect x="15" y="11.6" width="14" height="1.9" rx="0.95" fill="#ffffff" opacity="0.88"/>
            <!-- Colliers/pistons jouets jaunes & blancs -->
            <rect x="37.5" y="9" width="7.5" height="4.5" rx="2" fill="#facc15" stroke="#0f172a" stroke-width="1.3"/>
            <rect x="37.5" y="19.5" width="7.5" height="4.5" rx="2" fill="#facc15" stroke="#0f172a" stroke-width="1.3"/>
            <!-- Entonnoir géant orange & jaune du Méga-Canon jouet -->
            <path d="M44.5 10.2 L59 5.8 C60.5 5.4 61.8 6.5 61.8 8 L61.8 24.5 C61.8 26 60.5 27.1 59 26.7 L44.5 22.3 Z" fill="#f97316" stroke="#0f172a" stroke-width="1.6" stroke-linejoin="round"/>
            <path d="M46 12.2 L57.5 9.2 L57.5 12.5 L46 14.4 Z" fill="#fde047" opacity="0.85"/>
            <rect x="58.2" y="9" width="3.4" height="14.5" rx="1.6" fill="#38bdf8" stroke="#0f172a" stroke-width="1.1"/>
            <line x1="59.9" y1="10.5" x2="59.9" y2="22" stroke="#e0f2fe" stroke-width="1.2" stroke-linecap="round"/>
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

// --- Utilitaires visuels "Jouet Super Soaker" (plastique brillant + eau transparente) ---
function drawToyPlasticShine(c, x, y, w, h, r, alpha = 0.52) {
    c.save();
    c.fillStyle = `rgba(255, 255, 255, ${alpha})`;
    c.beginPath();
    c.roundRect(x, y, w, h, r);
    c.fill();
    c.restore();
}

function drawToyPlasticScrew(c, x, y, r = 2.6) {
    c.save();
    c.fillStyle = 'rgba(15, 23, 42, 0.28)';
    c.beginPath();
    c.arc(x, y, r, 0, Math.PI * 2);
    c.fill();
    c.strokeStyle = 'rgba(255, 255, 255, 0.45)';
    c.lineWidth = 0.9;
    c.beginPath();
    c.arc(x, y, r - 0.5, -Math.PI * 0.75, Math.PI * 0.25);
    c.stroke();
    c.strokeStyle = 'rgba(15, 23, 42, 0.55)';
    c.lineWidth = 1.0;
    c.beginPath();
    c.moveTo(x - r * 0.55, y - r * 0.35);
    c.lineTo(x + r * 0.55, y + r * 0.35);
    c.stroke();
    c.restore();
}

function drawToyScrewCap(c, cx, cy, w, h, baseCol = '#facc15', hiCol = '#fef08a', ridgeCol = '#b45309') {
    c.save();
    c.strokeStyle = '#0f172a';
    c.lineWidth = 2.0;

    // Col fileté blanc sous le bouchon
    c.fillStyle = '#e2e8f0';
    c.beginPath();
    c.roundRect(cx - w * 0.38, cy + h * 0.28, w * 0.76, h * 0.42, 2);
    c.fill();
    c.stroke();

    // Bouchon plastique strié brillant
    const capGrad = c.createLinearGradient(cx - w * 0.5, cy, cx + w * 0.5, cy);
    capGrad.addColorStop(0, ridgeCol);
    capGrad.addColorStop(0.28, hiCol);
    capGrad.addColorStop(0.62, baseCol);
    capGrad.addColorStop(1, ridgeCol);
    c.fillStyle = capGrad;
    c.beginPath();
    c.roundRect(cx - w * 0.5, cy - h * 0.5, w, h * 0.85, 4);
    c.fill();
    c.stroke();

    // Stries verticales de prise en main
    c.strokeStyle = ridgeCol;
    c.lineWidth = 1.2;
    const ridgeCount = Math.max(3, Math.floor(w / 5.5));
    for (let i = 1; i < ridgeCount; i++) {
        const rx = cx - w * 0.5 + (w * i) / ridgeCount;
        c.beginPath();
        c.moveTo(rx, cy - h * 0.38);
        c.lineTo(rx, cy + h * 0.22);
        c.stroke();
    }

    drawToyPlasticShine(c, cx - w * 0.36, cy - h * 0.38, w * 0.42, 2.6, 1.3, 0.72);
    c.restore();
}

function drawToyWaterTube(c, x0, y0, cpx, cpy, x1, y1, outerW, innerW, waterTop, waterBot, nowMs, phaseOff = 0) {
    c.save();
    c.lineCap = 'round';

    // Contour net
    c.strokeStyle = '#0f172a';
    c.lineWidth = outerW + 4.2;
    c.beginPath();
    c.moveTo(x0, y0);
    c.quadraticCurveTo(cpx, cpy, x1, y1);
    c.stroke();

    // Paroi plastique vinyle transparente
    c.strokeStyle = 'rgba(224, 242, 254, 0.86)';
    c.lineWidth = outerW;
    c.beginPath();
    c.moveTo(x0, y0);
    c.quadraticCurveTo(cpx, cpy, x1, y1);
    c.stroke();

    // Colonne d'eau colorée bien visible à l'intérieur du tube
    c.strokeStyle = waterBot;
    c.lineWidth = innerW;
    c.beginPath();
    c.moveTo(x0, y0);
    c.quadraticCurveTo(cpx, cpy, x1, y1);
    c.stroke();

    c.strokeStyle = waterTop;
    c.lineWidth = Math.max(2, innerW * 0.48);
    c.beginPath();
    c.moveTo(x0, y0);
    c.quadraticCurveTo(cpx, cpy, x1, y1);
    c.stroke();

    // Petites bulles qui circulent dans le tuyau transparent
    for (let i = 0; i < 3; i++) {
        const t = ((nowMs * 0.00095 + phaseOff + i * 0.33) % 1);
        const mt = 1 - t;
        const bx = mt * mt * x1 + 2 * mt * t * cpx + t * t * x0;
        const by = mt * mt * y1 + 2 * mt * t * cpy + t * t * y0;
        c.fillStyle = 'rgba(255, 255, 255, 0.88)';
        c.beginPath();
        c.arc(bx, by, Math.max(1.5, innerW * 0.28), 0, Math.PI * 2);
        c.fill();
    }

    // Reflet brillant sur le plastique transparent
    c.strokeStyle = 'rgba(255, 255, 255, 0.48)';
    c.lineWidth = 1.6;
    c.beginPath();
    c.moveTo(x0, y0 - 1);
    c.quadraticCurveTo(cpx, cpy - 2, x1, y1 - 1);
    c.stroke();
    c.restore();
}

function drawToySideWaterBottle(c, cx, cy, bw, bh, tilt, waterTop, waterBot, heatRatio, isBoiling, nowMs, side) {
    c.save();
    c.translate(cx, cy);
    c.rotate(tilt);

    const x = -bw * 0.5;
    const y = -bh * 0.5;
    const r = 9;

    // Bouchon jaune vissé en haut de la bouteille
    drawToyScrewCap(c, 0, y - 5, bw * 0.68, 9, '#facc15', '#fef08a', '#ca8a04');

    // Corps transparent acrylique de la bouteille latérale
    const glassGrad = c.createLinearGradient(x, 0, x + bw, 0);
    glassGrad.addColorStop(0, 'rgba(186, 230, 253, 0.62)');
    glassGrad.addColorStop(0.35, 'rgba(240, 249, 255, 0.78)');
    glassGrad.addColorStop(0.8, 'rgba(186, 230, 253, 0.55)');
    glassGrad.addColorStop(1, 'rgba(125, 211, 252, 0.65)');
    c.fillStyle = glassGrad;
    c.strokeStyle = '#0f172a';
    c.lineWidth = 2.4;
    c.beginPath();
    c.roundRect(x, y, bw, bh, r);
    c.fill();

    // Eau animée bien visible dans la bouteille
    c.save();
    c.beginPath();
    c.roundRect(x + 2, y + 2, bw - 4, bh - 4, r - 2);
    c.clip();

    const waveAmp = isBoiling ? 3.5 : (1.5 + heatRatio * 1.4);
    const wt = nowMs * (isBoiling ? 0.022 : 0.008) + side * 1.3;
    const surfaceY = y + bh * 0.24;

    const liqGrad = c.createLinearGradient(0, surfaceY, 0, y + bh);
    liqGrad.addColorStop(0, waterTop);
    liqGrad.addColorStop(1, waterBot);
    c.fillStyle = liqGrad;
    c.beginPath();
    c.moveTo(x, y + bh);
    for (let wx = 0; wx <= bw; wx += 4) {
        const wy = surfaceY + Math.sin(wt + wx * 0.25) * waveAmp;
        c.lineTo(x + wx, wy);
    }
    c.lineTo(x + bw, y + bh);
    c.closePath();
    c.fill();

    // Ménisque blanc pétillant
    c.strokeStyle = 'rgba(255, 255, 255, 0.88)';
    c.lineWidth = 1.6;
    c.beginPath();
    for (let wx = 0; wx <= bw; wx += 4) {
        const wy = surfaceY + Math.sin(wt + wx * 0.25) * waveAmp;
        if (wx === 0) c.moveTo(x + wx, wy);
        else c.lineTo(x + wx, wy);
    }
    c.stroke();

    // Bulles montantes dans la bouteille latérale
    const bubbleCount = isBoiling ? 6 : 4;
    for (let i = 0; i < bubbleCount; i++) {
        const prog = ((nowMs * (isBoiling ? 0.0022 : 0.00095) + i * 0.27 + (side > 0 ? 0.4 : 0)) % 1);
        const bx = x + 5 + ((i * 7 + (side > 0 ? 3 : 0)) % Math.max(6, bw - 10));
        const by = y + bh - 5 - prog * (bh * 0.68);
        const br = (i % 2 === 0 ? 2.4 : 1.7) * (isBoiling ? 1.15 : 1);
        c.fillStyle = isBoiling ? 'rgba(254, 240, 138, 0.92)' : 'rgba(255, 255, 255, 0.78)';
        c.beginPath();
        c.arc(bx, by, br, 0, Math.PI * 2);
        c.fill();
    }

    // Reflet brillant de bouteille plastique
    drawToyPlasticShine(c, x + 4, y + 6, 4.5, bh - 12, 2.2, 0.56);
    c.restore();

    // Contour net + deux bagues de maintien vert lime / orange
    c.strokeStyle = '#0f172a';
    c.lineWidth = 2.4;
    c.beginPath();
    c.roundRect(x, y, bw, bh, r);
    c.stroke();

    [y + bh * 0.26, y + bh * 0.72].forEach((strapY) => {
        c.fillStyle = '#84cc16';
        c.strokeStyle = '#0f172a';
        c.lineWidth = 1.6;
        c.beginPath();
        c.roundRect(x - 2, strapY - 3, bw + 4, 6, 2.5);
        c.fill();
        c.stroke();
    });

    c.restore();
}

function drawToyKidHands(c, gunCenterX, gunBottomY, handOffsetX, gripCol, gripDark, wristCol, wristStripe) {
    [-1, 1].forEach((side) => {
        c.save();
        c.translate(gunCenterX + side * handOffsetX, gunBottomY - 18);
        c.rotate(side * -0.18);

        // Poignée jouet plastique striée dépassant sous la main
        c.fillStyle = gripCol;
        c.strokeStyle = '#0f172a';
        c.lineWidth = 2.2;
        c.beginPath();
        c.roundRect(-16, -24, 32, 42, 8);
        c.fill();
        c.stroke();

        c.strokeStyle = gripDark;
        c.lineWidth = 1.5;
        [-18, -12, 12].forEach((gy) => {
            c.beginPath();
            c.moveTo(-12, gy);
            c.lineTo(12, gy);
            c.stroke();
        });

        // Main d'enfant chaleureuse (cohérente avec le ballon & les objets sensoriels)
        const handGrad = c.createLinearGradient(-15, -16, 15, 16);
        handGrad.addColorStop(0, '#fed7aa');
        handGrad.addColorStop(0.55, '#fdba74');
        handGrad.addColorStop(1, '#f59e6b');
        c.fillStyle = handGrad;
        c.strokeStyle = '#0f172a';
        c.lineWidth = 2.4;
        c.beginPath();
        c.roundRect(-15, -15, 30, 29, 10);
        c.fill();
        c.stroke();

        // Doigts arrondis qui tiennent la poignée
        c.strokeStyle = '#9a3412';
        c.lineWidth = 1.5;
        [-6, 0, 6].forEach((fx) => {
            c.beginPath();
            c.moveTo(fx, -11);
            c.lineTo(fx, 3);
            c.stroke();
        });

        // Pouce replié vers l'intérieur du jouet
        c.fillStyle = '#fdba74';
        c.strokeStyle = '#0f172a';
        c.lineWidth = 2.0;
        c.beginPath();
        c.roundRect(side * -17 - 5, -13, 12, 16, 6);
        c.fill();
        c.stroke();

        // Bracelet / poignet sportif coloré
        c.fillStyle = wristCol;
        c.strokeStyle = '#0f172a';
        c.lineWidth = 2.0;
        c.beginPath();
        c.roundRect(-15, 11, 30, 12, 4);
        c.fill();
        c.stroke();
        c.fillStyle = wristStripe;
        c.fillRect(-13, 15, 26, 3.5);

        c.restore();
    });
}

function drawToyPressureDial(c, gx, gy, gr, heatRatio, isBoiling, bezelCol, nowMs) {
    c.save();

    // Boîtier plastique brillant coloré
    c.fillStyle = bezelCol;
    c.strokeStyle = '#0f172a';
    c.lineWidth = 2.3;
    c.beginPath();
    c.arc(gx, gy, gr + 1.5, 0, Math.PI * 2);
    c.fill();
    c.stroke();

    // Cadran blanc jouet ultra lisible
    c.fillStyle = '#f8fafc';
    c.strokeStyle = '#cbd5e1';
    c.lineWidth = 1.2;
    c.beginPath();
    c.arc(gx, gy, gr - 2.6, 0, Math.PI * 2);
    c.fill();
    c.stroke();

    // Arcs colorés (froid → tiède → chaud)
    [
        { a0: Math.PI * 0.78, a1: Math.PI * 1.25, col: '#06b6d4' },
        { a0: Math.PI * 1.25, a1: Math.PI * 1.72, col: '#facc15' },
        { a0: Math.PI * 1.72, a1: Math.PI * 2.22, col: '#ef4444' }
    ].forEach(({ a0, a1, col }) => {
        c.strokeStyle = col;
        c.lineWidth = 3.0;
        c.beginPath();
        c.arc(gx, gy, gr - 5.4, a0, a1);
        c.stroke();
    });

    // Aiguille plastique rouge vif
    const needleJitter = isBoiling ? Math.sin(nowMs * 0.08) * 0.16 : 0;
    const needleAngle = Math.PI * 0.78 + heatRatio * (Math.PI * 1.44) + needleJitter;
    c.strokeStyle = '#dc2626';
    c.lineWidth = 2.3;
    c.beginPath();
    c.moveTo(gx, gy);
    c.lineTo(gx + Math.cos(needleAngle) * (gr - 5.2), gy + Math.sin(needleAngle) * (gr - 5.2));
    c.stroke();

    c.fillStyle = '#0f172a';
    c.beginPath();
    c.arc(gx, gy, 2.4, 0, Math.PI * 2);
    c.fill();

    // Reflet bulle en haut du verre du cadran
    c.fillStyle = 'rgba(255, 255, 255, 0.65)';
    c.beginPath();
    c.ellipse(gx - gr * 0.28, gy - gr * 0.34, gr * 0.32, gr * 0.16, -0.5, 0, Math.PI * 2);
    c.fill();

    c.restore();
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
    const walkSway = Math.cos(p.walkBob * 0.5);
    const bobX = walkSway * 7 + cannonBlastShakeX + (isBoiling ? (Math.random() - 0.5) * 6.5 : 0);
    const bobY = Math.abs(Math.sin(p.walkBob)) * 6 + (p.shootAnim * recoilScale) + switchDrop + (isBoiling ? (Math.random() - 0.5) * 5.5 : 0);

    const gunCenterX = w * 0.5 + bobX;
    const gunBottomY = h + bobY + 8 + (p.jumpZ || 0) * 28;

    // Palette d'eau dynamique selon la température (très vive dans le plastique transparent)
    let waterTop = '#7dd3fc';
    let waterBot = '#0284c7';
    let accentColor = weapon.accentColor || '#22d3ee';
    let ventGlow = 'rgba(56, 189, 248, 0.55)';
    if (heat >= 85) {
        waterTop = '#fca5a5';
        waterBot = '#dc2626';
        accentColor = '#ef4444';
        ventGlow = 'rgba(239, 68, 68, 0.95)';
    } else if (heat >= 55) {
        waterTop = '#fed7aa';
        waterBot = '#ea580c';
        accentColor = '#f97316';
        ventGlow = 'rgba(249, 115, 22, 0.85)';
    } else if (heat >= 30) {
        waterTop = '#fef08a';
        waterBot = '#eab308';
        accentColor = '#eab308';
        ventGlow = 'rgba(250, 204, 21, 0.72)';
    }

    // Palette plastique jouet spécifique à chaque Super Soaker
    const toyThemes = {
        pistol: {
            shellLight: '#38bdf8',
            shellMid: '#06b6d4',
            shellDark: '#0284c7',
            stripeCol: '#f8fafc',
            trimCol: '#facc15',
            trimDark: '#ca8a04',
            gripCol: '#facc15',
            gripDark: '#b45309',
            wristCol: '#0284c7',
            wristStripe: '#fef08a',
            clampCol: '#f8fafc',
            bezelCol: '#facc15'
        },
        smg: {
            shellLight: '#fb923c',
            shellMid: '#f97316',
            shellDark: '#c2410c',
            stripeCol: '#f8fafc',
            trimCol: '#84cc16',
            trimDark: '#4d7c0f',
            gripCol: '#84cc16',
            gripDark: '#3f6212',
            wristCol: '#ea580c',
            wristStripe: '#fef08a',
            clampCol: '#facc15',
            bezelCol: '#84cc16'
        },
        cannon: {
            shellLight: '#f87171',
            shellMid: '#ef4444',
            shellDark: '#b91c1c',
            stripeCol: '#f8fafc',
            trimCol: '#facc15',
            trimDark: '#b45309',
            gripCol: '#facc15',
            gripDark: '#b45309',
            wristCol: '#dc2626',
            wristStripe: '#fef08a',
            clampCol: '#facc15',
            bezelCol: '#facc15'
        }
    };
    const theme = toyThemes[wId] || toyThemes.pistol;

    ctx.save();
    ctx.lineJoin = 'round';
    ctx.lineCap = 'round';

    const nozzleY = wId === 'cannon' ? gunBottomY - 172 : (wId === 'smg' ? gunBottomY - 164 : gunBottomY - 148);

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

            // Étoile de souffle éclaboussante à la bouche du canon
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
            coneGrad.addColorStop(0, `rgba(103, 232, 249, ${(jetAlpha * 0.62).toFixed(2)})`);
            coneGrad.addColorStop(0.55, wId === 'smg'
                ? `rgba(251, 191, 36, ${(jetAlpha * 0.32).toFixed(2)})`
                : `rgba(34, 211, 238, ${(jetAlpha * 0.38).toFixed(2)})`);
            coneGrad.addColorStop(1, 'rgba(224, 242, 254, 0)');

            ctx.fillStyle = coneGrad;
            ctx.beginPath();
            ctx.moveTo(gunCenterX - baseW, nozzleY);
            ctx.lineTo(aimX - spreadW, aimY);
            ctx.lineTo(aimX + spreadW, aimY);
            ctx.lineTo(gunCenterX + baseW, nozzleY);
            ctx.closePath();
            ctx.fill();

            ctx.strokeStyle = `rgba(224, 242, 254, ${(jetAlpha * 0.90).toFixed(2)})`;
            ctx.lineWidth = (wId === 'smg' ? 3.8 : 4.2) * Math.min(1.1, p.shootAnim);
            ctx.beginPath();
            ctx.moveTo(gunCenterX, nozzleY);
            ctx.lineTo(aimX + (Math.random() - 0.5) * (wId === 'smg' ? 9 : 4), aimY + 8);
            ctx.stroke();

            // Anneau d'éclaboussure à la bouche du jouet
            ctx.strokeStyle = `rgba(186, 230, 253, ${(jetAlpha * 0.78).toFixed(2)})`;
            ctx.lineWidth = 2.2;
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

    // 3. Canons, buses plastique sécurité & accessoires jouets spécifiques à chaque arme
    if (wId === 'smg') {
        // --- MITRAILLETTE SUPER SOAKER ("TURBO-SPLASH") : canon jouet blanc/orange + pompe coulissante vert lime + double bouteille transparente ---
        const pumpKick = Math.min(1, p.shootAnim) * 9;

        // Canon jouet arrondi blanc brillant avec panneaux orange
        const barrelGrad = ctx.createLinearGradient(gunCenterX - 18, 0, gunCenterX + 18, 0);
        barrelGrad.addColorStop(0, '#cbd5e1');
        barrelGrad.addColorStop(0.35, '#ffffff');
        barrelGrad.addColorStop(0.7, '#f1f5f9');
        barrelGrad.addColorStop(1, '#94a3b8');
        ctx.fillStyle = barrelGrad;
        ctx.strokeStyle = '#0f172a';
        ctx.lineWidth = 2.4;
        ctx.beginPath();
        ctx.roundRect(gunCenterX - 16, gunBottomY - 166, 32, 50, 9);
        ctx.fill();
        ctx.stroke();

        // Bande orange centrale sur le canon blanc
        ctx.fillStyle = '#f97316';
        ctx.beginPath();
        ctx.roundRect(gunCenterX - 6, gunBottomY - 162, 12, 42, 4);
        ctx.fill();

        // Fentes jouets lumineuses sur le canon
        ctx.fillStyle = isBoiling ? '#ef4444' : '#84cc16';
        ctx.strokeStyle = '#0f172a';
        ctx.lineWidth = 1.1;
        for (let sy = 0; sy < 3; sy++) {
            ctx.beginPath();
            ctx.roundRect(gunCenterX - 13, gunBottomY - 155 + sy * 8, 5.5, 4.2, 2);
            ctx.roundRect(gunCenterX + 7.5, gunBottomY - 155 + sy * 8, 5.5, 4.2, 2);
            ctx.fill();
            ctx.stroke();
        }

        // Buse splash rapide vert lime & orange sécurité
        const smgNozzleGrad = ctx.createLinearGradient(gunCenterX - 14, 0, gunCenterX + 14, 0);
        smgNozzleGrad.addColorStop(0, isBoiling ? '#dc2626' : '#65a30d');
        smgNozzleGrad.addColorStop(0.45, isBoiling ? '#f87171' : '#bef264');
        smgNozzleGrad.addColorStop(1, isBoiling ? '#991b1b' : '#4d7c0f');
        ctx.fillStyle = smgNozzleGrad;
        ctx.strokeStyle = '#0f172a';
        ctx.lineWidth = 2.4;
        ctx.beginPath();
        ctx.roundRect(gunCenterX - 13, gunBottomY - 174, 26, 13, 6);
        ctx.fill();
        ctx.stroke();
        drawToyPlasticShine(ctx, gunCenterX - 9, gunBottomY - 172, 10, 3, 1.5, 0.7);

        // Double orifice d'eau sur la buse
        ctx.fillStyle = '#0f172a';
        ctx.beginPath();
        ctx.ellipse(gunCenterX - 4.5, gunBottomY - 171, 3.6, 2.0, 0, 0, Math.PI * 2);
        ctx.ellipse(gunCenterX + 4.5, gunBottomY - 171, 3.6, 2.0, 0, 0, Math.PI * 2);
        ctx.fill();
        ctx.fillStyle = isBoiling ? '#ef4444' : '#7dd3fc';
        ctx.beginPath();
        ctx.ellipse(gunCenterX - 4.5, gunBottomY - 171, 2.1, 1.1, 0, 0, Math.PI * 2);
        ctx.ellipse(gunCenterX + 4.5, gunBottomY - 171, 2.1, 1.1, 0, 0, Math.PI * 2);
        ctx.fill();

        // Pompe avant striée vert lime qui coulisse au tir !
        const pumpY = gunBottomY - 142 + pumpKick;
        const pumpGrad = ctx.createLinearGradient(gunCenterX - 24, 0, gunCenterX + 24, 0);
        pumpGrad.addColorStop(0, '#4d7c0f');
        pumpGrad.addColorStop(0.35, '#a3e635');
        pumpGrad.addColorStop(0.7, '#84cc16');
        pumpGrad.addColorStop(1, '#3f6212');
        ctx.fillStyle = pumpGrad;
        ctx.strokeStyle = '#0f172a';
        ctx.lineWidth = 2.2;
        ctx.beginPath();
        ctx.roundRect(gunCenterX - 22, pumpY, 44, 16, 6);
        ctx.fill();
        ctx.stroke();
        ctx.strokeStyle = '#365314';
        ctx.lineWidth = 1.4;
        for (let rx = -14; rx <= 14; rx += 7) {
            ctx.beginPath();
            ctx.moveTo(gunCenterX + rx, pumpY + 3);
            ctx.lineTo(gunCenterX + rx, pumpY + 13);
            ctx.stroke();
        }
        drawToyPlasticShine(ctx, gunCenterX - 18, pumpY + 2.5, 18, 2.8, 1.4, 0.58);

        // Petits tuyaux transparents reliant les 2 bouteilles latérales au canon
        [-1, 1].forEach((side) => {
            drawToyWaterTube(
                ctx,
                gunCenterX + side * 24, gunBottomY - 126,
                gunCenterX + side * 60, gunBottomY - 126,
                gunCenterX + side * 74, gunBottomY - 102,
                7.5, 4.2, waterTop, waterBot, nowMs, side > 0 ? 0.5 : 0
            );
        });

        // Double bouteille Super Soaker transparente avec eau animée et bouchons jaunes
        [-1, 1].forEach((side) => {
            drawToySideWaterBottle(
                ctx,
                gunCenterX + side * 78,
                gunBottomY - 82,
                25,
                58,
                side * 0.12,
                waterTop,
                waterBot,
                heatRatio,
                isBoiling,
                nowMs,
                side
            );
        });
    } else if (wId === 'cannon') {
        // --- MÉGA-CANON SUPER SOAKER ("HYDRO-MEGA 3000") : entonnoir géant orange/jaune + pompes à ressort jaunes + gros tuyaux clairs ---
        const cannonFiring = p.shootAnim > 0.15 && !isBoiling;
        const pistonKick = Math.min(1, p.shootAnim / 1.55) * 18;

        // Entonnoir géant orange sécurité & jaune soleil (s'illumine au tir)
        const cannonTip = ctx.createLinearGradient(gunCenterX - 34, 0, gunCenterX + 34, 0);
        cannonTip.addColorStop(0, cannonFiring ? '#ea580c' : '#c2410c');
        cannonTip.addColorStop(0.28, cannonFiring ? '#fef08a' : '#fb923c');
        cannonTip.addColorStop(0.5, cannonFiring ? '#ffffff' : '#fde047');
        cannonTip.addColorStop(0.75, cannonFiring ? '#fb923c' : '#f97316');
        cannonTip.addColorStop(1, '#c2410c');
        ctx.fillStyle = cannonTip;
        ctx.strokeStyle = '#0f172a';
        ctx.lineWidth = 2.8;
        ctx.beginPath();
        ctx.moveTo(gunCenterX - 32, gunBottomY - 176);
        ctx.lineTo(gunCenterX + 32, gunBottomY - 176);
        ctx.quadraticCurveTo(gunCenterX + 27, gunBottomY - 156, gunCenterX + 23, gunBottomY - 142);
        ctx.lineTo(gunCenterX - 23, gunBottomY - 142);
        ctx.quadraticCurveTo(gunCenterX - 27, gunBottomY - 156, gunCenterX - 32, gunBottomY - 176);
        ctx.closePath();
        ctx.fill();
        ctx.stroke();

        // Rebords blancs & ailettes jaunes du méga-entonnoir jouet
        ctx.fillStyle = '#f8fafc';
        ctx.strokeStyle = '#0f172a';
        ctx.lineWidth = 2.0;
        ctx.beginPath();
        ctx.roundRect(gunCenterX - 34, gunBottomY - 179, 68, 8, 4);
        ctx.fill();
        ctx.stroke();

        [-1, 1].forEach((side) => {
            ctx.fillStyle = '#facc15';
            ctx.strokeStyle = '#0f172a';
            ctx.lineWidth = 1.6;
            ctx.beginPath();
            ctx.roundRect(gunCenterX + side * 19 - 4, gunBottomY - 168, 8, 22, 3);
            ctx.fill();
            ctx.stroke();
        });
        drawToyPlasticShine(ctx, gunCenterX - 20, gunBottomY - 168, 8, 20, 4, 0.45);

        // Bouche arrosoir géante 3 jets cyan brillant
        ctx.fillStyle = '#0c4a6e';
        ctx.beginPath();
        ctx.ellipse(gunCenterX, gunBottomY - 175, 21, 5.5, 0, 0, Math.PI * 2);
        ctx.fill();
        ctx.fillStyle = isBoiling ? '#ef4444' : (cannonFiring ? '#ffffff' : '#38bdf8');
        [-10, 0, 10].forEach((ox) => {
            ctx.beginPath();
            ctx.ellipse(gunCenterX + ox, gunBottomY - 175, cannonFiring ? 5.2 : 4.2, cannonFiring ? 3.2 : 2.3, 0, 0, Math.PI * 2);
            ctx.fill();
        });

        // Pompes-pistons jouets jaunes/blanches à ressort de chaque côté
        [-1, 1].forEach((side) => {
            const px = gunCenterX + side * 52;
            const py = gunBottomY - 140 + pistonKick;

            // Tige blanche avec anneaux bleus de ressort
            ctx.fillStyle = '#f8fafc';
            ctx.strokeStyle = '#0f172a';
            ctx.lineWidth = 2.0;
            ctx.beginPath();
            ctx.roundRect(px - 6, gunBottomY - 144, 12, 48, 5);
            ctx.fill();
            ctx.stroke();

            // Manchon jaune strié qui recule au tir
            const sleeveGrad = ctx.createLinearGradient(px - 10, 0, px + 10, 0);
            sleeveGrad.addColorStop(0, '#ca8a04');
            sleeveGrad.addColorStop(0.4, '#fef08a');
            sleeveGrad.addColorStop(0.75, '#facc15');
            sleeveGrad.addColorStop(1, '#b45309');
            ctx.fillStyle = sleeveGrad;
            ctx.beginPath();
            ctx.roundRect(px - 10, py, 20, 42, 7);
            ctx.fill();
            ctx.stroke();

            // Stries orange/or de poignée-pompe
            ctx.fillStyle = cannonFiring ? '#fef08a' : '#f97316';
            for (let ry = 0; ry < 3; ry++) {
                ctx.beginPath();
                ctx.roundRect(px - 6.5, py + 7 + ry * 9, 13, 4.2, 2);
                ctx.fill();
            }
            drawToyPlasticShine(ctx, px - 7, py + 3, 4, 34, 2, 0.5);
        });
    } else {
        // --- PISTOLET À EAU JOUET ("AQUA-POP") : embout orange vif + bague jaune + mire blanche ---
        // Bague jaune de maintien
        ctx.fillStyle = '#facc15';
        ctx.strokeStyle = '#0f172a';
        ctx.lineWidth = 2.2;
        ctx.beginPath();
        ctx.roundRect(gunCenterX - 18, gunBottomY - 140, 36, 10, 5);
        ctx.fill();
        ctx.stroke();

        // Embout arrondi orange sécurité jouet
        const nozzleTipGrad = ctx.createLinearGradient(gunCenterX - 16, 0, gunCenterX + 16, 0);
        nozzleTipGrad.addColorStop(0, isBoiling ? '#b91c1c' : '#ea580c');
        nozzleTipGrad.addColorStop(0.35, isBoiling ? '#fca5a5' : '#fdba74');
        nozzleTipGrad.addColorStop(0.65, isBoiling ? '#ef4444' : '#f97316');
        nozzleTipGrad.addColorStop(1, isBoiling ? '#991b1b' : '#c2410c');
        ctx.fillStyle = nozzleTipGrad;
        ctx.strokeStyle = '#0f172a';
        ctx.lineWidth = 2.4;
        ctx.beginPath();
        ctx.roundRect(gunCenterX - 15, gunBottomY - 154, 30, 17, 7);
        ctx.fill();
        ctx.stroke();
        drawToyPlasticShine(ctx, gunCenterX - 10, gunBottomY - 151, 9, 4, 2, 0.65);

        // Petite mire blanche jouet sur l'avant
        ctx.fillStyle = '#f8fafc';
        ctx.strokeStyle = '#0f172a';
        ctx.lineWidth = 1.6;
        ctx.beginPath();
        ctx.roundRect(gunCenterX - 3, gunBottomY - 159, 6, 7, 2.5);
        ctx.fill();
        ctx.stroke();

        // Orifice de jet bleu clair
        ctx.fillStyle = '#0f172a';
        ctx.beginPath();
        ctx.ellipse(gunCenterX, gunBottomY - 149, 7.5, 3.6, 0, 0, Math.PI * 2);
        ctx.fill();
        ctx.fillStyle = isBoiling ? '#ef4444' : (p.shootAnim > 0.2 ? '#ffffff' : '#38bdf8');
        ctx.beginPath();
        ctx.ellipse(gunCenterX, gunBottomY - 149, 4.6, 2.1, 0, 0, Math.PI * 2);
        ctx.fill();
    }

    // Collier avant plastique moulé blanc/coloré (remplace le collier métallique sombre)
    const collarW = wId === 'cannon' ? 36 : 26;
    const collarGrad = ctx.createLinearGradient(gunCenterX - collarW, 0, gunCenterX + collarW, 0);
    collarGrad.addColorStop(0, '#cbd5e1');
    collarGrad.addColorStop(0.35, '#ffffff');
    collarGrad.addColorStop(0.7, '#f1f5f9');
    collarGrad.addColorStop(1, '#94a3b8');
    ctx.fillStyle = collarGrad;
    ctx.strokeStyle = '#0f172a';
    ctx.lineWidth = 2.4;
    ctx.beginPath();
    ctx.moveTo(gunCenterX - collarW + 4, gunBottomY - 138);
    ctx.quadraticCurveTo(gunCenterX, gunBottomY - 142, gunCenterX + collarW - 4, gunBottomY - 138);
    ctx.lineTo(gunCenterX + collarW + 10, gunBottomY - 115);
    ctx.lineTo(gunCenterX - collarW - 10, gunBottomY - 115);
    ctx.closePath();
    ctx.fill();
    ctx.stroke();

    // Fentes d'aération jouets arrondies (brillent selon la chaleur)
    [-1, 1].forEach((side) => {
        for (let v = 0; v < 3; v++) {
            const vx = gunCenterX + side * (16 + v * 3.5);
            const vy = gunBottomY - 133 + v * 5.6;
            ctx.fillStyle = heat >= 30 ? ventGlow : theme.trimCol;
            ctx.strokeStyle = '#0f172a';
            ctx.lineWidth = 1.2;
            ctx.beginPath();
            ctx.roundRect(vx - 5.5, vy, 11, 3.8, 1.9);
            ctx.fill();
            ctx.stroke();
        }
    });

    // 4. Tuyaux transparents flexibles remplis d'eau visible (pistolet & méga-canon)
    if (wId !== 'smg') {
        [-1, 1].forEach((side) => {
            const spread = wId === 'cannon' ? 56 : 44;
            drawToyWaterTube(
                ctx,
                gunCenterX + side * spread, gunBottomY - 104,
                gunCenterX + side * (spread + 32), gunBottomY - 70,
                gunCenterX + side * (spread + 20), gunBottomY - 24,
                wId === 'cannon' ? 12 : 9.5,
                wId === 'cannon' ? 7.5 : 5.5,
                waterTop, waterBot, nowMs, side > 0 ? 0.45 : 0
            );
        });
    }

    // 5. Mains d'enfant + poignées jouet colorées
    const handOffsetX = wId === 'cannon' ? 104 : (wId === 'smg' ? 92 : 82);
    drawToyKidHands(
        ctx,
        gunCenterX,
        gunBottomY,
        handOffsetX,
        theme.gripCol,
        theme.gripDark,
        theme.wristCol,
        theme.wristStripe
    );

    // 6. Châssis principal plastique moulé brillant & arrondi (aspect jouet Super Soaker)
    const halfBase = wId === 'cannon' ? 100 : (wId === 'smg' ? 88 : 80);
    const halfTop = wId === 'cannon' ? 58 : 48;
    const bodyGrad = ctx.createLinearGradient(gunCenterX - halfBase, 0, gunCenterX + halfBase, 0);
    bodyGrad.addColorStop(0, theme.shellDark);
    bodyGrad.addColorStop(0.22, theme.shellLight);
    bodyGrad.addColorStop(0.5, theme.shellMid);
    bodyGrad.addColorStop(0.78, theme.shellLight);
    bodyGrad.addColorStop(1, theme.shellDark);

    ctx.fillStyle = bodyGrad;
    ctx.strokeStyle = '#0f172a';
    ctx.lineWidth = 2.8;
    ctx.beginPath();
    ctx.moveTo(gunCenterX - halfBase, gunBottomY);
    ctx.quadraticCurveTo(gunCenterX - halfBase + 4, gunBottomY - 52, gunCenterX - halfBase + 20, gunBottomY - 74);
    ctx.quadraticCurveTo(gunCenterX - halfTop - 8, gunBottomY - 114, gunCenterX - halfTop + 8, gunBottomY - 118);
    ctx.lineTo(gunCenterX + halfTop - 8, gunBottomY - 118);
    ctx.quadraticCurveTo(gunCenterX + halfTop + 8, gunBottomY - 114, gunCenterX + halfBase - 20, gunBottomY - 74);
    ctx.quadraticCurveTo(gunCenterX + halfBase - 4, gunBottomY - 52, gunCenterX + halfBase, gunBottomY);
    ctx.closePath();
    ctx.fill();
    ctx.stroke();

    // Bandes blanches sportives + pare-chocs latéraux jouets + vis moulées
    [-1, 1].forEach((side) => {
        // Bande racing blanche arrondie sur chaque épaule
        ctx.fillStyle = theme.stripeCol;
        ctx.strokeStyle = '#0f172a';
        ctx.lineWidth = 1.6;
        ctx.beginPath();
        ctx.moveTo(gunCenterX + side * (halfTop - 2), gunBottomY - 110);
        ctx.lineTo(gunCenterX + side * (halfTop + 7), gunBottomY - 106);
        ctx.lineTo(gunCenterX + side * (halfBase - 14), gunBottomY - 54);
        ctx.lineTo(gunCenterX + side * (halfBase - 23), gunBottomY - 54);
        ctx.closePath();
        ctx.fill();
        ctx.stroke();

        // Ailette pare-chocs colorée (jaune / vert lime) sur le flanc
        ctx.fillStyle = heat >= 85 ? '#ef4444' : theme.trimCol;
        ctx.strokeStyle = '#0f172a';
        ctx.lineWidth = 1.8;
        ctx.beginPath();
        ctx.roundRect(
            gunCenterX + side * (halfBase - 18) - 6,
            gunBottomY - 52,
            12,
            26,
            6
        );
        ctx.fill();
        ctx.stroke();

        // Vis plastique moulées dans la coque
        drawToyPlasticScrew(ctx, gunCenterX + side * (halfBase - 28), gunBottomY - 22, 2.7);
        drawToyPlasticScrew(ctx, gunCenterX + side * (halfTop - 4), gunBottomY - 112, 2.3);
    });

    // Reflet brillant courbé sur la coque plastique
    drawToyPlasticShine(ctx, gunCenterX - halfTop + 10, gunBottomY - 115, halfTop * 0.72, 4.5, 2.2, 0.42);

    // 7. GRAND RÉSERVOIR TRANSPARENT CRISTALLIN AU CENTRE (EAU BIEN VISIBLE + BALLOTTEMENT)
    const tankW = wId === 'cannon' ? 104 : 88;
    const tankH = wId === 'cannon' ? 65 : 62;
    const tankX = gunCenterX - tankW * 0.5;
    const tankY = gunBottomY - (wId === 'cannon' ? 108 : 106);

    // Bouchon jaune vissable sur le dessus-gauche du réservoir (classique Super Soaker)
    if (wId !== 'smg') {
        drawToyScrewCap(
            ctx,
            tankX + tankW * 0.24,
            tankY - 5,
            wId === 'cannon' ? 24 : 20,
            10,
            '#facc15',
            '#fef08a',
            '#b45309'
        );
    }

    // Fond acrylique transparent clair (laisse pleinement voir l'eau et les bulles !)
    const clearTankGrad = ctx.createLinearGradient(tankX, tankY, tankX + tankW, tankY);
    clearTankGrad.addColorStop(0, 'rgba(186, 230, 253, 0.65)');
    clearTankGrad.addColorStop(0.25, 'rgba(240, 249, 255, 0.84)');
    clearTankGrad.addColorStop(0.65, 'rgba(224, 242, 254, 0.72)');
    clearTankGrad.addColorStop(1, 'rgba(148, 210, 246, 0.62)');
    ctx.fillStyle = clearTankGrad;
    ctx.beginPath();
    ctx.roundRect(tankX, tankY, tankW, tankH, 14);
    ctx.fill();

    // Légère ombre intérieure supérieure pour le volume du cylindre acrylique
    ctx.save();
    ctx.beginPath();
    ctx.roundRect(tankX + 2.5, tankY + 2.5, tankW - 5, tankH - 5, 12);
    ctx.clip();

    const innerRimGrad = ctx.createLinearGradient(0, tankY, 0, tankY + 22);
    innerRimGrad.addColorStop(0, 'rgba(15, 23, 42, 0.14)');
    innerRimGrad.addColorStop(1, 'rgba(15, 23, 42, 0)');
    ctx.fillStyle = innerRimGrad;
    ctx.fillRect(tankX, tankY, tankW, 22);

    // Graduation imprimée sur la paroi arrière transparente
    ctx.strokeStyle = 'rgba(15, 23, 42, 0.22)';
    ctx.lineWidth = 1.2;
    [0.24, 0.44, 0.64, 0.82].forEach((ratio, idx) => {
        const ty = tankY + tankH * ratio;
        const tw = idx % 2 === 0 ? 11 : 7;
        ctx.beginPath();
        ctx.moveTo(tankX + tankW - 6 - tw, ty);
        ctx.lineTo(tankX + tankW - 6, ty);
        ctx.stroke();
    });

    // Vagues & ballottement de l'eau liés à la marche + température
    const waveAmp = isBoiling ? 5.6 : (heat >= 60 ? 3.4 : 2.0);
    const waveSpeed = isBoiling ? 0.025 : 0.0085;
    const wt = nowMs * waveSpeed;
    const sloshTilt = walkSway * 3.8 + (p.shootAnim > 0.1 ? Math.sin(nowMs * 0.08) * 2.5 : 0);
    const baseSurfaceY = tankY + 15;

    // Vague arrière plus profonde (profondeur 3D du liquide)
    ctx.fillStyle = waterBot;
    ctx.globalAlpha = 0.88;
    ctx.beginPath();
    ctx.moveTo(tankX, tankY + tankH);
    for (let wx = 0; wx <= tankW; wx += 5) {
        const normX = (wx / tankW) - 0.5;
        const wy = baseSurfaceY - 2 + normX * -sloshTilt + Math.sin(wt + 1.5 + wx * 0.13) * waveAmp;
        ctx.lineTo(tankX + wx, wy);
    }
    ctx.lineTo(tankX + tankW, tankY + tankH);
    ctx.closePath();
    ctx.fill();
    ctx.globalAlpha = 1;

    // Vague avant brillante en dégradé
    const liqGrad = ctx.createLinearGradient(0, baseSurfaceY, 0, tankY + tankH);
    liqGrad.addColorStop(0, waterTop);
    liqGrad.addColorStop(0.55, waterBot);
    liqGrad.addColorStop(1, heat >= 85 ? '#991b1b' : (heat >= 55 ? '#9a3412' : (heat >= 30 ? '#a16207' : '#0369a1')));
    ctx.fillStyle = liqGrad;
    ctx.beginPath();
    ctx.moveTo(tankX, tankY + tankH);
    for (let wx = 0; wx <= tankW; wx += 4) {
        const normX = (wx / tankW) - 0.5;
        const wy = baseSurfaceY + 2 + normX * sloshTilt + Math.sin(wt + wx * 0.15) * waveAmp;
        ctx.lineTo(tankX + wx, wy);
    }
    ctx.lineTo(tankX + tankW, tankY + tankH);
    ctx.closePath();
    ctx.fill();

    // Ligne d'écume blanche brillante sur la surface de l'eau
    ctx.strokeStyle = 'rgba(255, 255, 255, 0.90)';
    ctx.lineWidth = 2.0;
    ctx.beginPath();
    for (let wx = 0; wx <= tankW; wx += 4) {
        const normX = (wx / tankW) - 0.5;
        const wy = baseSurfaceY + 2 + normX * sloshTilt + Math.sin(wt + wx * 0.15) * waveAmp;
        if (wx === 0) ctx.moveTo(tankX + wx, wy);
        else ctx.lineTo(tankX + wx, wy);
    }
    ctx.stroke();

    // Bulles d'air & d'ébullition avec petit reflet brillant
    const activeBubblesCount = isBoiling ? 18 : Math.max(5, Math.floor(heatRatio * 14) + 3);
    for (let i = 0; i < activeBubblesCount; i++) {
        const b = gameState.steamBubbles[i];
        b.y -= b.speed * (isBoiling ? 0.055 : 0.016);
        if (b.y < 0.24) {
            b.y = 0.94;
            b.x = 0.10 + Math.random() * 0.80;
        }
        const bx = tankX + b.x * tankW;
        const by = tankY + b.y * tankH;
        const br = b.r * (isBoiling ? 1.25 : 0.78);
        ctx.fillStyle = isBoiling ? 'rgba(254, 240, 138, 0.90)' : 'rgba(255, 255, 255, 0.42)';
        ctx.strokeStyle = isBoiling ? 'rgba(255, 255, 255, 0.95)' : 'rgba(255, 255, 255, 0.86)';
        ctx.lineWidth = 1.1;
        ctx.beginPath();
        ctx.arc(bx, by, br, 0, Math.PI * 2);
        ctx.fill();
        ctx.stroke();

        // Point de brillance sur la bulle
        ctx.fillStyle = '#ffffff';
        ctx.beginPath();
        ctx.arc(bx - br * 0.32, by - br * 0.32, Math.max(0.8, br * 0.32), 0, Math.PI * 2);
        ctx.fill();
    }

    // Grands reflets courbés de plastique transparent (effet acrylique brillant)
    drawToyPlasticShine(ctx, tankX + 7, tankY + 6, 9, tankH - 12, 4.5, 0.56);
    drawToyPlasticShine(ctx, tankX + 19, tankY + 8, 3.2, tankH - 18, 1.6, 0.34);
    drawToyPlasticShine(ctx, tankX + tankW - 12, tankY + 10, 4, tankH - 20, 2, 0.28);
    ctx.restore();

    // Colliers de serrage plastique sur les côtés du réservoir transparent
    [-1, 1].forEach((side) => {
        const cx = side < 0 ? tankX - 3 : tankX + tankW - 6;
        ctx.fillStyle = theme.clampCol;
        ctx.strokeStyle = '#0f172a';
        ctx.lineWidth = 2.0;
        ctx.beginPath();
        ctx.roundRect(cx, tankY + 12, 9, tankH - 24, 4);
        ctx.fill();
        ctx.stroke();
    });

    // Contour net brillant autour du réservoir transparent
    ctx.strokeStyle = '#0f172a';
    ctx.lineWidth = 2.6;
    ctx.beginPath();
    ctx.roundRect(tankX, tankY, tankW, tankH, 14);
    ctx.stroke();

    ctx.strokeStyle = isBoiling ? '#ef4444' : 'rgba(255, 255, 255, 0.65)';
    ctx.lineWidth = 1.6;
    ctx.beginPath();
    ctx.roundRect(tankX + 2.2, tankY + 2.2, tankW - 4.4, tankH - 4.4, 12);
    ctx.stroke();

    // 8. MINI MANOMÈTRE JOUET À CADRAN BLANC SUR L'ÉPAULE DROITE
    const gx = gunCenterX + (wId === 'cannon' ? 70 : (wId === 'smg' ? 54 : 58));
    const gy = gunBottomY - (wId === 'smg' ? 58 : 70);
    const gr = wId === 'cannon' ? 14.5 : (wId === 'smg' ? 12.5 : 13.8);
    drawToyPressureDial(ctx, gx, gy, gr, heatRatio, isBoiling, isBoiling ? '#ef4444' : theme.bezelCol, nowMs);

    // 9. POD THERMOMÈTRE JOUET ARRONDI SOUS LE RÉSERVOIR + BARRE LED 8 SEGMENTS
    const lcdW = 90;
    const lcdH = 26;
    const lcdX = gunCenterX - lcdW * 0.5;
    const lcdY = gunBottomY - 38;

    // Boîtier plastique arrondi coloré autour de l'écran
    ctx.fillStyle = isBoiling ? '#ef4444' : theme.bezelCol;
    ctx.strokeStyle = '#0f172a';
    ctx.lineWidth = 2.2;
    ctx.beginPath();
    ctx.roundRect(lcdX - 3.5, lcdY - 3, lcdW + 7, lcdH + 6, 9);
    ctx.fill();
    ctx.stroke();

    // Fenêtre foncée contrastée pour garder la lecture ultra-nette
    ctx.fillStyle = '#0f172a';
    ctx.beginPath();
    ctx.roundRect(lcdX, lcdY, lcdW, lcdH, 6);
    ctx.fill();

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
    const segGap = 2.2;
    const segTotalW = lcdW - 12;
    const segW = (segTotalW - segGap * (segCount - 1)) / segCount;
    const segColors = ['#22d3ee', '#22d3ee', '#22d3ee', '#facc15', '#facc15', '#f97316', '#f97316', '#ef4444'];
    for (let s = 0; s < segCount; s++) {
        const sx = lcdX + 6 + s * (segW + segGap);
        const sy = lcdY + 15.5;
        ctx.fillStyle = s < litSegs ? segColors[s] : 'rgba(51, 65, 85, 0.55)';
        ctx.beginPath();
        ctx.roundRect(sx, sy, segW, 6, 2);
        ctx.fill();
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
