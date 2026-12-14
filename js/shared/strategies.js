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
            },
            {
                emoji: '🕯️',
                title: 'Souffler la chandelle',
                desc: 'Imagine une chandelle : inspire, puis souffle doucement sans l’éteindre.',
                question: 'Comment dois-je souffler ?',
                options: [
                    'Très fort et très vite',
                    'Lentement et doucement'
                ],
                correctIndex: 1
            },
            {
                emoji: '🎈',
                title: 'Ventre ballon',
                desc: 'Gonfle ton ventre comme un ballon en inspirant, dégonfle-le en expirant.',
                question: 'Que fait la respiration profonde ?',
                options: [
                    'Elle ralentit mon cœur',
                    'Elle me met en colère'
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
            },
            {
                emoji: '✊',
                title: 'Serrer et relâcher',
                desc: 'Serre fort tes poings 5 s, puis ouvre-les et secoue tes mains.',
                question: 'Que ressens-tu quand tu relâches ?',
                options: [
                    'Mon corps se détend et je me sens plus calme',
                    'Je suis encore plus tendu'
                ],
                correctIndex: 0
            },
            {
                emoji: '🤲',
                title: 'Pression des mains',
                desc: 'Appuie tes paumes l’une contre l’autre, très fort, en respirant.',
                question: 'Où dois-je utiliser cette force ?',
                options: [
                    'Sur mes mains, pas sur les autres',
                    'Pour pousser mon camarade'
                ],
                correctIndex: 0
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
            },
            {
                emoji: '🗣️',
                title: 'Pensée aidante',
                desc: 'Dis-toi dans ta tête : « Je peux rester calme, ça va passer. »',
                question: 'Quelle pensée m’aide à me calmer ?',
                options: [
                    '« Je suis capable de rester calme. »',
                    '« Je vais me venger, il va voir ! »'
                ],
                correctIndex: 0
            },
            {
                emoji: '🤝',
                title: 'Demander de l’aide',
                desc: 'Dis à un adulte : « J’ai besoin d’aide, je suis fâché. »',
                question: 'Que faire si je n’arrive pas à me calmer seul ?',
                options: [
                    'Faire semblant que tout va bien',
                    'Demander l’aide d’un adulte'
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
            },
            {
                emoji: '⏱️',
                title: 'Décompte 10 → 0',
                desc: 'Compte lentement à l’envers : 10, 9, 8… jusqu’à 0.',
                question: 'Que se passe-t-il pendant que je compte ?',
                options: [
                    'Ma colère a le temps de redescendre',
                    'Ma colère monte encore plus vite'
                ],
                correctIndex: 0
            },
            {
                emoji: '🔟',
                title: 'Décompte 10 → 0',
                desc: 'Respire doucement entre chaque chiffre.',
                question: 'Quand est-ce utile de compter ?',
                options: [
                    'Après avoir frappé quelqu’un',
                    'Quand je sens la colère monter'
                ],
                correctIndex: 1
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

const PROP_PREVIEW_FRAMING = {
    water_bottles:    { scale: 1.14, offsetX: 0,    offsetY: -16   },
    calm_tent:        { scale: 0.94, offsetX: 0,    offsetY: -3.5  },
    stationary_bike:  { scale: 1.04, offsetX: 0,    offsetY: -9    },
    sensory_bin:      { scale: 1.36, offsetX: 0,    offsetY: -23   },
    weighted_lizard:  { scale: 1.12, offsetX: -2.5, offsetY: -27   },
    basketball_rack:  { scale: 1.14, offsetX: 0,    offsetY: -16.5 },
    courtyard_swings: { scale: 0.96, offsetX: 0,    offsetY: -7.5  }
};

const ANGER_PREVENTION_BY_LEVEL = {
    1: {
        gridClass: 'grid grid-cols-2 sm:grid-cols-4 gap-3',
        question: "Quel moyen préfères-tu utiliser en classe avant d'être vraiment en colère ?",
        options: [
            { id: 'water_bottles', svgType: 'water_bottle', label: "Boire de l'eau", sublabel: "[E] En classe", correct: true },
            { id: 'calm_tent', propId: 'calm_tent', label: "Tente calme", sublabel: "[E] Coin calme", correct: true },
            { id: 'stationary_bike', propId: 'stationary_bike', label: "Vélo stationnaire", sublabel: "[E] Pédaler", correct: true },
            { id: 'sensory_putty', svgType: 'sensory_putty', label: "Terra putty", sublabel: "[E] Pétrir", correct: true },
            { id: 'sensory_tube', svgType: 'sensory_tube', label: "Tube à bulles", sublabel: "[E] Observer", correct: true },
            { id: 'sensory_ball', svgType: 'sensory_ball', label: "Balle texturée", sublabel: "[E] Presser", correct: true },
            { id: 'weighted_lizard', propId: 'weighted_lizard', label: "Lézard lourd", sublabel: "[E] Sur les épaules", correct: true },
            { id: 'internal_wheel', svgType: 'internal_wheel', label: "Moyen interne", sublabel: "Clic droit (Roue)", correct: true },
            {
                id: 'bad_wait_100',
                svgType: 'bad_wait_100',
                label: "Attendre 100°C",
                sublabel: "Ne rien faire",
                correct: false,
                wrongFeedback: "❌ Si tu attends d'être à 100°C, c'est beaucoup plus difficile de te calmer ! Choisis un moyen maintenant."
            },
            {
                id: 'bad_shout',
                svgType: 'bad_shout',
                label: "Crier plus fort",
                sublabel: "Laisser monter",
                correct: false,
                wrongFeedback: "❌ Crier fait monter ta colère encore plus vite ! Choisis un moyen calme que tu préfères."
            }
        ]
    },
    2: {
        gridClass: 'grid grid-cols-2 sm:grid-cols-3 gap-3',
        question: "Quel moyen préfères-tu utiliser au gymnase avant d'être vraiment en colère ?",
        options: [
            { id: 'sensory_putty', svgType: 'sensory_putty', label: "Terra putty", sublabel: "[E] Pétrir", correct: true },
            { id: 'sensory_tube', svgType: 'sensory_tube', label: "Tube à bulles", sublabel: "[E] Observer", correct: true },
            { id: 'sensory_ball', svgType: 'sensory_ball', label: "Balle texturée", sublabel: "[E] Presser", correct: true },
            { id: 'weighted_lizard', propId: 'weighted_lizard', label: "Lézard lourd", sublabel: "[E] Sur les épaules", correct: true },
            { id: 'internal_breath', svgType: 'internal_breath', label: "Respiration 4-6", sublabel: "Clic droit", correct: true },
            { id: 'internal_pressure', svgType: 'internal_pressure', label: "Pression des mains", sublabel: "Clic droit", correct: true },
            {
                id: 'basketball_rack',
                propId: 'basketball_rack',
                label: "Lancer un ballon",
                sublabel: "Sous la colère",
                correct: false,
                wrongFeedback: "❌ Lancer un ballon fait monter ta chaleur (+12%) au lieu de te calmer ! Choisis un vrai moyen apaisant."
            },
            {
                id: 'bad_wait_100',
                svgType: 'bad_wait_100',
                label: "Attendre 100°C",
                sublabel: "Ne rien faire",
                correct: false,
                wrongFeedback: "❌ Plus ta colère est haute, plus c'est difficile de te calmer ! Utilise un moyen dès maintenant."
            }
        ]
    },
    3: {
        gridClass: 'grid grid-cols-2 sm:grid-cols-3 gap-3',
        question: "Quel moyen préfères-tu utiliser dans la cour avant d'être vraiment en colère ?",
        options: [
            { id: 'courtyard_swings', propId: 'courtyard_swings', label: "Balançoire", sublabel: "[E] Si libre", correct: true },
            { id: 'internal_breath', svgType: 'internal_breath', label: "Respiration 4-6", sublabel: "Clic droit", correct: true },
            { id: 'internal_pressure', svgType: 'internal_pressure', label: "Pression des mains", sublabel: "Clic droit", correct: true },
            { id: 'internal_thought', svgType: 'internal_thought', label: "Pensée aidante", sublabel: "Clic droit", correct: true },
            { id: 'internal_countdown', svgType: 'internal_countdown', label: "Décompte 10 → 0", sublabel: "Clic droit", correct: true },
            {
                id: 'bad_wait_100',
                svgType: 'bad_wait_100',
                label: "Attendre 100°C",
                sublabel: "Ne rien faire",
                correct: false,
                wrongFeedback: "❌ Attendre d'exploser rend le retour au calme beaucoup plus difficile ! Choisis un moyen que tu préfères."
            }
        ]
    }
};

function buildWheelSlicePathD(cx, cy, rIn, rOut, startDeg, endDeg) {
    const toRad = (deg) => (deg * Math.PI) / 180;
    const a1 = toRad(startDeg);
    const a2 = toRad(endDeg);
    const x1Out = cx + rOut * Math.cos(a1);
    const y1Out = cy + rOut * Math.sin(a1);
    const x2Out = cx + rOut * Math.cos(a2);
    const y2Out = cy + rOut * Math.sin(a2);
    const x2In = cx + rIn * Math.cos(a2);
    const y2In = cy + rIn * Math.sin(a2);
    const x1In = cx + rIn * Math.cos(a1);
    const y1In = cy + rIn * Math.sin(a1);

    return [
        `M ${x1Out.toFixed(2)} ${y1Out.toFixed(2)}`,
        `A ${rOut} ${rOut} 0 0 1 ${x2Out.toFixed(2)} ${y2Out.toFixed(2)}`,
        `L ${x2In.toFixed(2)} ${y2In.toFixed(2)}`,
        `A ${rIn} ${rIn} 0 0 0 ${x1In.toFixed(2)} ${y1In.toFixed(2)}`,
        'Z'
    ].join(' ');
}

function createPropPreviewCanvas(propId, levelId) {
    const thumb = document.createElement('canvas');
    thumb.width = 160;
    thumb.height = 160;
    thumb.className = 'prop-preview-canvas w-16 h-16 sm:w-20 sm:h-20 block mx-auto pointer-events-none';
    const tCtx = thumb.getContext('2d');
    const lvl = LEVELS[levelId] || LEVELS[1];
    const frame = PROP_PREVIEW_FRAMING[propId] || { scale: 1, offsetX: 0, offsetY: 0 };

    if (tCtx && lvl && typeof lvl.drawProp === 'function') {
        tCtx.save();
        tCtx.translate(80, 80);
        tCtx.scale(1.6 * frame.scale, 1.6 * frame.scale);
        tCtx.translate(frame.offsetX, frame.offsetY);
        lvl.drawProp(tCtx, propId, 0.4, { isPreview: true });
        tCtx.restore();
    }
    return thumb;
}

function createPreventionSvgIcon(svgType) {
    const svgNS = 'http://www.w3.org/2000/svg';
    const makeEl = (tag, attrs = {}) => {
        const el = document.createElementNS(svgNS, tag);
        Object.entries(attrs).forEach(([k, v]) => el.setAttribute(k, String(v)));
        return el;
    };

    if (svgType === 'internal_wheel') {
        const svg = makeEl('svg', {
            viewBox: '0 0 360 360',
            class: 'w-16 h-16 sm:w-20 sm:h-20 block mx-auto pointer-events-none select-none',
            'aria-hidden': 'true'
        });
        const cx = 180;
        const cy = 180;
        const rIn = 62;
        const rOut = 166;
        const rMid = 115;

        svg.appendChild(makeEl('circle', {
            cx,
            cy,
            r: rOut + 4,
            fill: 'rgba(8, 51, 68, 0.45)',
            stroke: 'rgba(34, 211, 238, 0.45)',
            'stroke-width': 3
        }));

        WHEEL_SLICES.forEach((slice) => {
            const def = INTERNAL_STRATEGIES[slice.slot];
            if (!def) return;
            svg.appendChild(makeEl('path', {
                d: buildWheelSlicePathD(cx, cy, rIn, rOut, slice.startDeg, slice.endDeg),
                fill: '#0e3a4d',
                stroke: '#22d3ee',
                'stroke-width': 4
            }));
            const rad = (slice.midDeg * Math.PI) / 180;
            const mx = cx + rMid * Math.cos(rad);
            const my = cy + rMid * Math.sin(rad);
            const emojiEl = makeEl('text', {
                x: mx.toFixed(1),
                y: (my + 14).toFixed(1),
                'text-anchor': 'middle',
                'font-size': 46
            });
            emojiEl.textContent = def.emoji;
            svg.appendChild(emojiEl);
        });

        svg.appendChild(makeEl('circle', {
            cx,
            cy,
            r: 55,
            fill: '#0f172a',
            stroke: '#f59e0b',
            'stroke-width': 5
        }));
        const centerText = makeEl('text', {
            x: cx,
            y: cy + 14,
            'text-anchor': 'middle',
            'font-size': 42
        });
        centerText.textContent = '🧠';
        svg.appendChild(centerText);
        return svg;
    }

    const svg = makeEl('svg', {
        viewBox: '0 0 100 100',
        class: 'w-16 h-16 sm:w-20 sm:h-20 block mx-auto pointer-events-none select-none',
        'aria-hidden': 'true'
    });

    const iconBg = (fill, stroke) => svg.appendChild(makeEl('circle', { cx: 50, cy: 50, r: 44, fill, stroke, 'stroke-width': 3.5 }));

    if (svgType === 'water_bottle') {
        iconBg('#0c4a6e', '#38bdf8');
        svg.appendChild(makeEl('path', { d: 'M 40 84 L 40 50 Q 40 40 45 34 L 45 24 L 55 24 L 55 34 Q 60 40 60 50 L 60 84 Z', fill: '#e0f2fe', stroke: '#0f172a', 'stroke-width': 2 }));
        svg.appendChild(makeEl('path', { d: 'M 41 84 L 41 48 Q 41 44 43 42 L 57 42 Q 59 44 59 48 L 59 84 Z', fill: '#38bdf8' }));
        svg.appendChild(makeEl('rect', { x: 41, y: 60, width: 18, height: 12, fill: '#f472b6' }));
        svg.appendChild(makeEl('rect', { x: 43, y: 15, width: 14, height: 9, rx: 2, fill: '#f472b6', stroke: '#0f172a', 'stroke-width': 2 }));
        svg.appendChild(makeEl('rect', { x: 43, y: 44, width: 2.5, height: 34, fill: 'rgba(255,255,255,0.6)' }));
        return svg;
    }
    if (svgType === 'sensory_putty') {
        iconBg('#052e16', '#4ade80');
        svg.appendChild(makeEl('path', { d: 'M 22 62 C 18 40 40 28 52 36 C 66 28 84 46 78 62 C 70 76 30 76 22 62 Z', fill: '#16a34a', stroke: '#0f172a', 'stroke-width': 2.5 }));
        svg.appendChild(makeEl('ellipse', { cx: 40, cy: 42, rx: 8, ry: 4, fill: 'rgba(255,255,255,0.4)' }));
        svg.appendChild(makeEl('path', { d: 'M 44 58 Q 52 50 60 60 M 58 66 Q 64 60 70 64', fill: 'none', stroke: 'rgba(15,23,42,0.5)', 'stroke-width': 2, 'stroke-linecap': 'round' }));
        return svg;
    }
    if (svgType === 'sensory_tube') {
        iconBg('#0c4a6e', '#7dd3fc');
        svg.appendChild(makeEl('rect', { x: 36, y: 16, width: 28, height: 68, rx: 10, fill: '#bae6fd', stroke: '#0f172a', 'stroke-width': 2.5 }));
        svg.appendChild(makeEl('rect', { x: 39, y: 30, width: 22, height: 51, rx: 8, fill: '#0ea5e9' }));
        [[46, 70, 3.5], [55, 58, 2.5], [47, 46, 3], [54, 36, 2]].forEach(([cx, cy, r]) => svg.appendChild(makeEl('circle', { cx, cy, r, fill: 'rgba(255,255,255,0.85)' })));
        svg.appendChild(makeEl('rect', { x: 35, y: 12, width: 30, height: 9, rx: 3, fill: '#f472b6', stroke: '#0f172a', 'stroke-width': 2 }));
        return svg;
    }
    if (svgType === 'sensory_ball') {
        iconBg('#431407', '#fb923c');
        svg.appendChild(makeEl('circle', { cx: 50, cy: 50, r: 28, fill: '#f97316', stroke: '#0f172a', 'stroke-width': 2.5 }));
        for (let r = 0; r < 3; r++) {
            const n = r === 0 ? 1 : r * 6;
            for (let a = 0; a < n; a++) {
                const ang = (a / n) * Math.PI * 2 + r;
                svg.appendChild(makeEl('circle', { cx: 50 + Math.cos(ang) * r * 10, cy: 50 + Math.sin(ang) * r * 10, r: 3.2, fill: '#fed7aa' }));
            }
        }
        return svg;
    }
    if (svgType === 'bad_shout') {
        iconBg('#450a0a', '#ef4444');
        // Bonhomme qui crie : tête, bouche ouverte, sourcils fâchés, corps, bras levés
        svg.appendChild(makeEl('circle', { cx: 38, cy: 38, r: 13, fill: '#fde68a', stroke: '#0f172a', 'stroke-width': 2.5 }));
        svg.appendChild(makeEl('path', { d: 'M 29 30 L 36 34 M 47 30 L 40 34', stroke: '#0f172a', 'stroke-width': 2.5, 'stroke-linecap': 'round' }));
        svg.appendChild(makeEl('circle', { cx: 34, cy: 37, r: 1.8, fill: '#0f172a' }));
        svg.appendChild(makeEl('circle', { cx: 43, cy: 37, r: 1.8, fill: '#0f172a' }));
        svg.appendChild(makeEl('ellipse', { cx: 40, cy: 45, rx: 5, ry: 4.5, fill: '#7f1d1d', stroke: '#0f172a', 'stroke-width': 2 }));
        svg.appendChild(makeEl('path', { d: 'M 38 51 L 38 72 M 38 58 L 26 48 M 38 58 L 50 50 M 38 72 L 30 86 M 38 72 L 46 86', fill: 'none', stroke: '#0f172a', 'stroke-width': 4, 'stroke-linecap': 'round' }));
        svg.appendChild(makeEl('path', { d: 'M 56 36 L 70 30 M 58 45 L 76 45 M 56 54 L 70 60', fill: 'none', stroke: '#fde047', 'stroke-width': 3.5, 'stroke-linecap': 'round' }));
        return svg;
    }

    const internalSlotMap = {
        internal_breath: 'breath',
        internal_pressure: 'pressure',
        internal_thought: 'thought',
        internal_countdown: 'countdown'
    };
    const slot = internalSlotMap[svgType];

    if (slot && INTERNAL_STRATEGIES[slot]) {
        const def = INTERNAL_STRATEGIES[slot];
        svg.appendChild(makeEl('circle', {
            cx: 50,
            cy: 50,
            r: 44,
            fill: '#0e3a4d',
            stroke: '#22d3ee',
            'stroke-width': 3.5
        }));
        svg.appendChild(makeEl('circle', {
            cx: 50,
            cy: 50,
            r: 36,
            fill: 'rgba(15, 23, 42, 0.42)',
            stroke: 'rgba(165, 243, 252, 0.35)',
            'stroke-width': 1.5
        }));

        if (slot === 'breath') {
            svg.appendChild(makeEl('path', {
                d: 'M 22 68 Q 36 60 50 68 T 78 68',
                fill: 'none',
                stroke: '#67e8f9',
                'stroke-width': 3,
                'stroke-linecap': 'round'
            }));
            svg.appendChild(makeEl('path', {
                d: 'M 28 77 Q 39 71 50 77 T 72 77',
                fill: 'none',
                stroke: '#a5f3fc',
                'stroke-width': 2.5,
                'stroke-linecap': 'round'
            }));
        } else if (slot === 'pressure') {
            svg.appendChild(makeEl('path', {
                d: 'M 24 44 A 28 28 0 0 0 24 62 M 76 44 A 28 28 0 0 1 76 62',
                fill: 'none',
                stroke: '#6ee7b7',
                'stroke-width': 3,
                'stroke-linecap': 'round'
            }));
        } else if (slot === 'thought') {
            svg.appendChild(makeEl('circle', { cx: 26, cy: 73, r: 4.5, fill: '#67e8f9' }));
            svg.appendChild(makeEl('circle', { cx: 36, cy: 67, r: 3, fill: '#a5f3fc' }));
        } else if (slot === 'countdown') {
            svg.appendChild(makeEl('path', {
                d: 'M 26 71 A 30 30 0 0 0 74 71',
                fill: 'none',
                stroke: '#fcd34d',
                'stroke-width': 3,
                'stroke-linecap': 'round',
                'stroke-dasharray': '5 4'
            }));
        }

        const emojiEl = makeEl('text', {
            x: 50,
            y: 55,
            'text-anchor': 'middle',
            'font-size': 34
        });
        emojiEl.textContent = def.emoji;
        svg.appendChild(emojiEl);
        return svg;
    }

    if (svgType === 'bad_wait_100') {
        svg.appendChild(makeEl('circle', {
            cx: 50,
            cy: 50,
            r: 44,
            fill: '#450a0a',
            stroke: '#ef4444',
            'stroke-width': 3.5
        }));
        svg.appendChild(makeEl('circle', { cx: 29, cy: 26, r: 7, fill: 'rgba(248, 250, 252, 0.7)' }));
        svg.appendChild(makeEl('circle', { cx: 70, cy: 24, r: 8, fill: 'rgba(248, 250, 252, 0.7)' }));
        svg.appendChild(makeEl('rect', {
            x: 43,
            y: 16,
            width: 14,
            height: 50,
            rx: 7,
            fill: '#1e293b',
            stroke: '#fca5a5',
            'stroke-width': 2.5
        }));
        svg.appendChild(makeEl('rect', {
            x: 46,
            y: 20,
            width: 8,
            height: 46,
            rx: 4,
            fill: '#ef4444'
        }));
        svg.appendChild(makeEl('circle', {
            cx: 50,
            cy: 72,
            r: 13,
            fill: '#dc2626',
            stroke: '#fca5a5',
            'stroke-width': 2.5
        }));
        svg.appendChild(makeEl('path', {
            d: 'M 22 48 L 31 44 L 27 55 L 35 52 M 78 48 L 69 44 L 73 55 L 65 52',
            fill: 'none',
            stroke: '#fde047',
            'stroke-width': 2.5,
            'stroke-linecap': 'round',
            'stroke-linejoin': 'round'
        }));
        const tempLabel = makeEl('text', {
            x: 50,
            y: 75.5,
            'text-anchor': 'middle',
            fill: '#fef08a',
            'font-family': 'Inter, sans-serif',
            'font-size': 8.5,
            'font-weight': 800
        });
        tempLabel.textContent = '100°';
        svg.appendChild(tempLabel);
        return svg;
    }

    svg.appendChild(makeEl('circle', {
        cx: 50,
        cy: 50,
        r: 44,
        fill: '#450a0a',
        stroke: '#ef4444',
        'stroke-width': 3.5
    }));
    svg.appendChild(makeEl('polygon', {
        points: '22,44 54,28 54,68 22,52',
        fill: '#ef4444',
        stroke: '#fecaca',
        'stroke-width': 2.5,
        'stroke-linejoin': 'round'
    }));
    svg.appendChild(makeEl('rect', {
        x: 24,
        y: 52,
        width: 8,
        height: 18,
        rx: 2,
        fill: '#b91c1c',
        stroke: '#fecaca',
        'stroke-width': 2
    }));
    svg.appendChild(makeEl('path', {
        d: 'M 61 36 L 73 30 M 63 48 L 80 48 M 61 60 L 73 66',
        fill: 'none',
        stroke: '#fde047',
        'stroke-width': 3.5,
        'stroke-linecap': 'round'
    }));
    return svg;
}

function openAngerPreventionModal() {
    const modal = document.getElementById('angerPreventionModal');
    const questionEl = document.getElementById('angerPreventionQuestion');
    const optionsEl = document.getElementById('angerPreventionOptions');
    const feedbackEl = document.getElementById('angerPreventionFeedback');
    if (!modal || !questionEl || !optionsEl || !feedbackEl) return;

    pauseForModal();
    const levelId = gameState.activeLevelId || 1;
    const cfg = ANGER_PREVENTION_BY_LEVEL[levelId] || ANGER_PREVENTION_BY_LEVEL[1];

    questionEl.textContent = cfg.question;
    optionsEl.className = 'prevention-scatter';
    feedbackEl.classList.add('hidden');
    feedbackEl.textContent = '';

    const shuffled = [...cfg.options].sort(() => Math.random() - 0.5);
    optionsEl.innerHTML = '';

    const SPOTS = [[7,16],[19,36],[8,60],[19,82],[93,16],[81,36],[92,60],[81,82],[37,11.2],[63,11.2],[38,88.8],[62,88.8]].sort(() => Math.random() - 0.5);
    const openedAt = performance.now();
    shuffled.forEach((opt, i) => {
        const btn = document.createElement('button');
        btn.type = 'button';
        btn.className = 'prevention-option-card text-white prevention-just-opened';
        const spot = SPOTS[i % SPOTS.length];
        btn.style.left = (spot[0] + (Math.random() - 0.5) * 1.6).toFixed(1) + '%';
        btn.style.top = (spot[1] + (Math.random() - 0.5) * 1.6).toFixed(1) + '%';
        btn.title = opt.label;
        btn.setAttribute('aria-label', opt.label);
        setTimeout(() => btn.classList.remove('prevention-just-opened'), 1200);

        try {
            const visualEl = opt.propId
                ? createPropPreviewCanvas(opt.propId, levelId)
                : createPreventionSvgIcon(opt.svgType);
            // Retirer les cercles de fond autour des icônes
            visualEl.querySelectorAll && visualEl.querySelectorAll(':scope > circle').forEach((c) => {
                const r = c.getAttribute('r');
                if (r === '44' || r === '36') c.remove();
            });
            btn.appendChild(visualEl);
            const labelSpan = document.createElement('span');
            labelSpan.className = 'block mt-1 px-1.5 py-0.5 rounded bg-black/75 text-[11px] sm:text-xs font-bold text-amber-100 leading-tight text-center pointer-events-none';
            labelSpan.textContent = opt.label;
            btn.appendChild(labelSpan);
        } catch (err) {
            console.error('Aperçu prévention impossible:', opt.id, err);
            btn.textContent = opt.label;
        }

        btn.onclick = () => {
            if (performance.now() - openedAt < 1200) return;
            if (opt.correct) {
                gameState.preventionAskedByLevel[levelId] = true;
                if (typeof recordWorkshopPreference === 'function') {
                    recordWorkshopPreference(levelId, opt.label);
                }
                modal.classList.add('hidden');
                sfx.playRoundClear();
                resumeGameplayAndCapture();
                showArenaToast(`🌟 Bon choix : ${opt.label} !`);
            } else {
                sfx.playDenied();
                btn.classList.add('prevention-option-wrong');
                feedbackEl.textContent = opt.wrongFeedback || "❌ Essaie un moyen qui t'aide à te calmer !";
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

        const pathD = buildWheelSlicePathD(cx, cy, rIn, rOut, slice.startDeg, slice.endDeg);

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

    const lvlId = getActiveLevel().id;
    const cardLabel = lvlId === 3 ? 'Carte Inquiétude' : (lvlId === 2 ? 'Carte Défi' : 'Carte Bug');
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

    const indexedOptions = variant.options
        .map((optText, idx) => ({ optText, idx }))
        .sort(() => Math.random() - 0.5);

    indexedOptions.forEach(({ optText, idx }) => {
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
    const bossShort = lvl.id === 3 ? 'Cloche' : (lvl.id === 2 ? "Prof d'Éduc" : 'Examen');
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

function openLevel3IntroModal() {
    const modal = document.getElementById('level3IntroModal');
    const questionEl = document.getElementById('level3IntroQuestion');
    const optionsEl = document.getElementById('level3IntroOptions');
    const feedbackEl = document.getElementById('level3IntroFeedback');
    if (!modal || !questionEl || !optionsEl || !feedbackEl) return;

    pauseForModal();
    const pool = typeof LEVEL3_INTRO_QUESTIONS !== 'undefined' ? LEVEL3_INTRO_QUESTIONS : [];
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
                gameState.level3IntroCompleted = true;
                modal.classList.add('hidden');
                sfx.playRoundClear();
                showArenaToast('🌟 Bonne récré !');
                resumeGameplayAndCapture();
            } else {
                sfx.playDenied();
                feedbackEl.textContent = '❌ Essaie encore !';
                feedbackEl.classList.remove('hidden');
            }
        };
        optionsEl.appendChild(btn);
    });

    modal.classList.remove('hidden');
}
