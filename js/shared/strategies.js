// --- Catalogue des 4 « Moyens internes » (toujours disponibles sur soi avec recharge) ---
const INTERNAL_STRATEGIES = {
    breath: {
        slot: 'breath',
        hudCdId: 'hudCdBreath',
        emoji: '🌬️',
        shortTitle: 'Respire 4-6',
        cooldownMax: 16,
        coolAmount: 28,
        variants: [
            {
                emoji: '🌬️',
                title: 'Respiration 4-6',
                desc: 'Inspire 4 s par le nez, expire 6 s doucement.',
                question: 'Pourquoi souffler longtemps ?',
                options: [
                    'Pour calmer mon cœur et mon corps',
                    'Pour crier plus fort'
                ],
                correctIndex: 0
            }
        ]
    },
    pressure: {
        slot: 'pressure',
        hudCdId: 'hudCdPressure',
        emoji: '🙏',
        shortTitle: 'Presse mains',
        cooldownMax: 18,
        coolAmount: 26,
        variants: [
            {
                emoji: '🙏',
                title: 'Pression des mains',
                desc: 'Presse fort tes paumes 5 s puis relâche tes épaules.',
                question: 'À quoi sert ce geste ?',
                options: [
                    'À préparer mes poings à frapper',
                    'À relâcher la tension sans blesser'
                ],
                correctIndex: 1
            }
        ]
    },
    thought: {
        slot: 'thought',
        hudCdId: 'hudCdThought',
        emoji: '🧠',
        shortTitle: 'Pensée aidante',
        cooldownMax: 20,
        coolAmount: 28,
        variants: [
            {
                emoji: '🕵️',
                title: 'Mode Détective',
                desc: 'Demande-toi : « Est-ce que c’était un accident sans faire exprès ? »',
                question: 'Que fait le Détective ?',
                options: [
                    'Il vérifie si c’était un accident',
                    'Il se venge tout de suite'
                ],
                correctIndex: 0
            },
            {
                emoji: '💬',
                title: 'Message « JE »',
                desc: 'Dis « Je suis frustré quand… » au lieu d’insulter l’autre.',
                question: 'Quel est le bon Message « JE » ?',
                options: [
                    '« Tu gâches toujours tout ! »',
                    '« Je me sens frustré, j’ai besoin qu’on s’écoute. »'
                ],
                correctIndex: 1
            }
        ]
    },
    countdown: {
        slot: 'countdown',
        hudCdId: 'hudCdCountdown',
        emoji: '🔟',
        shortTitle: 'Compte 10→0',
        cooldownMax: 16,
        coolAmount: 26,
        variants: [
            {
                emoji: '🔟',
                title: 'Décompte 10 → 0',
                desc: 'Compte de 10 à 0 dans ta tête avant de réagir.',
                question: 'À quoi sert le décompte ?',
                options: [
                    'À freiner ma réaction impulsive',
                    'À trouver une insulte'
                ],
                correctIndex: 0
            }
        ]
    }
};
const ANGER_AWARENESS_QUESTIONS = [
    {
        question: 'Comment sais-tu que tu es fâché(e) en ce moment ?',
        options: [
            { text: 'Mon corps m\'envoie des signaux (cœur rapide, joues chaudes, poings serrés)', correct: true },
            { text: 'Parce qu\'il pleut dehors', correct: false },
            { text: 'Parce que j\'ai très envie de dormir', correct: false }
        ]
    },
    {
        question: 'Que dois-tu faire quand tu remarques que tu es fâché(e) ?',
        options: [
            { text: 'Reconnaître ma colère et utiliser un moyen pour me calmer', correct: true },
            { text: 'Ignorer les signaux et crier encore plus fort', correct: false },
            { text: 'Casser des objets autour de moi', correct: false }
        ]
    },
    {
        question: 'Est-ce que c\'est normal de ressentir de la colère ?',
        options: [
            { text: 'Oui, l\'important est de la reconnaître pour pouvoir se calmer', correct: true },
            { text: 'Non, je n\'ai jamais le droit d\'être fâché(e)', correct: false },
            { text: 'Oui, et je dois blesser les autres quand ça arrive', correct: false }
        ]
    }
];

function openAngerAwarenessModal() {
    const modal = document.getElementById('angerAwarenessModal');
    const questionEl = document.getElementById('angerAwarenessQuestion');
    const optionsEl = document.getElementById('angerAwarenessOptions');
    const feedbackEl = document.getElementById('angerAwarenessFeedback');
    if (!modal || !questionEl || !optionsEl || !feedbackEl) return;

    pauseForModal();
    const item = ANGER_AWARENESS_QUESTIONS[Math.floor(Math.random() * ANGER_AWARENESS_QUESTIONS.length)];
    questionEl.textContent = item.question;
    feedbackEl.classList.add('hidden');
    feedbackEl.textContent = '';

    // Mélanger les options pour éviter de toujours cliquer au même endroit
    const shuffled = [...item.options].sort(() => Math.random() - 0.5);
    optionsEl.innerHTML = '';
    shuffled.forEach((opt) => {
        const btn = document.createElement('button');
        btn.type = 'button';
        btn.className = 'doom-btn w-full py-2.5 px-3 rounded-lg text-sm sm:text-base font-bold text-white hover:border-amber-400 transition text-left';
        btn.textContent = opt.text;
        btn.onclick = () => {
            if (opt.correct) {
                gameState.angerAwarenessAcked = true;
                modal.classList.add('hidden');
                resumeGameplayAndCapture();
                showArenaToast('👍 Bravo ! Tu as reconnu ta colère. Utilise un moyen pour te calmer !');
            } else {
                feedbackEl.textContent = '❌ Pas tout à fait ! Lis bien les messages sur ton écran et essaie encore.';
                feedbackEl.classList.remove('hidden');
            }
        };
        optionsEl.appendChild(btn);
    });

    modal.classList.remove('hidden');
}
const WHEEL_SLICES = [
    { slot: 'breath', startDeg: 227, endDeg: 313, midDeg: 270 },
    { slot: 'pressure', startDeg: 317, endDeg: 403, midDeg: 360 },
    { slot: 'thought', startDeg: 47, endDeg: 133, midDeg: 90 },
    { slot: 'countdown', startDeg: 137, endDeg: 223, midDeg: 180 }
];

function buildInternalWheel() {
    const svg = document.getElementById('internalWheelSvg');
    const hoverDesc = document.getElementById('wheelHoverDesc');
    if (!svg) return;

    const svgNS = 'http://www.w3.org/2000/svg';
    const cx = 180;
    const cy = 180;
    const rIn = 62;
    const rOut = 166;
    const rMid = 115;
    const toRad = (deg) => (deg * Math.PI) / 180;

    svg.innerHTML = '';

    // Anneau de fond subtil
    const bgRing = document.createElementNS(svgNS, 'circle');
    bgRing.setAttribute('cx', cx);
    bgRing.setAttribute('cy', cy);
    bgRing.setAttribute('r', rOut + 4);
    bgRing.setAttribute('fill', 'rgba(8, 51, 68, 0.45)');
    bgRing.setAttribute('stroke', 'rgba(34, 211, 238, 0.35)');
    bgRing.setAttribute('stroke-width', '2');
    svg.appendChild(bgRing);

    WHEEL_SLICES.forEach((slice) => {
        const def = INTERNAL_STRATEGIES[slice.slot];
        if (!def) return;

        const a1 = toRad(slice.startDeg);
        const a2 = toRad(slice.endDeg);
        const x1Out = cx + rOut * Math.cos(a1);
        const y1Out = cy + rOut * Math.sin(a1);
        const x2Out = cx + rOut * Math.cos(a2);
        const y2Out = cy + rOut * Math.sin(a2);
        const x2In = cx + rIn * Math.cos(a2);
        const y2In = cy + rIn * Math.sin(a2);
        const x1In = cx + rIn * Math.cos(a1);
        const y1In = cy + rIn * Math.sin(a1);

        const pathD = [
            `M ${x1Out.toFixed(2)} ${y1Out.toFixed(2)}`,
            `A ${rOut} ${rOut} 0 0 1 ${x2Out.toFixed(2)} ${y2Out.toFixed(2)}`,
            `L ${x2In.toFixed(2)} ${y2In.toFixed(2)}`,
            `A ${rIn} ${rIn} 0 0 0 ${x1In.toFixed(2)} ${y1In.toFixed(2)}`,
            'Z'
        ].join(' ');

        const group = document.createElementNS(svgNS, 'g');
        group.setAttribute('class', 'wheel-slice');
        group.dataset.slot = slice.slot;

        const path = document.createElementNS(svgNS, 'path');
        path.setAttribute('class', 'wheel-wedge-path');
        path.setAttribute('d', pathD);
        path.setAttribute('fill', '#0e3a4d');
        path.setAttribute('stroke', '#22d3ee');
        path.setAttribute('stroke-width', '2.5');
        group.appendChild(path);

        const mx = cx + rMid * Math.cos(toRad(slice.midDeg));
        const my = cy + rMid * Math.sin(toRad(slice.midDeg));

        const emojiText = document.createElementNS(svgNS, 'text');
        emojiText.setAttribute('x', mx.toFixed(1));
        emojiText.setAttribute('y', (my - 12).toFixed(1));
        emojiText.setAttribute('text-anchor', 'middle');
        emojiText.setAttribute('font-size', '26');
        emojiText.setAttribute('pointer-events', 'none');
        emojiText.textContent = def.emoji;
        group.appendChild(emojiText);

        const titleText = document.createElementNS(svgNS, 'text');
        titleText.setAttribute('x', mx.toFixed(1));
        titleText.setAttribute('y', (my + 8).toFixed(1));
        titleText.setAttribute('text-anchor', 'middle');
        titleText.setAttribute('fill', '#e0f2fe');
        titleText.setAttribute('font-family', 'Inter, sans-serif');
        titleText.setAttribute('font-size', '12');
        titleText.setAttribute('font-weight', '800');
        titleText.setAttribute('pointer-events', 'none');
        titleText.textContent = def.shortTitle;
        group.appendChild(titleText);

        const statusText = document.createElementNS(svgNS, 'text');
        statusText.setAttribute('id', `wheelStatus_${slice.slot}`);
        statusText.setAttribute('x', mx.toFixed(1));
        statusText.setAttribute('y', (my + 24).toFixed(1));
        statusText.setAttribute('text-anchor', 'middle');
        statusText.setAttribute('fill', '#6ee7b7');
        statusText.setAttribute('font-family', 'Inter, sans-serif');
        statusText.setAttribute('font-size', '11');
        statusText.setAttribute('font-weight', '700');
        statusText.setAttribute('pointer-events', 'none');
        statusText.textContent = `✓ -${def.coolAmount}%`;
        group.appendChild(statusText);

        group.addEventListener('mouseenter', () => {
            if (!hoverDesc) return;
            const cd = gameState.internalCooldowns[slice.slot] || 0;
            if (cd > 0) {
                hoverDesc.textContent = `⏳ ${def.shortTitle} en recharge (${Math.ceil(cd)}s)`;
            } else {
                const vIdx = (gameState.internalVariantIndex[slice.slot] || 0) % def.variants.length;
                const variant = def.variants[vIdx];
                hoverDesc.textContent = `${def.emoji} ${def.shortTitle} (-${def.coolAmount}%) : ${variant ? variant.desc : ''}`;
            }
        });

        group.addEventListener('mouseleave', () => {
            if (hoverDesc) {
                hoverDesc.textContent = 'Choisis un moyen interne pour te calmer · Clic droit pour reprendre';
            }
        });

        group.addEventListener('click', (e) => {
            e.stopPropagation();
            triggerInternalCard(slice.slot, true);
        });

        svg.appendChild(group);
    });

    // Moyeu central pour fermer la roue et reprendre
    const centerGroup = document.createElementNS(svgNS, 'g');
    centerGroup.setAttribute('id', 'wheelCenterBtn');
    centerGroup.setAttribute('class', 'wheel-center-btn');

    const centerCircle = document.createElementNS(svgNS, 'circle');
    centerCircle.setAttribute('cx', cx);
    centerCircle.setAttribute('cy', cy);
    centerCircle.setAttribute('r', '55');
    centerCircle.setAttribute('fill', '#0f172a');
    centerCircle.setAttribute('stroke', '#f59e0b');
    centerCircle.setAttribute('stroke-width', '3');
    centerGroup.appendChild(centerCircle);

    const centerIcon = document.createElementNS(svgNS, 'text');
    centerIcon.setAttribute('x', cx);
    centerIcon.setAttribute('y', cy - 5);
    centerIcon.setAttribute('text-anchor', 'middle');
    centerIcon.setAttribute('fill', '#fbbf24');
    centerIcon.setAttribute('font-size', '22');
    centerIcon.setAttribute('pointer-events', 'none');
    centerIcon.textContent = '▶';
    centerGroup.appendChild(centerIcon);

    const centerLabel = document.createElementNS(svgNS, 'text');
    centerLabel.setAttribute('x', cx);
    centerLabel.setAttribute('y', cy + 16);
    centerLabel.setAttribute('text-anchor', 'middle');
    centerLabel.setAttribute('fill', '#fde68a');
    centerLabel.setAttribute('font-family', 'Inter, sans-serif');
    centerLabel.setAttribute('font-size', '11');
    centerLabel.setAttribute('font-weight', '800');
    centerLabel.setAttribute('pointer-events', 'none');
    centerLabel.textContent = 'REPRENDRE';
    centerGroup.appendChild(centerLabel);

    centerGroup.addEventListener('click', (e) => {
        e.stopPropagation();
        closeInternalWheel(true);
    });

    svg.appendChild(centerGroup);
    updateInternalWheelUI();
}

function updateInternalWheelUI() {
    const svg = document.getElementById('internalWheelSvg');
    if (!svg) return;

    WHEEL_SLICES.forEach((slice) => {
        const def = INTERNAL_STRATEGIES[slice.slot];
        if (!def) return;
        const group = svg.querySelector(`.wheel-slice[data-slot="${slice.slot}"]`);
        const statusEl = document.getElementById(`wheelStatus_${slice.slot}`);
        const cd = gameState.internalCooldowns[slice.slot] || 0;

        if (group) {
            group.classList.toggle('on-cooldown', cd > 0);
        }
        if (statusEl) {
            if (cd > 0) {
                statusEl.textContent = `⏳ ${Math.ceil(cd)}s`;
                statusEl.setAttribute('fill', '#fcd34d');
            } else {
                statusEl.textContent = `✓ -${def.coolAmount}%`;
                statusEl.setAttribute('fill', '#6ee7b7');
            }
        }
    });
}

function openInternalWheel() {
    if (hasAnyBlockingModalOpen()) return;
    gameState.paused = true;
    gameState.wheelOpen = true;
    clearInputKeys();

    const lockOverlay = document.getElementById('pointerLockOverlay');
    if (lockOverlay) lockOverlay.classList.add('hidden');
    releasePointer();

    updateInternalWheelUI();

    const hoverDesc = document.getElementById('wheelHoverDesc');
    if (hoverDesc) {
        hoverDesc.textContent = 'Choisis un moyen interne pour te calmer · Clic droit pour reprendre';
    }
    const feedback = document.getElementById('wheelFeedback');
    if (feedback) {
        feedback.classList.add('hidden');
        feedback.textContent = '';
    }

    const modal = document.getElementById('internalWheelModal');
    if (modal) modal.classList.remove('hidden');
    updateHUD();
}

function closeInternalWheel(shouldCapture = true) {
    const modal = document.getElementById('internalWheelModal');
    if (modal) modal.classList.add('hidden');
    const feedback = document.getElementById('wheelFeedback');
    if (feedback) feedback.classList.add('hidden');
    gameState.wheelOpen = false;

    if (shouldCapture && !hasAnyBlockingModalOpen()) {
        resumeGameplayAndCapture();
    }
}

function openBugCardEncounter(scenarioObj) {
    pauseForModal();
    const scenarios = getActiveScenarios();
    const chosen = scenarioObj || scenarios[Math.floor(Math.random() * scenarios.length)];

    const badgeEl = document.getElementById('bugCardModalBadge');
    if (badgeEl) {
        badgeEl.textContent = getActiveLevel().cardModalBadge || '🃏 CARTE BUG IRRITANT';
    }
    document.getElementById('bugCardModalEmoji').textContent = chosen.emoji;
    document.getElementById('bugCardModalScenario').textContent = chosen.scenario;
    document.getElementById('bugCardModalThought').textContent = chosen.thought;
    document.getElementById('bugCardModal').classList.remove('hidden');
}

window.applyBugEvaluation = function(crans) {
    document.getElementById('bugCardModal').classList.add('hidden');
    gameState.paused = false;

    const cardLabel = getActiveLevel().id === 2 ? 'Carte Inquiétude' : 'Carte Bug';
    addHeat(crans * 8, `${cardLabel} (+${crans} cran${crans > 1 ? 's' : ''})`);
    if (!gameState.paused && !hasAnyBlockingModalOpen()) {
        resumeGameplayAndCapture();
    }
};

let currentQuizContext = null;

function openInternalCardModal(slotKey, def, variant) {
    currentQuizContext = { slotKey, def, variant };
    pauseForModal();
    updateHUD();

    const modal = document.getElementById('cryoExerciseModal');
    document.getElementById('cryoModalEmoji').textContent = variant.emoji;
    document.getElementById('cryoModalTitle').textContent = variant.title;
    document.getElementById('cryoModalInstruction').textContent = variant.desc;
    document.getElementById('cryoQuizQuestion').textContent = variant.question;

    const feedbackEl = document.getElementById('cryoQuizFeedback');
    feedbackEl.classList.add('hidden');
    feedbackEl.textContent = '';

    const optionsContainer = document.getElementById('cryoQuizOptions');
    optionsContainer.innerHTML = '';

    variant.options.forEach((optText, idx) => {
        const btn = document.createElement('button');
        btn.className = "doom-btn w-full text-center px-4 py-3 rounded-lg border-2 border-cyan-400 text-white hover:bg-cyan-800/60 text-base sm:text-lg font-bold transition-all";
        btn.textContent = optText;
        btn.onclick = () => submitCryoQuizAnswer(idx);
        optionsContainer.appendChild(btn);
    });

    modal.classList.remove('hidden');
}

window.closeInternalCardModal = function() {
    document.getElementById('cryoExerciseModal').classList.add('hidden');
    currentQuizContext = null;
    resumeGameplayAndCapture();
};

window.submitCryoQuizAnswer = function(selectedIndex) {
    if (!currentQuizContext) return;
    const feedbackEl = document.getElementById('cryoQuizFeedback');

    if (selectedIndex === currentQuizContext.variant.correctIndex) {
        completeInternalCardSuccess(currentQuizContext);
    } else {
        sfx.playBoilAlarm();
        feedbackEl.textContent = "❌ Essaie l'autre réponse !";
        feedbackEl.classList.remove('hidden');
    }
};

window.triggerInternalCard = function(slotKey, fromWheel = false) {
    if ((gameState.paused && !fromWheel) || hasAnyBlockingModalOpen()) return;
    const def = INTERNAL_STRATEGIES[slotKey];
    if (!def) return;

    const cd = gameState.internalCooldowns[slotKey] || 0;
    if (cd > 0) {
        sfx.playDenied();
        const msg = `⏳ ${def.shortTitle} prêt dans ${Math.ceil(cd)}s`;
        if (fromWheel) {
            const feedback = document.getElementById('wheelFeedback');
            if (feedback) {
                feedback.textContent = msg;
                feedback.classList.remove('hidden');
            }
        } else {
            showArenaToast(msg);
        }
        return;
    }

    const wheelModal = document.getElementById('internalWheelModal');
    if (wheelModal) wheelModal.classList.add('hidden');
    gameState.wheelOpen = false;

    const vIdx = (gameState.internalVariantIndex[slotKey] || 0) % def.variants.length;
    const variant = def.variants[vIdx];
    openInternalCardModal(slotKey, def, variant);
};

function completeInternalCardSuccess(quizCtx) {
    document.getElementById('cryoExerciseModal').classList.add('hidden');
    currentQuizContext = null;
    gameState.paused = false;
    gameState.cardsUsedCount++;

    const { slotKey, def, variant } = quizCtx;
    gameState.internalCooldowns[slotKey] = def.cooldownMax;
    if (def.variants.length > 1) {
        gameState.internalVariantIndex[slotKey] = ((gameState.internalVariantIndex[slotKey] || 0) + 1) % def.variants.length;
    }

    const stoodUp = gameState.knockdownTimer > 0;
    if (stoodUp) {
        gameState.knockdownTimer = 0;
        gameState.knockdownDuration = 0;
        gameState.knockdownImmunity = 2.5;
    }

    const lvl = getActiveLevel();
    const bossDmg = lvl.bossInternalDamage || 10;
    const bossShort = lvl.id === 2 ? 'Cloche' : 'Examen';
    let coolMsg = gameState.bossSpawned
        ? `${variant.emoji} ${variant.title} (-${def.coolAmount}% · ${bossShort} -${bossDmg} PV)`
        : `${variant.emoji} ${variant.title} (-${def.coolAmount}%)`;
    if (stoodUp) {
        coolMsg += ' · 💪 Debout !';
    }
    coolDownWater(def.coolAmount, coolMsg);

    if (gameState.bossSpawned) {
        damageBoss(bossDmg);
        updateHUD();
    }

    if (!gameState.paused && !hasAnyBlockingModalOpen()) {
        resumeGameplayAndCapture();
    }
}

function openLevel2IntroModal() {
    const modal = document.getElementById('level2IntroModal');
    const questionEl = document.getElementById('level2IntroQuestion');
    const optionsEl = document.getElementById('level2IntroOptions');
    const feedbackEl = document.getElementById('level2IntroFeedback');
    if (!modal || !questionEl || !optionsEl || !feedbackEl) return;

    pauseForModal();
    const pool = typeof LEVEL2_INTRO_QUESTIONS !== 'undefined' ? LEVEL2_INTRO_QUESTIONS : [];
    const item = pool[Math.floor(Math.random() * pool.length)];
    if (!item) return;

    questionEl.textContent = item.question;
    feedbackEl.classList.add('hidden');
    feedbackEl.textContent = '';

    const shuffled = [...item.options].sort(() => Math.random() - 0.5);
    optionsEl.innerHTML = '';
    shuffled.forEach((opt) => {
        const btn = document.createElement('button');
        btn.type = 'button';
        btn.className = 'doom-btn w-full py-2.5 px-3 rounded-lg border border-cyan-400/70 text-sm sm:text-base font-bold text-white hover:border-amber-300 transition text-left';
        btn.textContent = opt.text;
        btn.onclick = () => {
            if (opt.correct) {
                gameState.level2IntroCompleted = true;
                modal.classList.add('hidden');
                sfx.playRoundClear();
                showArenaToast('🌟 Bravo ! Tes moyens internes sont toujours avec toi. Bonne récré !');
                resumeGameplayAndCapture();
            } else {
                sfx.playDenied();
                feedbackEl.textContent = "❌ Pas tout à fait ! Relis l'explication sur les moyens internes et essaie encore.";
                feedbackEl.classList.remove('hidden');
            }
        };
        optionsEl.appendChild(btn);
    });

    modal.classList.remove('hidden');
}
