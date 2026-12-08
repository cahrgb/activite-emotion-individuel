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
    if (['ArrowUp', 'ArrowDown', 'ArrowLeft', 'ArrowRight', 'Space'].includes(e.code)) {
        if (!gameState.paused) e.preventDefault();
    }

    if (e.code === 'Escape') {
        const l2IntroOpen = !document.getElementById('level2IntroModal')?.classList.contains('hidden');
        const awarenessOpen = !document.getElementById('angerAwarenessModal')?.classList.contains('hidden');
        if (l2IntroOpen || awarenessOpen) return;

        if (currentQuizContext) {
            closeInternalCardModal();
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

    if (e.code === 'Space') {
        if (!gameState.paused) {
            gameState.keys.shoot = true;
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
            if ((e.code === 'KeyR' || key === 'r') && gameState.activeLevelId === 1) dropWeightedLizard();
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
    if (e.code === 'Space') gameState.keys.shoot = false;
});

// Clic droit global : met en pause / ouvre la roue des moyens internes et libère le curseur
window.addEventListener('mousedown', (e) => {
    if (e.button === 2) {
        e.preventDefault();
        sfx.init();
        if (hasAnyBlockingModalOpen()) return;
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
    if (gameState.paused || gameState.knockdownTimer > 0 || getActiveLevel().isPlayerLockedInStation()) return;

    if (document.pointerLockElement === canvas) {
        const dx = Math.max(-120, Math.min(120, e.movementX || 0));
        if (dx !== 0) {
            rotatePlayer(-dx * 0.0028);
        }
    } else if (gameState.pointerLockUnavailable && e.target === canvas) {
        if (lastFallbackMouseX !== null) {
            const dx = Math.max(-60, Math.min(60, e.clientX - lastFallbackMouseX));
            if (dx !== 0) {
                rotatePlayer(-dx * 0.0045);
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

let pauseTargetClicks = 0;
const pauseTargetSecretEl = document.getElementById('pauseTargetSecret');
if (pauseTargetSecretEl) {
    pauseTargetSecretEl.addEventListener('click', (e) => {
        e.stopPropagation();
        sfx.init();
        pauseTargetClicks++;
        if (pauseTargetClicks >= 5) {
            pauseTargetClicks = 0;
            switchLevel(2);
        }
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

const btnSwitchLevelWheelEl = document.getElementById('btnSwitchLevelWheel');
if (btnSwitchLevelWheelEl) {
    btnSwitchLevelWheelEl.addEventListener('click', (e) => {
        e.stopPropagation();
        sfx.init();
        const nextLevel = gameState.activeLevelId === 2 ? 1 : 2;
        switchLevel(nextLevel);
    });
}

// Démarrage au chargement de la fenêtre
window.onload = function() {
    LEVELS[1].buildTextures();
    LEVELS[2].buildTextures();
    buildInternalWheel();
    window._selectedGuideLevel = 1;
    selectLevelInGuide(1);
    syncLevelDOM();
    startRound(1);
    updateHUD();
    requestAnimationFrame(gameLoop);
};
