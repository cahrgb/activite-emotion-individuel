function onRoundCleared() {
    pauseForModal();

    const lvl = getActiveLevel();
    const nextRound = Math.min(gameState.totalRounds, gameState.currentRound + 1);
    gameState.pendingNextRound = nextRound;
    sfx.playRoundClear();

    const cardEl = document.getElementById('roundModalCard');
    const badgeEl = document.getElementById('roundModalBadge');
    const emojiEl = document.getElementById('roundModalEmoji');
    const titleEl = document.getElementById('roundModalTitle');
    const descEl = document.getElementById('roundModalDesc');
    const tipEl = document.getElementById('roundModalTip');
    const btnEl = document.getElementById('btnStartNextRound');

    if (nextRound === 2) {
        const m = lvl.round2Modal;
        cardEl.className = "doom-panel max-w-md w-full rounded-xl p-6 border-4 border-amber-400 text-center shadow-2xl";
        badgeEl.className = "inline-block bg-emerald-700 text-emerald-100 font-pixel text-[10px] px-3 py-1 rounded mb-2";
        badgeEl.textContent = "✅ ROUND 1 RÉUSSI !";
        emojiEl.textContent = m.emoji;
        titleEl.className = "font-pixel text-base sm:text-lg text-amber-300 mb-2 leading-snug";
        titleEl.textContent = m.title;
        descEl.textContent = m.desc;
        tipEl.textContent = m.tip;
        btnEl.className = "doom-btn bg-amber-700 hover:bg-amber-600 px-6 py-3 rounded-lg font-pixel text-xs sm:text-sm text-white border-amber-300 shadow-lg";
        btnEl.textContent = m.btnText;
    } else {
        const m = lvl.round3Modal;
        const isBell = lvl.bossAuraType === 'bell';
        cardEl.className = isBell
            ? "doom-panel max-w-md w-full rounded-xl p-6 border-4 border-amber-400 text-center shadow-2xl"
            : "doom-panel max-w-md w-full rounded-xl p-6 border-4 border-blue-400 text-center shadow-2xl";
        badgeEl.className = isBell
            ? "inline-block bg-red-800 text-amber-100 font-pixel text-[10px] px-3 py-1 rounded mb-2"
            : "inline-block bg-blue-800 text-sky-100 font-pixel text-[10px] px-3 py-1 rounded mb-2";
        badgeEl.textContent = "✅ ROUND 2 RÉUSSI !";
        emojiEl.textContent = m.emoji;
        titleEl.className = isBell
            ? "font-pixel text-base sm:text-lg text-amber-300 mb-2 leading-snug"
            : "font-pixel text-base sm:text-lg text-sky-300 mb-2 leading-snug";
        titleEl.textContent = m.title;
        descEl.textContent = m.desc;
        tipEl.textContent = m.tip;
        btnEl.className = isBell
            ? "doom-btn bg-red-700 hover:bg-red-600 px-6 py-3 rounded-lg font-pixel text-xs sm:text-sm text-white border-amber-300 shadow-lg"
            : "doom-btn bg-blue-700 hover:bg-blue-600 px-6 py-3 rounded-lg font-pixel text-xs sm:text-sm text-white border-sky-300 shadow-lg";
        btnEl.textContent = m.btnText;
    }

    document.getElementById('roundTransitionModal').classList.remove('hidden');
    updateHUD();
}

window.proceedToNextRound = function() {
    const lvl = getActiveLevel();
    const roundsCfg = getActiveRoundsConfig();
    const nextRound = gameState.pendingNextRound || Math.min(gameState.totalRounds, gameState.currentRound + 1);
    document.getElementById('roundTransitionModal').classList.add('hidden');

    gameState.knockdownTimer = 0;
    gameState.knockdownDuration = 0;
    lvl.resetStationsBetweenRounds();

    const start = lvl.playerStart || { x: 12.5, y: 7.5, dirX: -1, dirY: 0, planeX: 0, planeY: 0.66 };
    gameState.player.x = start.x;
    gameState.player.y = start.y;
    gameState.player.dirX = start.dirX;
    gameState.player.dirY = start.dirY;
    gameState.player.planeX = start.planeX;
    gameState.player.planeY = start.planeY;
    gameState.player.walkBob = 0;
    gameState.player.knockbackX = 0;
    gameState.player.knockbackY = 0;
    gameState.player.jumpZ = 0;
    gameState.player.jumpVz = 0;
    gameState.player.jumpBuffer = 0;

    applyContinuousCooling(35);
    startRound(nextRound);

    if (nextRound !== 3) {
        sfx.playCardPickup();
        const unlocked = Array.isArray(gameState.unlockedWeapons) ? gameState.unlockedWeapons : [];
        if (nextRound === 2 && gameState.activeLevelId === 2 && !unlocked.includes('smg')) {
            showArenaToast('⚡🔫 La Mitraillette à eau est apparue dans le gymnase !');
        } else if (nextRound === 2 && gameState.activeLevelId === 3 && !unlocked.includes('cannon')) {
            showArenaToast('🌊💥 Le Méga-Canon à eau est apparu dans la cour !');
        } else {
            showArenaToast(roundsCfg[nextRound].startToast);
        }
    }
    resumeGameplayAndCapture();
};

function triggerGameOver() {
    if (typeof stopBossIntro === 'function') stopBossIntro();
    pauseForModal();
    gameState.bossProximity = 0;
    gameState.bossDistance = Infinity;
    gameState.knockdownTimer = 0;
    updateHUD();
    sfx.playBoilAlarm();
    document.getElementById('overheatLockBanner').classList.add('hidden');

    const lvl = getActiveLevel();
    const roundsCfg = getActiveRoundsConfig();
    const cfg = roundsCfg[gameState.currentRound] || roundsCfg[1];
    const roundBadgeEl = document.getElementById('gameOverRoundBadge');
    if (roundBadgeEl) {
        roundBadgeEl.textContent = cfg.badgeText;
    }

    const tipEl = document.getElementById('gameOverTipText');
    if (tipEl && lvl.gameOverTip) {
        tipEl.textContent = lvl.gameOverTip;
    }

    const retryBtn = document.getElementById('btnRetryRound');
    if (retryBtn) {
        retryBtn.textContent = gameState.currentRound > 1
            ? `🔄 ROUND ${gameState.currentRound}`
            : '🔄 REJOUER';
    }

    const restartAllBtn = document.getElementById('btnRestartAll');
    if (restartAllBtn) {
        restartAllBtn.classList.toggle('hidden', gameState.currentRound === 1);
    }

    document.getElementById('gameOverTitle').textContent = '💥 100°C !';
    document.getElementById('gameOverReason').textContent = 'Fusil en ébullition pendant 10s.';

    document.getElementById('gameOverModal').classList.remove('hidden');
}

function showArenaToast(msg) {
    const toast = document.getElementById('arenaToast');
    const textEl = document.getElementById('arenaToastText');
    if (!toast || !textEl) return;
    textEl.textContent = msg;
    toast.classList.remove('hidden');
    clearTimeout(window.toastTimeout);
    window.toastTimeout = setTimeout(() => {
        toast.classList.add('hidden');
    }, 1600);
}
/***********************************************************************
 * MISE À JOUR DU HUD, SYMPTÔMES À L'ÉCRAN & MOYENS INTERNES/EXTERNES
 ***********************************************************************/
function updateHUD() {
    const heat = Math.round(gameState.overheat);
    const waterCelsius = Math.round(20 + (heat * 0.8));
    const st = gameState.stationState;
    const lvl = getActiveLevel();
    const isSafe = lvl.isPlayerSafeInStation();
    const isKnocked = gameState.knockdownTimer > 0;
    const bossProx = Math.max(0, Math.min(1, gameState.bossProximity || 0));

    document.getElementById('overheatBarFill').style.width = `${heat}%`;

    const waterTempEl = document.getElementById('waterTempText');
    const screenGlow = document.getElementById('screenHeatGlow');
    const moodLabel = document.getElementById('faceMoodLabel');

    if (gameState.isBoilingLocked || heat >= 100) {
        waterTempEl.textContent = `100°C`;
        waterTempEl.className = "font-pixel text-xs sm:text-sm text-red-500 animate-pulse";
        moodLabel.textContent = "BOUILLANT";
        moodLabel.className = "text-[10px] font-pixel text-red-500 animate-bounce mt-1";
    } else if (heat >= 70) {
        waterTempEl.textContent = `${waterCelsius}°C`;
        waterTempEl.className = "font-pixel text-xs sm:text-sm text-orange-400";
        moodLabel.textContent = "FÂCHÉ";
        moodLabel.className = "text-[10px] font-pixel text-orange-400 mt-1";
    } else if (heat >= 38) {
        waterTempEl.textContent = `${waterCelsius}°C`;
        waterTempEl.className = "font-pixel text-xs sm:text-sm text-amber-300";
        moodLabel.textContent = "IRRITÉ";
        moodLabel.className = "text-[10px] font-pixel text-amber-300 mt-1";
    } else {
        waterTempEl.textContent = `${waterCelsius}°C`;
        waterTempEl.className = "font-pixel text-xs sm:text-sm text-cyan-400";
        moodLabel.textContent = "CALME";
        moodLabel.className = "text-[10px] font-pixel text-emerald-400 mt-1";
    }

    if (isKnocked) {
        moodLabel.textContent = "À TERRE !";
        moodLabel.className = "text-[10px] font-pixel text-yellow-300 animate-pulse mt-1";
    } else if (bossProx >= 0.45 && !isSafe && heat < 70) {
        if (lvl.bossAuraType === 'bell') {
            moodLabel.textContent = bossProx >= 0.65 ? "TROP FORT" : "SURCHARGE";
            moodLabel.className = bossProx >= 0.65
                ? "text-[10px] font-pixel text-amber-300 animate-pulse mt-1"
                : "text-[10px] font-pixel text-orange-300 mt-1";
        } else if (bossProx >= 0.65) {
            moodLabel.textContent = "DOUTE...";
            moodLabel.className = "text-[10px] font-pixel text-sky-300 animate-pulse mt-1";
        } else {
            moodLabel.textContent = "STRESSÉ";
            moodLabel.className = "text-[10px] font-pixel text-blue-300 mt-1";
        }
    }

    // Bandeau & vignette de mise à terre (Niveau 2)
    const kdOverlay = document.getElementById('knockdownOverlay');
    const kdBanner = document.getElementById('knockdownBanner');
    const kdText = document.getElementById('knockdownCountdownText');
    if (kdOverlay && kdBanner && kdText) {
        if (isKnocked) {
            kdOverlay.classList.remove('opacity-0');
            kdOverlay.classList.add('opacity-100');
            kdBanner.classList.remove('hidden');
            kdText.textContent = `💫 À TERRE · ${Math.max(0, gameState.knockdownTimer).toFixed(1)}s · Clic droit`;
        } else {
            kdOverlay.classList.add('opacity-0');
            kdOverlay.classList.remove('opacity-100');
            kdBanner.classList.add('hidden');
        }
    }

    // Voile d'aura et messages liés à la proximité du Boss
    const bossBlueStr = bossProx.toFixed(3);
    if (window._lastBossBlueStr !== bossBlueStr) {
        window._lastBossBlueStr = bossBlueStr;
        document.body.style.setProperty('--boss-blue', bossBlueStr);
    }

    const bossBlueOverlay = document.getElementById('bossBlueOverlay');
    if (bossBlueOverlay) {
        bossBlueOverlay.style.opacity = bossProx > 0.01 ? (0.18 + bossProx * 0.82).toFixed(3) : '0';
    }

    const doubtTags = document.querySelectorAll('#selfDoubtOverlay .doubt-tag');
    doubtTags.forEach((el) => {
        const minProx = Number(el.dataset.minProx || 0.2);
        if (bossProx >= minProx) {
            el.classList.remove('opacity-0', 'scale-90');
            el.classList.add('opacity-100', 'scale-100');
            if (bossProx >= Math.min(0.85, minProx + 0.18)) {
                el.classList.add('doubt-shiver');
            } else {
                el.classList.remove('doubt-shiver');
            }
            if (bossProx >= 0.82) {
                el.classList.add('boiling-shake');
            } else {
                el.classList.remove('boiling-shake');
            }
        } else {
            el.classList.add('opacity-0', 'scale-90');
            el.classList.remove('opacity-100', 'scale-100', 'doubt-shiver', 'boiling-shake');
        }
    });

    if (isSafe || gameState.swingState.onSwing) {
        screenGlow.className = "absolute inset-0 pointer-events-none transition-opacity duration-300 opacity-100 tent-calm-glow";
    } else if (gameState.isBoilingLocked || heat >= 100) {
        screenGlow.className = "absolute inset-0 pointer-events-none transition-opacity duration-300 opacity-100 overheat-screen-glow";
    } else if (heat >= 70) {
        screenGlow.className = "absolute inset-0 pointer-events-none transition-opacity duration-300 opacity-60 overheat-screen-glow";
    } else {
        screenGlow.className = "absolute inset-0 pointer-events-none transition-opacity duration-300 opacity-0";
    }

    // Symptômes de la colère envahissant l'écran à haute température
    const symptomTags = document.querySelectorAll('#angerSymptomsOverlay .symptom-tag');
    symptomTags.forEach((el) => {
        const minHeat = Number(el.dataset.minHeat || 55);
        if (heat >= minHeat) {
            el.classList.remove('opacity-0', 'scale-90');
            el.classList.add(isSafe ? 'opacity-60' : 'opacity-100', 'scale-100');
            el.classList.remove(isSafe ? 'opacity-100' : 'opacity-60');
            if (heat >= 75 && !isSafe) {
                el.classList.add('symptom-tremble');
            } else {
                el.classList.remove('symptom-tremble');
            }
            if (heat >= 95 && !isSafe) {
                el.classList.add('boiling-shake');
            } else {
                el.classList.remove('boiling-shake');
            }
        } else {
            el.classList.add('opacity-0', 'scale-90');
            el.classList.remove('opacity-100', 'opacity-60', 'scale-100', 'symptom-tremble', 'boiling-shake');
        }
    });

    if (heat < 55) {
        gameState.angerAwarenessAcked = false;
    } else if (heat >= 70 && !gameState.angerAwarenessAcked && !gameState.paused && !hasAnyBlockingModalOpen() && !(typeof isBossIntroActive === 'function' && isBossIntroActive())) {
        openAngerAwarenessModal();
    }

    // État en lecture seule des « Moyens internes » (barre du bas + roue)
    Object.values(INTERNAL_STRATEGIES).forEach((def) => {
        const cd = gameState.internalCooldowns[def.slot] || 0;
        const hudEl = document.getElementById(def.hudCdId);
        if (!hudEl) return;

        if (cd > 0) {
            hudEl.textContent = `${def.emoji} ${Math.ceil(cd)}s`;
            hudEl.className = "bg-slate-950/90 border border-slate-700 rounded px-1 py-1 text-center font-pixel text-[9px] sm:text-[10px] text-amber-300 whitespace-nowrap opacity-65";
        } else {
            hudEl.textContent = `${def.emoji} ✓`;
            hudEl.className = "bg-slate-900/90 border border-cyan-500/40 rounded px-1 py-1 text-center font-pixel text-[9px] sm:text-[10px] text-emerald-300 whitespace-nowrap";
        }
    });
    if (typeof updateInternalWheelUI === 'function') {
        updateInternalWheelUI();
    }

    // Prompt d'interaction contextuel (moyens externes)
    const interactBox = document.getElementById('interactPrompt');
    const interactBtn = document.getElementById('btnInteractPrompt');
    if (interactBox && interactBtn) {
        const activeExitPrompt = lvl.getActiveStationExitPrompt();
        if (activeExitPrompt) {
            interactBtn.textContent = activeExitPrompt;
            interactBox.classList.remove('hidden');
        } else if (!isKnocked) {
            const nearest = typeof getNearestStation === 'function' ? getNearestStation() : null;
            if (nearest) {
                interactBtn.textContent = getStationPromptLabel(nearest);
                interactBox.classList.remove('hidden');
            } else {
                interactBox.classList.add('hidden');
            }
        } else {
            interactBox.classList.add('hidden');
        }
    }

    // Badges outils actifs (Lézard lourd / Objet sensoriel, non cliquables)
    const activeBadge = document.getElementById('activeToolBadge');
    const dropLizardBtn = document.getElementById('btnDropLizard');
    const sensoryPill = document.getElementById('sensoryActivePill');
    if (activeBadge && dropLizardBtn && sensoryPill) {
        if (lvl.hasLizard && st.lizardEquipped) {
            const remLizard = Math.max(0, st.lizardTimer);
            dropLizardBtn.textContent = `[R] 🦎 ${remLizard.toFixed(1)}s`;
            if (remLizard <= 1.5) {
                dropLizardBtn.className = "doom-panel px-3 py-1 rounded-full border border-amber-400 text-amber-200 animate-pulse text-xs sm:text-sm font-bold shadow-lg whitespace-nowrap";
            } else {
                dropLizardBtn.className = "doom-panel px-3 py-1 rounded-full border border-emerald-400 text-emerald-200 text-xs sm:text-sm font-bold shadow-lg whitespace-nowrap";
            }
        } else {
            dropLizardBtn.classList.add('hidden');
        }
        if (lvl.hasSensory && st.sensoryTimer > 0) {
            sensoryPill.textContent = `🧸 ${st.sensoryTimer.toFixed(1)}s`;
            sensoryPill.classList.remove('hidden');
        } else {
            sensoryPill.classList.add('hidden');
        }
        if ((lvl.hasLizard && st.lizardEquipped) || (lvl.hasSensory && st.sensoryTimer > 0)) {
            activeBadge.classList.remove('hidden');
        } else {
            activeBadge.classList.add('hidden');
        }
    }

    // Badge de Round et barre de progression : Ennemis restants / Boss
    const roundsCfg = getActiveRoundsConfig();
    const cfg = roundsCfg[gameState.currentRound] || roundsCfg[1];
    const roundBadgeEl = document.getElementById('roundBadge');
    if (roundBadgeEl) {
        roundBadgeEl.textContent = cfg.badgeText;
        roundBadgeEl.className = cfg.badgeClass;
    }

    const waterGunBanner = document.getElementById('waterGunObjectiveBanner');
    if (waterGunBanner) {
        const needGun = gameState.activeLevelId === 1 && gameState.currentRound === 1 && !gameState.hasWaterGun;
        waterGunBanner.classList.toggle('hidden', !needGun);
    }

    const levelExitBanner = document.getElementById('levelExitBanner');
    const levelExitBannerText = document.getElementById('levelExitBannerText');
    if (levelExitBanner && levelExitBannerText) {
        const showExitBanner = Boolean((gameState.levelCleared || gameState.levelReplayIdle) && !lvl.isPrologue);
        levelExitBanner.classList.toggle('hidden', !showExitBanner);
        if (showExitBanner) {
            if (gameState.levelReplayIdle) {
                levelExitBannerText.textContent = '✅ Niveau terminé · ▶ [E] sur le signe Play pour recommencer, ou 🚪 Sortir';
            } else if (lvl.id === 1) {
                levelExitBannerText.textContent = '🏆 Sors de la classe par la porte → 🏀 Direction le Gymnase !';
            } else if (lvl.id === 2) {
                levelExitBannerText.textContent = '🏆 Sors du gymnase par la porte → 🌳 Direction la Cour de Récré !';
            } else {
                levelExitBannerText.textContent = "🏆 Rentre à l'école par la porte → 🏫 Retour au Hub !";
            }
        }
    }

    const bossHpBar = document.getElementById('bossHpBar');
    const bossHpText = document.getElementById('bossHpText');

    if (lvl.isPrologue) {
        const mi = gameState.morningIntro;
        if (mi.busDepartureActive) {
            bossHpBar.style.width = '100%';
            bossHpBar.className = 'h-full bg-gradient-to-r from-amber-500 via-orange-400 to-yellow-300 transition-all duration-300';
            bossHpText.textContent = '🚌 En route vers la maison...';
        } else if (mi.completed) {
            const doneCount = Array.isArray(gameState.sessionCompletedLevels) ? gameState.sessionCompletedLevels.length : 0;
            bossHpBar.style.width = `${Math.round((doneCount / 3) * 100)}%`;
            bossHpBar.className = 'h-full bg-gradient-to-r from-cyan-500 via-emerald-400 to-amber-400 transition-all duration-300';
            bossHpText.textContent = doneCount >= 3
                ? '🚌 JOURNÉE TERMINÉE · Va dans l\'autobus pour partir !'
                : `🏫 HUB · Niveaux terminés : ${doneCount}/3`;
        } else {
            const pct = Math.round((mi.progress || 0) * 100);
            bossHpBar.style.width = `${pct}%`;
            bossHpBar.className = cfg.barClass;
            if (!mi.checkinDone) {
                bossHpText.textContent = '🚌 Arrivée à l\'école...';
            } else if (mi.busRideActive) {
                bossHpText.textContent = '🚌 L\'autobus arrive devant l\'école...';
            } else if (!mi.exitedBus) {
                bossHpText.textContent = '🚌 Avance dans l\'allée et sors à droite →';
            } else if (!mi.lockerDone) {
                bossHpText.textContent = '🔐 Va ouvrir ton casier [E]';
            } else {
                bossHpText.textContent = '🚪 Entre dans ta classe ouverte →';
            }
        }
    } else if (gameState.levelReplayIdle) {
        bossHpBar.style.width = '100%';
        bossHpBar.className = 'h-full bg-gradient-to-r from-cyan-500 via-emerald-400 to-teal-300 transition-all duration-300';
        bossHpText.textContent = '✅ NIVEAU TERMINÉ · ▶ SIGNE PLAY POUR RECOMMENCER';
    } else if (gameState.levelCleared) {
        bossHpBar.style.width = '100%';
        bossHpBar.className = 'h-full bg-gradient-to-r from-emerald-500 via-teal-400 to-amber-300 transition-all duration-300';
        if (lvl.id === 1) {
            bossHpText.textContent = '🏆 SORTIE OUVERTE → 🏀 DIRECTION LE GYMNASE';
        } else if (lvl.id === 2) {
            bossHpText.textContent = '🏆 SORTIE OUVERTE → 🌳 DIRECTION LA COUR';
        } else {
            bossHpText.textContent = '🏆 SORTIE OUVERTE → 🏫 RETOUR AU HUB';
        }
    } else if (!cfg.isBossRound) {
        const progressPct = gameState.totalBugsToDefeat > 0
            ? (gameState.bugsDefeated / gameState.totalBugsToDefeat) * 100
            : 0;
        bossHpBar.style.width = `${progressPct}%`;
        bossHpBar.className = cfg.barClass;
        const roundIcon = gameState.currentRound === 1 ? (lvl.enemyIconR1 || '🟢') : (lvl.enemyIconR2 || '🔥');
        bossHpText.textContent = `${roundIcon} ${gameState.bugsDefeated}/${gameState.totalBugsToDefeat}`;
    } else {
        const bossPct = gameState.bossMaxHp > 0
            ? Math.max(0, Math.round((gameState.bossHp / gameState.bossMaxHp) * 100))
            : 0;
        bossHpBar.style.width = `${bossPct}%`;
        bossHpBar.className = gameState.bossEnraged
            ? 'h-full bg-gradient-to-r from-blue-700 via-red-600 to-indigo-500 transition-all duration-300'
            : cfg.barClass;
        bossHpText.textContent = gameState.bossEnraged
            ? `${lvl.bossEnragedBarLabel} ${bossPct}%`
            : `${lvl.bossBarLabel} ${bossPct}%`;
    }

    drawDoomGuyFace(heat, bossProx);
    if (typeof updateWeaponMenuUI === 'function') {
        updateWeaponMenuUI();
    }
}

// --- Dessin du visage style DOOM-Guy qui réagit à la Jauge de Feu, au Boss et à la mise à terre ---
function drawDoomGuyFace(heat, bossProx = 0) {
    faceCtx.clearRect(0, 0, faceCanvas.width, faceCanvas.height);

    const lvl = getActiveLevel();
    const isKnocked = gameState.knockdownTimer > 0;
    const isBellAura = lvl.bossAuraType === 'bell';
    const isBlueDread = bossProx > 0.2 && heat < 75;

    // Fond de l'écran radar
    faceCtx.fillStyle = isKnocked
        ? '#451a03'
        : (heat >= 80
            ? '#450a0a'
            : (isBlueDread ? (isBellAura ? '#451a03' : '#0c1e4a') : (heat >= 45 ? '#422006' : '#091e26')));
    faceCtx.fillRect(0, 0, 76, 68);

    // Tête / Peau (devient rouge/chaude quand la jauge monte)
    if (heat >= 85) {
        faceCtx.fillStyle = '#ef4444';
    } else if (heat >= 50) {
        faceCtx.fillStyle = '#fb923c';
    } else {
        faceCtx.fillStyle = '#fdba74';
    }
    faceCtx.fillRect(18, 12, 40, 44);

    // Casque / Cheveux DOOM
    faceCtx.fillStyle = '#57534e';
    faceCtx.fillRect(15, 6, 46, 12);
    faceCtx.fillStyle = '#22d3ee';
    faceCtx.fillRect(24, 9, 28, 5);

    // Joues rouges intenses si chaleur > 45
    if (heat >= 45) {
        faceCtx.fillStyle = '#dc2626';
        faceCtx.fillRect(20, 34, 9, 7);
        faceCtx.fillRect(47, 34, 9, 7);
    }

    const drawShieldBorder = () => {
        if (gameState.invincibilityTimer > 0) {
            const pulse = 0.55 + 0.45 * Math.sin(performance.now() * 0.018);
            faceCtx.save();
            faceCtx.strokeStyle = `rgba(34, 211, 238, ${pulse.toFixed(2)})`;
            faceCtx.lineWidth = 4;
            faceCtx.strokeRect(2, 2, faceCanvas.width - 4, faceCanvas.height - 4);
            faceCtx.strokeStyle = `rgba(251, 191, 36, ${(pulse * 0.85).toFixed(2)})`;
            faceCtx.lineWidth = 1.5;
            faceCtx.strokeRect(4, 4, faceCanvas.width - 8, faceCanvas.height - 8);
            faceCtx.restore();
        }
    };

    if (isKnocked) {
        // Yeux en X / étourdis et petites étoiles jaunes
        faceCtx.strokeStyle = '#0f172a';
        faceCtx.lineWidth = 2.5;
        faceCtx.beginPath();
        faceCtx.moveTo(25, 24); faceCtx.lineTo(33, 31);
        faceCtx.moveTo(33, 24); faceCtx.lineTo(25, 31);
        faceCtx.moveTo(43, 24); faceCtx.lineTo(51, 31);
        faceCtx.moveTo(51, 24); faceCtx.lineTo(43, 31);
        faceCtx.stroke();

        // Bouche ondulante étourdie
        faceCtx.beginPath();
        faceCtx.moveTo(28, 46);
        faceCtx.quadraticCurveTo(34, 42, 38, 46);
        faceCtx.quadraticCurveTo(42, 50, 48, 46);
        faceCtx.stroke();

        // Étoiles jaunes qui tournent au-dessus du casque
        const t = performance.now() * 0.006;
        faceCtx.fillStyle = '#fde047';
        [0, 2.1, 4.2].forEach((off) => {
            const sx = 38 + Math.cos(t + off) * 20;
            const sy = 9 + Math.sin(t + off) * 3;
            faceCtx.fillRect(sx - 2, sy - 2, 4, 4);
        });
        drawShieldBorder();
        return;
    }

    // Yeux et sourcils (écarquillés si le Boss approche)
    faceCtx.fillStyle = '#ffffff';
    if (isBlueDread) {
        faceCtx.fillRect(23, 23, 11, 9);
        faceCtx.fillRect(42, 23, 11, 9);
    } else {
        faceCtx.fillRect(24, 24, 10, 7);
        faceCtx.fillRect(42, 24, 10, 7);
    }

    faceCtx.fillStyle = heat >= 80 ? '#fef08a' : '#0f172a';
    if (isBlueDread) {
        faceCtx.fillRect(27, 26, 3, 3);
        faceCtx.fillRect(46, 26, 3, 3);
    } else {
        faceCtx.fillRect(27, 26, 4, 4);
        faceCtx.fillRect(45, 26, 4, 4);
    }

    // Sourcils inclinés selon la colère ou l'inquiétude
    faceCtx.strokeStyle = '#1c1917';
    faceCtx.lineWidth = 3;
    faceCtx.beginPath();
    if (heat >= 45) {
        faceCtx.moveTo(22, 20);
        faceCtx.lineTo(35, 25);
        faceCtx.moveTo(54, 20);
        faceCtx.lineTo(41, 25);
    } else if (isBlueDread) {
        faceCtx.moveTo(22, 22);
        faceCtx.lineTo(34, 19);
        faceCtx.moveTo(54, 22);
        faceCtx.lineTo(42, 19);
    } else {
        faceCtx.moveTo(23, 21);
        faceCtx.lineTo(34, 21);
        faceCtx.moveTo(42, 21);
        faceCtx.lineTo(53, 21);
    }
    faceCtx.stroke();

    // Goutte de sueur d'inquiétude sur la tempe quand le Boss approche
    if (isBlueDread) {
        faceCtx.fillStyle = isBellAura ? '#fbbf24' : '#38bdf8';
        faceCtx.beginPath();
        faceCtx.moveTo(54, 19);
        faceCtx.lineTo(57, 25);
        faceCtx.arc(54, 25, 3, 0, Math.PI, false);
        faceCtx.closePath();
        faceCtx.fill();
    }

    // Bouche (Mâchoire serrée / Grincement de dents)
    if (heat >= 70) {
        faceCtx.fillStyle = '#ffffff';
        faceCtx.fillRect(26, 43, 24, 8);
        faceCtx.strokeStyle = '#0f172a';
        faceCtx.lineWidth = 1.5;
        faceCtx.strokeRect(26, 43, 24, 8);
        for (let x = 31; x < 50; x += 5) {
            faceCtx.beginPath();
            faceCtx.moveTo(x, 43);
            faceCtx.lineTo(x, 51);
            faceCtx.stroke();
        }
    } else if (heat >= 38) {
        faceCtx.fillStyle = '#7c2d12';
        faceCtx.fillRect(28, 45, 20, 4);
    } else {
        faceCtx.fillStyle = '#0f172a';
        faceCtx.fillRect(29, 45, 18, 3);
    }

    // Vapeur qui sort des oreilles à 100%
    if (heat >= 95) {
        faceCtx.fillStyle = '#f8fafc';
        faceCtx.beginPath();
        faceCtx.arc(10, 26, 5, 0, Math.PI * 2);
        faceCtx.arc(66, 26, 5, 0, Math.PI * 2);
        faceCtx.fill();
    }
    drawShieldBorder();
}

/***********************************************************************
 * CAPTURE DU CURSEUR (POINTER LOCK), ROUE DE CHOIX & CARTES BUG/INTERNES
 ***********************************************************************/
const BLOCKING_MODAL_IDS = [
    'bugCardModal',
    'cryoExerciseModal',
    'angerPreventionModal',
    'angerAwarenessModal',
    'level3IntroModal',
    'helpModal',
    'roundTransitionModal',
    'victoryModal',
    'gameEndingModal',
    'replayConfirmModal',
    'morningCheckinModal',
    'gameOverModal'
];

function hasAnyBlockingModalOpen() {
    return BLOCKING_MODAL_IDS.some((id) => {
        const el = document.getElementById(id);
        return el && !el.classList.contains('hidden');
    });
}

function clearInputKeys() {
    Object.keys(gameState.keys).forEach((k) => {
        gameState.keys[k] = false;
    });
}

function releasePointer() {
    if (document.pointerLockElement && document.exitPointerLock) {
        try {
            document.exitPointerLock();
        } catch (err) {
            // Ignore si le navigateur refuse de libérer à ce moment
        }
    }
}

function showPointerLockOverlay() {
    if (gameState.pointerLockUnavailable) return;
    if (hasAnyBlockingModalOpen() || gameState.wheelOpen) return;
    gameState.paused = true;
    gameState.invincibilityTimer = Math.max(gameState.invincibilityTimer, 2.0);
    clearInputKeys();
    const overlay = document.getElementById('pointerLockOverlay');
    if (overlay) overlay.classList.remove('hidden');
    updateHUD();
}

function enablePointerLockFallback() {
    gameState.pointerLockUnavailable = true;
    canvas.classList.remove('cursor-captured');
    const lockOverlay = document.getElementById('pointerLockOverlay');
    if (lockOverlay) lockOverlay.classList.add('hidden');
    if (!hasAnyBlockingModalOpen() && !gameState.wheelOpen) {
        gameState.paused = false;
    }
}

function capturePointer() {
    if (gameState.pointerLockUnavailable) return;
    if (gameState.paused || gameState.wheelOpen || hasAnyBlockingModalOpen()) return;
    if (document.pointerLockElement === canvas) return;
    if (!canvas.requestPointerLock) {
        enablePointerLockFallback();
        return;
    }
    try {
        const lockPromise = canvas.requestPointerLock();
        if (lockPromise && typeof lockPromise.catch === 'function') {
            lockPromise.catch(() => {
                enablePointerLockFallback();
            });
        }
    } catch (err) {
        enablePointerLockFallback();
    }
}

function pauseForModal() {
    gameState.paused = true;
    gameState.wheelOpen = false;
    gameState.invincibilityTimer = Math.max(gameState.invincibilityTimer, 2.0);
    const wheelModal = document.getElementById('internalWheelModal');
    if (wheelModal) wheelModal.classList.add('hidden');
    const wheelFeedback = document.getElementById('wheelFeedback');
    if (wheelFeedback) wheelFeedback.classList.add('hidden');
    const lockOverlay = document.getElementById('pointerLockOverlay');
    if (lockOverlay) lockOverlay.classList.add('hidden');
    clearInputKeys();
    releasePointer();
}

function resumeGameplayAndCapture() {
    const wheelModal = document.getElementById('internalWheelModal');
    if (wheelModal) wheelModal.classList.add('hidden');
    const wheelFeedback = document.getElementById('wheelFeedback');
    if (wheelFeedback) wheelFeedback.classList.add('hidden');
    const lockOverlay = document.getElementById('pointerLockOverlay');
    if (lockOverlay) lockOverlay.classList.add('hidden');

    gameState.wheelOpen = false;
    gameState.paused = false;
    gameState.invincibilityTimer = 2.0;
    canvas.focus();
    updateHUD();
    if (!gameState.paused && !hasAnyBlockingModalOpen()) {
        capturePointer();
    }
}

function syncLevelDOM() {
    const lvl = getActiveLevel();
    document.body.classList.toggle('level-2', lvl.id === 2);
    document.body.classList.toggle('level-3', lvl.id === 3);
    if (lvl.headerTitle) {
        document.title = lvl.headerTitle;
    }

    const levelBadgeEl = document.getElementById('levelBadge');
    if (levelBadgeEl) {
        levelBadgeEl.textContent = lvl.shortBadge;
        levelBadgeEl.className = lvl.id === 3
            ? 'bg-sky-800 text-sky-100 border border-sky-400 px-2 py-0.5 rounded font-pixel text-[9px] sm:text-[10px] tracking-wider shadow whitespace-nowrap'
            : (lvl.id === 2
                ? 'bg-orange-700 text-amber-100 border border-orange-300 px-2 py-0.5 rounded font-pixel text-[9px] sm:text-[10px] tracking-wider shadow whitespace-nowrap'
                : 'bg-red-700 text-amber-200 border border-amber-400 px-2 py-0.5 rounded font-pixel text-[10px] sm:text-xs tracking-wider shadow whitespace-nowrap');
    }

    const cardBtn = document.getElementById('btnDrawBugCard');
    if (cardBtn) {
        cardBtn.textContent = lvl.cardButtonLabel || '🃏 Carte Bug';
    }

    const switchBtns = [
        { el: document.getElementById('btnSwitchLevel1'), id: 1 },
        { el: document.getElementById('btnSwitchLevel2'), id: 2 },
        { el: document.getElementById('btnSwitchLevel3'), id: 3 }
    ];
    switchBtns.forEach(({ el, id }) => {
        if (!el) return;
        const isCurrent = lvl.id === id;
        el.disabled = isCurrent;
        el.className = isCurrent
            ? 'doom-btn px-2.5 py-1.5 rounded text-emerald-200 bg-emerald-900/90 border border-emerald-400 text-xs sm:text-sm font-bold flex items-center gap-1 cursor-default shadow-inner'
            : 'doom-btn px-2.5 py-1.5 rounded text-sky-300 hover:text-white text-xs sm:text-sm font-bold flex items-center gap-1';
    });

    const returnHubBtn = document.getElementById('btnPauseReturnHub');
    if (returnHubBtn) {
        returnHubBtn.classList.toggle('hidden', lvl.id === 0);
    }

    const bossOverlay = document.getElementById('bossBlueOverlay');
    if (bossOverlay) {
        bossOverlay.className = lvl.bossAuraType === 'bell'
            ? 'absolute inset-0 pointer-events-none z-10 bell-overload-vignette opacity-0 transition-opacity duration-150'
            : (lvl.bossAuraType === 'gym'
                ? 'absolute inset-0 pointer-events-none z-10 gym-overload-vignette opacity-0 transition-opacity duration-150'
                : 'absolute inset-0 pointer-events-none z-10 boss-blue-vignette opacity-0 transition-opacity duration-150');
    }

    const doubtContainer = document.getElementById('selfDoubtOverlay');
    if (doubtContainer && Array.isArray(lvl.bossAuraThoughts)) {
        doubtContainer.innerHTML = '';
        lvl.bossAuraThoughts.forEach((item) => {
            const span = document.createElement('span');
            span.dataset.minProx = String(item.minProx);
            span.className = `doubt-tag opacity-0 scale-90 absolute ${item.posClass} ${item.textClass || ''} ${item.sizeClass}`;
            span.textContent = item.text;
            doubtContainer.appendChild(span);
        });
    }
}

window.selectLevelInGuide = function(levelId) {
    const targetId = levelId === 3 ? 3 : (levelId === 2 ? 2 : 1);
    window._selectedGuideLevel = targetId;

    const tab1 = document.getElementById('btnSelectGuideL1');
    const tab2 = document.getElementById('btnSelectGuideL2');
    const tab3 = document.getElementById('btnSelectGuideL3');
    const content1 = document.getElementById('guideContentLevel1');
    const content2 = document.getElementById('guideContentLevel2');
    const content3 = document.getElementById('guideContentLevel3');
    const titleEl = document.getElementById('helpModalTitle');
    const emojiEl = document.getElementById('helpModalEmoji');
    const badgeEl = document.getElementById('helpModalBadge');

    if (tab2) {
        tab2.textContent = isLevelUnlocked(2) ? '🏀 N2 Gym' : '🔒 N2 Gym';
    }
    if (tab3) {
        tab3.textContent = isLevelUnlocked(3) ? '🌳 N3 Cour' : '🔒 N3 Cour';
    }

    [
        { el: tab1, id: 1 },
        { el: tab2, id: 2 },
        { el: tab3, id: 3 }
    ].forEach(({ el, id }) => {
        if (!el) return;
        const locked = !isLevelUnlocked(id);
        const baseCls = targetId === id
            ? 'level-tab-active flex-1 py-1.5 px-2 rounded-lg font-pixel text-[9px] sm:text-[10px] transition'
            : 'level-tab-inactive flex-1 py-1.5 px-2 rounded-lg font-pixel text-[9px] sm:text-[10px] transition';
        el.className = locked ? `${baseCls} opacity-65` : baseCls;
    });

    if (content1) content1.classList.toggle('hidden', targetId !== 1);
    if (content2) content2.classList.toggle('hidden', targetId !== 2);
    if (content3) content3.classList.toggle('hidden', targetId !== 3);

    if (targetId === 3) {
        if (badgeEl) badgeEl.textContent = isLevelUnlocked(3) ? 'NIVEAU 3' : '🔒 VERROUILLÉ · N1 & N2 REQUIS';
        if (titleEl) titleEl.textContent = 'LA COUR DE RÉCRÉ';
        if (emojiEl) emojiEl.textContent = '🌳🪁🔔';
    } else if (targetId === 2) {
        if (badgeEl) badgeEl.textContent = isLevelUnlocked(2) ? 'NIVEAU 2' : '🔒 VERROUILLÉ · N1 REQUIS';
        if (titleEl) titleEl.textContent = 'LE GYMNASE';
        if (emojiEl) emojiEl.textContent = '🏀🦎🧸';
    } else {
        if (badgeEl) badgeEl.textContent = 'NIVEAU 1';
        if (titleEl) titleEl.textContent = 'MA SALLE DE CLASSE';
        if (emojiEl) emojiEl.textContent = '🔫💧🏫';
    }
};

window.switchLevel = function(levelId, opts = {}) {
    const targetId = levelId === 0 ? 0 : (levelId === 3 ? 3 : (levelId === 2 ? 2 : 1));
    if (targetId > 1 && !opts.forceUnlock && !isLevelUnlocked(targetId)) {
        sfx.playDenied();
        showArenaToast(
            targetId === 2
                ? "🔒 Termine d'abord le Niveau 1 (Classe) !"
                : "🔒 Termine d'abord les Niveaux 1 et 2 !"
        );
        return false;
    }

    const preservedHeat = opts.fromMorningPrologue ? gameState.overheat : 0;
    gameState.activeLevelId = targetId;
    window._selectedGuideLevel = targetId === 0 ? 1 : targetId;
    if (targetId > 0) gameState.preventionAskedByLevel[targetId] = false;
    if (LEVELS[targetId].requiresIntroModal && !opts.skipIntro) {
        gameState.level3IntroCompleted = false;
    }

    if (targetId === 0 && opts.returnFromLevel) {
        const mi = gameState.morningIntro;
        mi.completed = true;
        mi.checkinDone = true;
        mi.busRideActive = false;
        mi.busStopped = true;
        mi.busOffsetY = 0;
        mi.busDoorOpen = 1;
        mi.standUpProgress = 1;
        mi.busRideBob = 0;
        mi.exitedBus = true;
        mi.lockerDone = true;
        mi.returnSpawn = opts.returnFromLevel;
    }

    LEVELS[targetId].buildTextures();
    syncLevelDOM();

    gameState.totalBugsDefeatedAllRounds = 0;
    gameState.bugsDefeatedBeforeCurrentRound = 0;
    gameState.cardsUsedCount = 0;
    gameState.toolsUsedCount = 0;
    gameState.knockdownsSurvived = 0;

    resetPlayerAndStationsState();
    if (targetId === 0 && opts.returnFromLevel) {
        const spawnByLevel = {
            1: { x: 9.5, y: 10.35, dirX: 0, dirY: -1, planeX: -0.66, planeY: 0 },
            2: { x: 9.5, y: 5.55, dirX: -0.82, dirY: 0.57, planeX: 0.376, planeY: 0.541 },
            3: { x: 9.5, y: 7.5, dirX: -1, dirY: 0, planeX: 0, planeY: 0.66 }
        };
        const sp = spawnByLevel[opts.returnFromLevel] || spawnByLevel[3];
        gameState.player.x = sp.x;
        gameState.player.y = sp.y;
        gameState.player.dirX = sp.dirX;
        gameState.player.dirY = sp.dirY;
        gameState.player.planeX = sp.planeX;
        gameState.player.planeY = sp.planeY;
    }
    if (targetId === 1 && gameState.stationState) {
        gameState.stationState.classDoorOpen = 1.0;
    }
    if (opts.fromMorningPrologue) {
        gameState.overheat = preservedHeat;
    }

    const enterEmptyCompleted = Boolean(targetId > 0 && isLevelCompleted(targetId) && !opts.forceRestart);
    if (enterEmptyCompleted) {
        gameState.levelReplayIdle = true;
        gameState.levelCleared = true;
        gameState.exitDoorGraceTimer = 1.0;
        gameState.hasWaterGun = true;
        gameState.currentRound = 1;
        gameState.pendingNextRound = null;
        gameState.entities = [];
        gameState.bossProjectiles = [];
        gameState.bellWaves = [];
        gameState.bossSpawned = false;
        gameState.bossEnraged = false;
        gameState.bossProximity = 0;
        gameState.bossDistance = Infinity;
        gameState.bugsDefeated = 0;
        gameState.totalBugsToDefeat = 0;
        if (targetId === 1) {
            gameState.player.x = 2.6;
            gameState.player.y = 13.8;
        }
        if (typeof updateMorningOverwhelmOverlay === 'function') {
            updateMorningOverwhelmOverlay();
        }
        updateHUD();
        showArenaToast('✅ Niveau déjà terminé ! Approche le signe ▶ [E] pour recommencer.');
        resumeGameplayAndCapture();
        return true;
    }

    startRound(1);
    if (typeof updateMorningOverwhelmOverlay === 'function') {
        updateMorningOverwhelmOverlay();
    }
    updateHUD();

    if (LEVELS[targetId].requiresIntroModal && !gameState.level3IntroCompleted) {
        openLevel3IntroModal();
    } else if (targetId === 0 && opts.returnFromLevel) {
        const returnToasts = {
            1: '🏀 Corridor du Gymnase débloqué à gauche ! Explore bien les murs...',
            2: '🌳 Corridor de la Cour débloqué tout droit ! Explore bien les murs...',
            3: '🏆 Retour au Hub ! Tu peux rejouer n\'importe quel niveau.'
        };
        showArenaToast(returnToasts[opts.returnFromLevel] || '🏫 Retour aux casiers !');
        resumeGameplayAndCapture();
    } else if (opts.fromMorningPrologue) {
        showArenaToast('🔫 Les bugs arrivent ! Va chercher ton fusil à eau !');
        resumeGameplayAndCapture();
    } else {
        showArenaToast(getActiveRoundsConfig()[1].startToast);
        resumeGameplayAndCapture();
    }
    return true;
};

const WORKSHOP_PROFILE_KEY = 'hydrodoom_workshop_profile_v1';

function loadWorkshopProfile() {
    const fallback = {
        completedLevels: [],
        preferredByLevel: {},
        totalInternalUsed: 0,
        totalExternalUsed: 0
    };
    try {
        const raw = localStorage.getItem(WORKSHOP_PROFILE_KEY);
        if (!raw) return fallback;
        const parsed = JSON.parse(raw);
        return {
            completedLevels: Array.isArray(parsed.completedLevels) ? parsed.completedLevels : [],
            preferredByLevel: parsed.preferredByLevel && typeof parsed.preferredByLevel === 'object' ? parsed.preferredByLevel : {},
            totalInternalUsed: Number(parsed.totalInternalUsed) || 0,
            totalExternalUsed: Number(parsed.totalExternalUsed) || 0
        };
    } catch (_) {
        return fallback;
    }
}

function saveWorkshopProfile(profile) {
    try {
        localStorage.setItem(WORKSHOP_PROFILE_KEY, JSON.stringify(profile));
    } catch (_) {}
}

function isLevelCompleted(levelId) {
    return Array.isArray(gameState.sessionCompletedLevels) && gameState.sessionCompletedLevels.includes(levelId);
}

function isAllLevelsCompleted() {
    return isLevelCompleted(1) && isLevelCompleted(2) && isLevelCompleted(3);
}

window.showGameEndingModal = function() {
    const modal = document.getElementById('gameEndingModal');
    const statsEl = document.getElementById('gameEndingStats');
    if (!modal) return;
    pauseForModal();
    if (statsEl) {
        statsEl.innerHTML = renderWorkshopToolboxHTML(loadWorkshopProfile());
    }
    modal.classList.remove('hidden');
    if (typeof sfx !== 'undefined' && sfx.playVictoryFanfare) {
        sfx.playVictoryFanfare();
    }
};

window.closeGameEndingModal = function() {
    const modal = document.getElementById('gameEndingModal');
    if (modal) modal.classList.add('hidden');
    const mi = gameState.morningIntro;
    if (mi) {
        mi.busDepartureActive = false;
        mi.busDepartureElapsed = 0;
        mi.busOffsetY = 0;
        mi.busDoorOpen = 1;
        mi.busRideBob = 0;
    }
    if (gameState.player) {
        gameState.player.x = 15.8;
        gameState.player.y = 7.35;
    }
    resumeFromModal();
    updateHUD();
};

function isLevelUnlocked(levelId) {
    if (levelId <= 1) return true;
    const done = Array.isArray(gameState.sessionCompletedLevels) ? gameState.sessionCompletedLevels : [];
    if (levelId === 2) return done.includes(1);
    if (levelId === 3) return done.includes(1) && done.includes(2);
    return false;
}

function syncStateFromWorkshopProfile() {
    gameState.sessionCompletedLevels = [];
    gameState.unlockedWeapons = ['pistol'];
    gameState.activeWeaponId = 'pistol';
    gameState.hubSecrets = {
        gymRoomOpen: false,
        courtyardRoomOpen: false
    };
    if (typeof MORNING_MAP !== 'undefined') {
        if (MORNING_MAP[10] && MORNING_MAP[10][2] !== undefined) {
            MORNING_MAP[10][2] = 6;
        }
        if (MORNING_MAP[3] && MORNING_MAP[3][9] !== undefined) {
            MORNING_MAP[3][9] = 13;
        }
    }
    if (typeof updateWeaponMenuUI === 'function') {
        updateWeaponMenuUI(true);
    }
}

window.returnToHubAfterVictory = function() {
    const fromLevel = gameState.activeLevelId || 1;
    switchLevel(0, { returnFromLevel: fromLevel });
};

window.recordWorkshopPreference = function(levelId, toolLabel) {
    const profile = loadWorkshopProfile();
    profile.preferredByLevel[String(levelId)] = toolLabel;
    saveWorkshopProfile(profile);
    renderHelpToolboxSummary();
};

function recordWorkshopVictory(levelId, internalCount, externalCount) {
    if (!Array.isArray(gameState.sessionCompletedLevels)) {
        gameState.sessionCompletedLevels = [];
    }
    if (!gameState.sessionCompletedLevels.includes(levelId)) {
        gameState.sessionCompletedLevels.push(levelId);
    }
    const profile = loadWorkshopProfile();
    if (!profile.completedLevels.includes(levelId)) {
        profile.completedLevels.push(levelId);
        profile.completedLevels.sort((a, b) => a - b);
    }
    profile.totalInternalUsed += internalCount || 0;
    profile.totalExternalUsed += externalCount || 0;
    saveWorkshopProfile(profile);
    renderHelpToolboxSummary();
    return profile;
}

window.resetWorkshopProfile = function() {
    try {
        localStorage.removeItem(WORKSHOP_PROFILE_KEY);
    } catch (_) {}
    syncStateFromWorkshopProfile();
    renderHelpToolboxSummary();
    selectLevelInGuide(window._selectedGuideLevel || 1);
    showArenaToast('🔄 Coffre à outils réinitialisé pour le prochain élève.');
};

function renderWorkshopToolboxHTML(profile) {
    const p = profile || loadWorkshopProfile();
    const badges = [1, 2, 3].map((id) => {
        const done = p.completedLevels.includes(id);
        const icon = id === 1 ? '🏫 N1' : (id === 2 ? '🏀 N2' : '🌳 N3');
        return `<span class="px-2 py-0.5 rounded text-xs font-bold ${done ? 'bg-emerald-800 text-emerald-100 border border-emerald-400' : 'bg-stone-800 text-stone-400 border border-stone-700'}">${icon} ${done ? '✓' : '○'}</span>`;
    }).join(' ');

    const prefs = [
        { id: '1', place: '🏫 Classe' },
        { id: '2', place: '🏀 Gymnase' },
        { id: '3', place: '🌳 Cour' }
    ].map(({ id, place }) => {
        const chosen = p.preferredByLevel[id];
        return `<div class="text-xs sm:text-sm text-stone-200"><strong>${place} :</strong> <span class="${chosen ? 'text-amber-300 font-bold' : 'text-stone-500 italic'}">${chosen || 'À découvrir'}</span></div>`;
    }).join('');

    return `
        <div class="doom-inset p-3 rounded-lg border border-cyan-500/40 text-left space-y-2">
            <div class="flex items-center justify-between gap-2 flex-wrap">
                <span class="font-pixel text-[10px] text-cyan-300">🧰 MON COFFRE À OUTILS</span>
                <div class="flex gap-1">${badges}</div>
            </div>
            <div class="space-y-0.5">${prefs}</div>
            <div class="text-xs text-cyan-200 pt-1 border-t border-stone-700/70 flex justify-between">
                <span>🧠 Internes : <strong>${p.totalInternalUsed}</strong></span>
                <span>🛠️ Externes : <strong>${p.totalExternalUsed}</strong></span>
            </div>
        </div>
    `;
}

function renderHelpToolboxSummary() {
    const el = document.getElementById('helpToolboxSummary');
    if (!el) return;
    el.innerHTML = renderWorkshopToolboxHTML(loadWorkshopProfile());
}

window.openReplayConfirmModal = function() {
    const modal = document.getElementById('replayConfirmModal');
    const titleEl = document.getElementById('replayConfirmTitle');
    if (!modal) return;
    pauseForModal();
    const lvl = getActiveLevel();
    if (titleEl && lvl) {
        titleEl.textContent = `Recommencer : ${lvl.name} ?`;
    }
    sfx.playSensoryPop();
    modal.classList.remove('hidden');
};

window.closeReplayConfirmModal = function() {
    const modal = document.getElementById('replayConfirmModal');
    if (modal) modal.classList.add('hidden');
    resumeGameplayAndCapture();
};

window.confirmReplayLevel = function() {
    const modal = document.getElementById('replayConfirmModal');
    if (modal) modal.classList.add('hidden');
    sfx.playRoundClear();
    switchLevel(gameState.activeLevelId, { forceRestart: true, skipIntro: true });
};

window.exitClearedLevelToHub = function() {
    if (!gameState.levelCleared || gameState.activeLevelId === 0) return;
    const fromId = gameState.activeLevelId;
    gameState.levelCleared = false;
    sfx.playRoundClear();
    switchLevel(0, { returnFromLevel: fromId });
};

function triggerVictory() {
    if (gameState.levelCleared) return;
    if (typeof stopBossIntro === 'function') stopBossIntro();

    gameState.levelCleared = true;
    gameState.bossProximity = 0;
    gameState.bossDistance = Infinity;
    gameState.bossEnraged = false;
    gameState.knockdownTimer = 0;
    gameState.entities.forEach(e => { e.hp = 0; });
    gameState.bossProjectiles = [];
    gameState.bellWaves = [];
    if (typeof applyContinuousCooling === 'function') {
        applyContinuousCooling(100);
    }
    sfx.playVictoryFanfare();

    const lvl = getActiveLevel();
    recordWorkshopVictory(lvl.id, gameState.cardsUsedCount, gameState.toolsUsedCount);

    const exitMsg = lvl.id === 1
        ? '🏆 Examen vaincu ! Sors par la porte → 🏀 Gymnase !'
        : (lvl.id === 2
            ? "🏆 Prof d'Éduc vaincu ! Sors par la porte → 🌳 Cour de Récré !"
            : "🏆 La Cloche apaisée ! Rentre à l'école par la porte → 🏫 Hub !");
    showArenaToast(exitMsg);
    updateHUD();
}

function resetPlayerAndStationsState() {
    if (typeof stopBossIntro === 'function') stopBossIntro();
    document.getElementById('victoryModal').classList.add('hidden');
    document.getElementById('gameOverModal').classList.add('hidden');
    document.getElementById('roundTransitionModal').classList.add('hidden');
    document.getElementById('overheatLockBanner').classList.add('hidden');
    document.getElementById('cryoExerciseModal').classList.add('hidden');
    const prevModal = document.getElementById('angerPreventionModal');
    if (prevModal) prevModal.classList.add('hidden');
    document.getElementById('angerAwarenessModal').classList.add('hidden');
    const l3Intro = document.getElementById('level3IntroModal');
    if (l3Intro) l3Intro.classList.add('hidden');
    document.getElementById('bugCardModal').classList.add('hidden');
    document.getElementById('internalWheelModal').classList.add('hidden');
    document.getElementById('pointerLockOverlay').classList.add('hidden');
    document.getElementById('interactPrompt').classList.add('hidden');
    document.getElementById('activeToolBadge').classList.add('hidden');
    const kdOverlay = document.getElementById('knockdownOverlay');
    if (kdOverlay) {
        kdOverlay.classList.add('opacity-0');
        kdOverlay.classList.remove('opacity-100');
    }
    const kdBanner = document.getElementById('knockdownBanner');
    if (kdBanner) kdBanner.classList.add('hidden');
    currentQuizContext = null;

    gameState.levelCleared = false;
    gameState.levelReplayIdle = false;
    gameState.exitDoorGraceTimer = 0;
    const replayModal = document.getElementById('replayConfirmModal');
    if (replayModal) replayModal.classList.add('hidden');
    const exitBanner = document.getElementById('levelExitBanner');
    if (exitBanner) exitBanner.classList.add('hidden');

    gameState.overheat = 0;
    gameState.isBoilingLocked = false;
    gameState.angerAwarenessAcked = false;
    gameState.wheelOpen = false;
    gameState.boilingCooldownTimer = 0;
    gameState.knockdownTimer = 0;
    gameState.knockdownDuration = 0;
    gameState.knockdownImmunity = 0;
    gameState.invincibilityTimer = 0;
    gameState.bossProximity = 0;
    gameState.bossDistance = Infinity;
    gameState.waterParticles = [];
    gameState.bossProjectiles = [];
    gameState.bellWaves = [];
    gameState.internalCooldowns = { breath: 0, pressure: 0, thought: 0, countdown: 0 };
    gameState.internalVariantIndex = { thought: 0 };

    const lvl = getActiveLevel();
    lvl.resetStations();

    const start = lvl.playerStart || { x: 12.5, y: 7.5, dirX: -1, dirY: 0, planeX: 0, planeY: 0.66 };
    gameState.player.x = start.x;
    gameState.player.y = start.y;
    gameState.player.dirX = start.dirX;
    gameState.player.dirY = start.dirY;
    gameState.player.planeX = start.planeX;
    gameState.player.planeY = start.planeY;
    gameState.player.walkBob = 0;
    gameState.player.shootAnim = 0;
    gameState.player.knockbackX = 0;
    gameState.player.knockbackY = 0;
    gameState.player.jumpZ = 0;
    gameState.player.jumpVz = 0;
    gameState.player.jumpBuffer = 0;
    clearInputKeys();
}

window.retryCurrentRound = function() {
    const lvl = getActiveLevel();
    const roundsCfg = getActiveRoundsConfig();
    const roundToRetry = gameState.currentRound;
    gameState.totalBugsDefeatedAllRounds = gameState.bugsDefeatedBeforeCurrentRound;
    resetPlayerAndStationsState();
    startRound(roundToRetry);
    if (roundToRetry !== 3) {
        showArenaToast(roundsCfg[roundToRetry].startToast);
    }
    resumeGameplayAndCapture();
};

window.resetGame = function() {
    const lvl = getActiveLevel();
    const roundsCfg = getActiveRoundsConfig();
    gameState.preventionAskedByLevel[gameState.activeLevelId] = false;
    gameState.totalBugsDefeatedAllRounds = 0;
    gameState.bugsDefeatedBeforeCurrentRound = 0;
    gameState.cardsUsedCount = 0;
    gameState.toolsUsedCount = 0;
    gameState.knockdownsSurvived = 0;
    resetPlayerAndStationsState();
    startRound(1);
    showArenaToast(roundsCfg[1].startToast);
    resumeGameplayAndCapture();
};

window.closeHelpModal = function() {
    document.getElementById('helpModal').classList.add('hidden');
    sfx.init();
    const chosenId = window._selectedGuideLevel || gameState.activeLevelId || 1;
    if (chosenId !== gameState.activeLevelId) {
        if (!isLevelUnlocked(chosenId)) {
            sfx.playDenied();
            showArenaToast(
                chosenId === 2
                    ? "🔒 Termine d'abord le Niveau 1 (Classe) !"
                    : "🔒 Termine d'abord les Niveaux 1 et 2 !"
            );
            resumeGameplayAndCapture();
            return;
        }
        switchLevel(chosenId);
        return;
    }
    if (getActiveLevel().requiresIntroModal && !gameState.level3IntroCompleted) {
        openLevel3IntroModal();
        return;
    }
    if (gameState.currentRound === 1 && gameState.bugsDefeated === 0 && gameState.overheat === 0) {
        showArenaToast(getActiveRoundsConfig()[1].startToast);
    }
    resumeGameplayAndCapture();
};

