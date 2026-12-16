function gameLoop(now) {
    const dt = Math.min(0.1, (now - lastFrameTime) / 1000);
    lastFrameTime = now;

    updateGame(dt);
    renderDoomScene();

    requestAnimationFrame(gameLoop);
}

/***********************************************************************
 * ÉCOUTEURS D'ÉVÉNEMENTS (CLAVIER, SOURIS CAPTURÉE, ROUE CLIC DROIT)
 ***********************************************************************/
window.addEventListener('contextmenu', (e) => {
    e.preventDefault();
});

document.addEventListener('pointerlockchange', () => {
    const locked = document.pointerLockElement === canvas;
    canvas.classList.toggle('cursor-captured', locked);
    if (locked) {
        const lockOverlay = document.getElementById('pointerLockOverlay');
        if (lockOverlay) lockOverlay.classList.add('hidden');
    } else if (!gameState.paused && !gameState.wheelOpen && !hasAnyBlockingModalOpen()) {
        showPointerLockOverlay();
    }
});

document.addEventListener('pointerlockerror', () => {
    enablePointerLockFallback();
});

window.addEventListener('keydown', (e) => {
    const key = e.key.toLowerCase();

    // Empêcher le défilement de la page avec les flèches ou espace
    if (['ArrowUp', 'ArrowDown', 'ArrowLeft', 'ArrowRight', 'Space'].includes(e.code) || e.key === ' ') {
        if (!gameState.paused) e.preventDefault();
    }

    if (e.code === 'Escape') {
        const morningOpen = !document.getElementById('morningCheckinModal')?.classList.contains('hidden');
        const l3IntroOpen = !document.getElementById('level3IntroModal')?.classList.contains('hidden');
        const preventionOpen = !document.getElementById('angerPreventionModal')?.classList.contains('hidden');
        const awarenessOpen = !document.getElementById('angerAwarenessModal')?.classList.contains('hidden');
        if (morningOpen || l3IntroOpen || preventionOpen || awarenessOpen) return;

        if (currentQuizContext) {
            closeInternalCardModal();
            return;
        }
        const replayOpen = !document.getElementById('replayConfirmModal')?.classList.contains('hidden');
        if (replayOpen && typeof closeReplayConfirmModal === 'function') {
            closeReplayConfirmModal();
            return;
        }
        if (gameState.wheelOpen) {
            closeInternalWheel(false);
            showPointerLockOverlay();
            return;
        }
        if (!gameState.paused) {
            if (gameState.stationState.inTent) exitCalmTent();
            else if (gameState.stationState.onBike) exitStationaryBike();
            else if (gameState.swingState.onSwing && typeof exitCourtyardSwing === 'function') exitCourtyardSwing();
        }
        return;
    }

    if (typeof isBossIntroActive === 'function' && isBossIntroActive()) {
        if ((e.code === 'Space' || e.key === ' ' || e.code === 'Enter') && !e.repeat) {
            e.preventDefault();
            skipBossIntro();
        }
        return;
    }

    // Avancer / Reculer (Z/W ou Flèches Haut/Bas)
    if (e.code === 'KeyW' || e.code === 'KeyZ' || key === 'z' || key === 'w' || e.code === 'ArrowUp') {
        gameState.keys.up = true;
    }
    if (e.code === 'KeyS' || key === 's' || e.code === 'ArrowDown') {
        gameState.keys.down = true;
    }

    // Déplacement latéral (strafe gauche/droite avec A/Q/D ou Flèches Gauche/Droite)
    if (e.code === 'ArrowLeft' || e.code === 'KeyA' || key === 'a' || key === 'q') {
        gameState.keys.strafeLeft = true;
    }
    if (e.code === 'ArrowRight' || e.code === 'KeyD' || key === 'd') {
        gameState.keys.strafeRight = true;
    }

    // Rotation clavier optionnelle (J / L) utile en mode sans capture souris
    if (e.code === 'KeyJ' || key === 'j') {
        gameState.keys.left = true;
    }
    if (e.code === 'KeyL' || key === 'l') {
        gameState.keys.right = true;
    }

    if (e.code === 'Space' || e.key === ' ') {
        if (!gameState.paused && !e.repeat) {
            gameState.player.jumpBuffer = 0.14;
        }
    }
    if (e.code === 'KeyF' || key === 'f') {
        if (!gameState.paused) {
            gameState.keys.shoot = true;
        }
    }
    if ((e.code === 'Tab' || e.code === 'KeyC' || key === 'c') && !e.repeat) {
        if (!gameState.paused && !gameState.wheelOpen && !hasAnyBlockingModalOpen()) {
            e.preventDefault();
            if (typeof switchWeapon === 'function') switchWeapon(1);
        }
    }

    // Interactions avec la classe (E, R) et raccourcis roue (1-4)
    if (!e.repeat) {
        if (gameState.wheelOpen) {
            if (e.key === '1') triggerInternalCard('breath', true);
            if (e.key === '2') triggerInternalCard('pressure', true);
            if (e.key === '3') triggerInternalCard('thought', true);
            if (e.key === '4') triggerInternalCard('countdown', true);
        } else if (!gameState.paused) {
            if (e.code === 'KeyE' || key === 'e') handleInteractAction();
            if ((e.code === 'KeyR' || key === 'r') && getActiveLevel().hasLizard) dropWeightedLizard();
            if (e.key === '1') triggerInternalCard('breath', false);
            if (e.key === '2') triggerInternalCard('pressure', false);
            if (e.key === '3') triggerInternalCard('thought', false);
            if (e.key === '4') triggerInternalCard('countdown', false);
        }
    }
});

window.addEventListener('keyup', (e) => {
    const key = e.key.toLowerCase();

    if (e.code === 'KeyW' || e.code === 'KeyZ' || key === 'z' || key === 'w' || e.code === 'ArrowUp') {
        gameState.keys.up = false;
    }
    if (e.code === 'KeyS' || key === 's' || e.code === 'ArrowDown') {
        gameState.keys.down = false;
    }
    if (e.code === 'ArrowLeft' || e.code === 'KeyA' || key === 'a' || key === 'q') {
        gameState.keys.strafeLeft = false;
    }
    if (e.code === 'ArrowRight' || e.code === 'KeyD' || key === 'd') {
        gameState.keys.strafeRight = false;
    }
    if (e.code === 'KeyJ' || key === 'j') {
        gameState.keys.left = false;
    }
    if (e.code === 'KeyL' || key === 'l') {
        gameState.keys.right = false;
    }
    if (e.code === 'KeyF' || key === 'f') {
        gameState.keys.shoot = false;
    }
});

// Clic droit global : met en pause / ouvre la roue des moyens internes et libère le curseur
window.addEventListener('mousedown', (e) => {
    if (e.button === 2) {
        e.preventDefault();
        sfx.init();
        if (hasAnyBlockingModalOpen() || (typeof isBossIntroActive === 'function' && isBossIntroActive())) return;
        if (gameState.wheelOpen) {
            closeInternalWheel(true);
        } else {
            openInternalWheel();
        }
    }
});

// Souris sur le Canvas : clic gauche capture le curseur ou tire en jeu
canvas.addEventListener('mousedown', (e) => {
    if (e.button !== 0) return;
    if (gameState.paused || gameState.wheelOpen || hasAnyBlockingModalOpen()) return;
    sfx.init();
    canvas.focus();
    if (typeof isBossIntroActive === 'function' && isBossIntroActive()) {
        if (document.pointerLockElement !== canvas && !gameState.pointerLockUnavailable) {
            capturePointer();
        } else {
            skipBossIntro();
        }
        return;
    }
    if (document.pointerLockElement === canvas || gameState.pointerLockUnavailable) {
        shootWaterGun();
        gameState.keys.shoot = true;
    } else {
        capturePointer();
    }
});

let lastFallbackMouseX = null;
canvas.addEventListener('mouseenter', (e) => {
    lastFallbackMouseX = e.clientX;
});
canvas.addEventListener('mouseleave', () => {
    lastFallbackMouseX = null;
});

window.addEventListener('mouseup', (e) => {
    if (e.button === 0) {
        gameState.keys.shoot = false;
    }
});

window.addEventListener('mousemove', (e) => {
    if (gameState.paused || gameState.knockdownTimer > 0 || (typeof isBossIntroActive === 'function' && isBossIntroActive()) || getActiveLevel().isPlayerLockedInStation()) return;

    if (document.pointerLockElement === canvas) {
        const dx = Math.max(-120, Math.min(120, e.movementX || 0));
        if (dx !== 0) {
            rotatePlayer(-dx * 0.0028 * (gameState.mouseSensitivity || 1.0));
        }
    } else if (gameState.pointerLockUnavailable && e.target === canvas) {
        if (lastFallbackMouseX !== null) {
            const dx = Math.max(-60, Math.min(60, e.clientX - lastFallbackMouseX));
            if (dx !== 0) {
                rotatePlayer(-dx * 0.0045 * (gameState.mouseSensitivity || 1.0));
            }
        }
        lastFallbackMouseX = e.clientX;
    }
});

window.addEventListener('blur', () => {
    clearInputKeys();
    if (!gameState.paused && !gameState.wheelOpen && !hasAnyBlockingModalOpen()) {
        showPointerLockOverlay();
    }
});

let lastWheelWeaponTime = 0;
window.addEventListener('wheel', (e) => {
    if (gameState.paused || gameState.wheelOpen || hasAnyBlockingModalOpen()) return;
    if (!gameState.unlockedWeapons || gameState.unlockedWeapons.length <= 1) return;
    const now = performance.now();
    if (now - lastWheelWeaponTime < 120) return;
    lastWheelWeaponTime = now;
    if (e.deltaY !== 0 && typeof switchWeapon === 'function') {
        switchWeapon(e.deltaY > 0 ? 1 : -1);
    }
}, { passive: true });

// Clic sur le fond de la roue pour fermer et reprendre
const internalWheelModalEl = document.getElementById('internalWheelModal');
if (internalWheelModalEl) {
    internalWheelModalEl.addEventListener('click', (e) => {
        if (e.target === e.currentTarget) {
            closeInternalWheel(true);
        }
    });
}

// Overlay de reprise de capture du curseur
const pointerLockOverlayEl = document.getElementById('pointerLockOverlay');
if (pointerLockOverlayEl) {
    pointerLockOverlayEl.addEventListener('click', () => {
        sfx.init();
        resumeGameplayAndCapture();
    });
}

const btnResumeCaptureEl = document.getElementById('btnResumeCapture');
if (btnResumeCaptureEl) {
    btnResumeCaptureEl.addEventListener('click', (e) => {
        e.stopPropagation();
        sfx.init();
        resumeGameplayAndCapture();
    });
}

const btnOpenWheelFromPauseEl = document.getElementById('btnOpenWheelFromPause');
if (btnOpenWheelFromPauseEl) {
    btnOpenWheelFromPauseEl.addEventListener('click', (e) => {
        e.stopPropagation();
        sfx.init();
        openInternalWheel();
    });
}

const SENSITIVITY_PRESETS = [
    { value: 0.65, label: '🎚️ Lent' },
    { value: 1.0, label: '🎚️ Normal' },
    { value: 1.45, label: '🎚️ Rapide' }
];

function syncPauseControlsUI() {
    const soundBtn = document.getElementById('btnPauseSound');
    if (soundBtn) soundBtn.textContent = sfx.enabled ? '🔊 Son' : '🔇 Muet';
    const sensBtn = document.getElementById('btnPauseSensitivity');
    if (sensBtn) {
        const cur = SENSITIVITY_PRESETS.reduce((best, p) =>
            Math.abs(p.value - gameState.mouseSensitivity) < Math.abs(best.value - gameState.mouseSensitivity) ? p : best
        , SENSITIVITY_PRESETS[1]);
        sensBtn.textContent = cur.label;
    }
}

const btnPauseSoundEl = document.getElementById('btnPauseSound');
if (btnPauseSoundEl) {
    btnPauseSoundEl.addEventListener('click', (e) => {
        e.stopPropagation();
        sfx.enabled = !sfx.enabled;
        syncPauseControlsUI();
    });
}

const btnPauseSensitivityEl = document.getElementById('btnPauseSensitivity');
if (btnPauseSensitivityEl) {
    btnPauseSensitivityEl.addEventListener('click', (e) => {
        e.stopPropagation();
        const idx = SENSITIVITY_PRESETS.findIndex(p => Math.abs(p.value - gameState.mouseSensitivity) < 0.1);
        const next = SENSITIVITY_PRESETS[(idx + 1) % SENSITIVITY_PRESETS.length];
        gameState.mouseSensitivity = next.value;
        try { localStorage.setItem('hydrodoom_sens', String(next.value)); } catch (_) {}
        syncPauseControlsUI();
    });
}

const btnPauseHelpEl = document.getElementById('btnPauseHelp');
if (btnPauseHelpEl) {
    btnPauseHelpEl.addEventListener('click', (e) => {
        e.stopPropagation();
        pauseForModal();
        selectLevelInGuide(gameState.activeLevelId);
        document.getElementById('helpModal').classList.remove('hidden');
    });
}
const btnPauseReturnHubEl = document.getElementById('btnPauseReturnHub');
if (btnPauseReturnHubEl) {
    btnPauseReturnHubEl.addEventListener('click', (e) => {
        e.stopPropagation();
        sfx.init();
        switchLevel(0, { returnFromLevel: gameState.activeLevelId || 3 });
    });
}
syncPauseControlsUI();

const devModeModal = document.getElementById('devModeModal');
const devHeatSlider = document.getElementById('devHeatSlider');
const devHeatValue = document.getElementById('devHeatValue');

function syncDevModeUI() {
    if (!devModeModal) return;
    const heat = Math.round(gameState.overheat || 0);
    if (devHeatSlider) devHeatSlider.value = heat;
    if (devHeatValue) devHeatValue.textContent = `${heat}°C`;

    const morningEl = document.getElementById('devMorningDone');
    if (morningEl) morningEl.checked = !!gameState.morningIntro?.completed;
    const clearedEl = document.getElementById('devLevelCleared');
    if (clearedEl) clearedEl.checked = !!gameState.levelCleared;

    [1, 2, 3].forEach((id) => {
        const el = document.getElementById(`devPrev${id}`);
        if (el) el.checked = !!gameState.preventionAskedByLevel?.[id];
    });

    devModeModal.querySelectorAll('[data-dev-weapon]').forEach((cb) => {
        cb.checked = gameState.unlockedWeapons.includes(cb.dataset.devWeapon);
    });
}

function openDevModeModal() {
    if (!devModeModal) return;
    syncDevModeUI();
    devModeModal.classList.remove('hidden');
}

let pauseTargetClicks = 0;
const pauseTargetSecretEl = document.getElementById('pauseTargetSecret');
if (pauseTargetSecretEl) {
    pauseTargetSecretEl.addEventListener('click', (e) => {
        e.stopPropagation();
        sfx.init();
        pauseTargetClicks++;
        if (pauseTargetClicks >= 3) {
            pauseTargetClicks = 0;
            openDevModeModal();
        }
    });
}

if (devModeModal) {
    document.getElementById('btnCloseDevMode')?.addEventListener('click', () => {
        devModeModal.classList.add('hidden');
    });

    devModeModal.querySelectorAll('[data-dev-level]').forEach((btn) => {
        btn.addEventListener('click', () => {
            const targetId = Number(btn.dataset.devLevel);
            devModeModal.classList.add('hidden');
            switchLevel(targetId, { forceUnlock: true });
        });
    });

    document.getElementById('devMorningDone')?.addEventListener('change', (e) => {
        if (gameState.morningIntro) {
            gameState.morningIntro.completed = e.target.checked;
            gameState.morningIntro.checkinDone = e.target.checked;
            gameState.morningIntro.busRideActive = false;
        }
    });

    document.getElementById('devLevelCleared')?.addEventListener('change', (e) => {
        gameState.levelCleared = e.target.checked;
        updateHUD();
    });

    [1, 2, 3].forEach((id) => {
        document.getElementById(`devPrev${id}`)?.addEventListener('change', (e) => {
            gameState.preventionAskedByLevel[id] = e.target.checked;
        });
    });

    const applyDevHeat = (val) => {
        gameState.overheat = Math.max(0, Math.min(100, Number(val) || 0));
        if (devHeatSlider) devHeatSlider.value = Math.round(gameState.overheat);
        if (devHeatValue) devHeatValue.textContent = `${Math.round(gameState.overheat)}°C`;
        updateHUD();
    };

    devHeatSlider?.addEventListener('input', (e) => applyDevHeat(e.target.value));
    devModeModal.querySelectorAll('[data-dev-heat]').forEach((btn) => {
        btn.addEventListener('click', () => applyDevHeat(btn.dataset.devHeat));
    });

    const applyWeapons = (weaponsList) => {
        gameState.unlockedWeapons = weaponsList.length > 0 ? weaponsList : ['pistol'];
        if (!gameState.unlockedWeapons.includes(gameState.activeWeaponId)) {
            gameState.activeWeaponId = gameState.unlockedWeapons[0];
        }
        syncDevModeUI();
        if (typeof syncPauseControlsUI === 'function') syncPauseControlsUI();
        updateHUD();
    };

    devModeModal.querySelectorAll('[data-dev-weapon]').forEach((cb) => {
        cb.addEventListener('change', () => {
            const selected = Array.from(devModeModal.querySelectorAll('[data-dev-weapon]'))
                .filter((el) => el.checked)
                .map((el) => el.dataset.devWeapon);
            applyWeapons(selected);
        });
    });

    document.getElementById('devUnlockAllWeapons')?.addEventListener('click', () => {
        applyWeapons(['pistol', 'smg', 'cannon']);
    });

    devModeModal.querySelectorAll('[data-dev-round]').forEach((btn) => {
        btn.addEventListener('click', () => {
            if (gameState.activeLevelId > 0 && typeof startRound === 'function') {
                startRound(Number(btn.dataset.devRound));
                updateHUD();
            }
        });
    });
}

// Boutons secondaires accessibles uniquement dans la roue (en pause)
document.getElementById('btnDrawBugCard').addEventListener('click', (e) => {
    e.stopPropagation();
    sfx.init();
    openBugCardEncounter();
});

document.getElementById('btnHelpModal').addEventListener('click', (e) => {
    e.stopPropagation();
    pauseForModal();
    selectLevelInGuide(gameState.activeLevelId);
    document.getElementById('helpModal').classList.remove('hidden');
});

document.getElementById('btnToggleSound').addEventListener('click', (e) => {
    e.stopPropagation();
    sfx.enabled = !sfx.enabled;
    e.currentTarget.textContent = sfx.enabled ? '🔊 Son' : '🔇 Muet';
});

[
    { id: 'btnSwitchLevel1', levelId: 1 },
    { id: 'btnSwitchLevel2', levelId: 2 },
    { id: 'btnSwitchLevel3', levelId: 3 }
].forEach(({ id, levelId }) => {
    const btn = document.getElementById(id);
    if (btn) {
        btn.addEventListener('click', (e) => {
            e.stopPropagation();
            sfx.init();
            switchLevel(levelId);
        });
    }
});

// Démarrage au chargement de la fenêtre
window.onload = function() {
    LEVELS[0].buildTextures();
    LEVELS[1].buildTextures();
    LEVELS[2].buildTextures();
    LEVELS[3].buildTextures();
    buildInternalWheel();
    if (typeof syncStateFromWorkshopProfile === 'function') syncStateFromWorkshopProfile();
    window._selectedGuideLevel = 1;
    selectLevelInGuide(1);
    if (typeof renderHelpToolboxSummary === 'function') renderHelpToolboxSummary();
    gameState.activeLevelId = 0;
    gameState.morningIntro.busRideActive = false;
    gameState.morningIntro.busRideElapsed = 0;
    gameState.morningIntro.busStopped = false;
    gameState.morningIntro.checkinDone = false;
    gameState.morningIntro.busOffsetY = 5.0;
    gameState.morningIntro.busDoorOpen = 0;
    gameState.morningIntro.standUpProgress = 0;
    gameState.morningIntro.busRideBob = 0;
    gameState.morningIntro.exitedBus = false;
    gameState.morningIntro.busDepartureActive = false;
    gameState.morningIntro.busDepartureElapsed = 0;
    gameState.morningIntro.gameEndingShown = false;
    gameState.morningIntro.doorOpen = 0;
    gameState.morningIntro.classDoorOpen = 0;
    gameState.morningIntro.schoolDoorSoundPlayed = false;
    gameState.morningIntro.classDoorSoundPlayed = false;
    gameState.morningIntro.lockerDone = false;
    syncLevelDOM();
    resetPlayerAndStationsState();
    startRound(1);
    const lockOverlay = document.getElementById('pointerLockOverlay');
    if (lockOverlay) lockOverlay.classList.add('hidden');
    openMorningCheckinModal();
    updateHUD();
    requestAnimationFrame(gameLoop);
};
