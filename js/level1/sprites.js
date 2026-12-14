// --- Rendu des yeux expressifs des ennemis (espace local [-50, 50]) ---
function drawEnemyEyes(ctx, leftX, leftY, rightX, rightY, r, style, phase) {
    ctx.save();
    ctx.lineCap = 'round';
    ctx.lineJoin = 'round';

    const eyes = [
        { x: leftX, y: leftY, side: -1 },
        { x: rightX, y: rightY, side: 1 }
    ];

    if (style === 'glitch') {
        const jx = Math.sin(phase * 15) > 0.7 ? 1.5 : 0;
        const jy = Math.cos(phase * 19) > 0.78 ? -1.2 : 0;
        eyes.forEach((eye) => {
            const ew = r * 2.05;
            const eh = eye.side === -1 ? r * 1.55 : r * 1.9;
            const ex = eye.x - ew / 2 + eye.side * jx;
            const ey = eye.y - eh / 2 + eye.side * jy;

            ctx.fillStyle = '#fef08a';
            ctx.strokeStyle = '#0f172a';
            ctx.lineWidth = 2.2;
            ctx.fillRect(ex, ey, ew, eh);
            ctx.strokeRect(ex, ey, ew, eh);

            // Pupille carrée rouge néon
            const pw = r * 0.85;
            ctx.fillStyle = '#ef4444';
            ctx.fillRect(eye.x - pw / 2 + eye.side * jx, eye.y - pw / 2 + eye.side * jy, pw, pw);
            ctx.fillStyle = '#ffffff';
            ctx.fillRect(eye.x - pw * 0.45 + eye.side * jx, eye.y - pw * 0.45 + eye.side * jy, pw * 0.38, pw * 0.38);

            // Sourcil crénelé sombre
            ctx.strokeStyle = '#0f172a';
            ctx.lineWidth = Math.max(2.3, r * 0.36);
            ctx.beginPath();
            ctx.moveTo(eye.x + eye.side * r * 1.15, ey - r * 0.35);
            ctx.lineTo(eye.x, ey - r * 0.1);
            ctx.lineTo(eye.x - eye.side * r * 0.95, ey + r * 0.32);
            ctx.stroke();
        });
        ctx.restore();
        return;
    }

    if (style === 'boss') {
        const enraged = Boolean(gameState.bossEnraged);
        const twitch = Math.sin(phase * 11) * 0.45;
        eyes.forEach((eye) => {
            ctx.save();
            ctx.translate(eye.x, eye.y);
            ctx.rotate(eye.side * -0.22);

            // Halo spectral bleu glacial (ou rouge-bleu si enragé)
            ctx.fillStyle = enraged
                ? 'rgba(239, 68, 68, 0.48)'
                : 'rgba(37, 99, 235, 0.52)';
            ctx.beginPath();
            ctx.ellipse(0, 0, r * 1.42, r * 1.08, 0, 0, Math.PI * 2);
            ctx.fill();

            // Sclère lumineuse bleu glacier
            ctx.fillStyle = enraged ? '#fef2f2' : '#e0f2fe';
            ctx.strokeStyle = '#020617';
            ctx.lineWidth = 2.4;
            ctx.beginPath();
            ctx.ellipse(0, 0, r * 1.12, r * 0.78, 0, 0, Math.PI * 2);
            ctx.fill();
            ctx.stroke();

            // Lueur cyan interne
            ctx.fillStyle = enraged ? 'rgba(248, 113, 113, 0.55)' : 'rgba(56, 189, 248, 0.45)';
            ctx.beginPath();
            ctx.ellipse(0, 0, r * 0.85, r * 0.62, 0, 0, Math.PI * 2);
            ctx.fill();

            // Pupille féroce en fente verticale rouge sang / noir
            ctx.fillStyle = enraged ? '#ef4444' : '#dc2626';
            ctx.beginPath();
            ctx.ellipse(eye.side * twitch * 0.4, 0, r * 0.34, r * 0.70, 0, 0, Math.PI * 2);
            ctx.fill();

            ctx.fillStyle = '#020617';
            ctx.beginPath();
            ctx.ellipse(eye.side * twitch * 0.4, 0, r * 0.14, r * 0.58, 0, 0, Math.PI * 2);
            ctx.fill();

            // Reflet glacial
            ctx.fillStyle = '#ffffff';
            ctx.beginPath();
            ctx.arc(-r * 0.28, -r * 0.25, r * 0.19, 0, Math.PI * 2);
            ctx.fill();

            // Sourcil de papier froissé menaçant incliné vers l'intérieur
            ctx.strokeStyle = '#020617';
            ctx.lineWidth = Math.max(2.6, r * 0.42);
            ctx.beginPath();
            ctx.moveTo(eye.side * r * 1.32, -r * 0.98);
            ctx.lineTo(-eye.side * r * 1.05, -r * 0.36);
            ctx.stroke();

            ctx.strokeStyle = enraged ? '#f87171' : '#60a5fa';
            ctx.lineWidth = Math.max(1.6, r * 0.18);
            ctx.beginPath();
            ctx.moveTo(eye.side * r * 1.24, -r * 1.02);
            ctx.lineTo(-eye.side * r * 0.95, -r * 0.44);
            ctx.stroke();

            ctx.restore();
        });
        ctx.restore();
        return;
    }

    const lookShift = style === 'sly'
        ? Math.sin(phase * 2.2) * r * 0.3
        : (style === 'bored' ? Math.sin(phase * 1.1) * r * 0.22 : 0);

    eyes.forEach((eye) => {
        const ry = style === 'bored' ? r * 1.1 : (style === 'sly' ? r * 0.86 : r);

        // Sclère
        ctx.fillStyle = style === 'mocking' ? '#fef08a' : (style === 'sly' ? '#fef9c3' : '#fffbeb');
        ctx.strokeStyle = '#0f172a';
        ctx.lineWidth = 2.2;
        ctx.beginPath();
        ctx.ellipse(eye.x, eye.y, r, ry, 0, 0, Math.PI * 2);
        ctx.fill();
        ctx.stroke();

        // Iris & Pupille
        if (style === 'angry') {
            ctx.fillStyle = '#dc2626';
            ctx.beginPath();
            ctx.arc(eye.x, eye.y + r * 0.06, r * 0.55, 0, Math.PI * 2);
            ctx.fill();

            ctx.fillStyle = '#0f172a';
            ctx.beginPath();
            ctx.arc(eye.x, eye.y + r * 0.06, r * 0.28, 0, Math.PI * 2);
            ctx.fill();
        } else if (style === 'mocking') {
            ctx.fillStyle = '#dc2626';
            ctx.beginPath();
            ctx.arc(eye.x, eye.y - r * 0.08, r * 0.42, 0, Math.PI * 2);
            ctx.fill();

            ctx.fillStyle = '#0f172a';
            ctx.beginPath();
            ctx.arc(eye.x, eye.y - r * 0.08, r * 0.22, 0, Math.PI * 2);
            ctx.fill();
        } else {
            ctx.fillStyle = '#0f172a';
            ctx.beginPath();
            ctx.arc(eye.x + lookShift, eye.y + (style === 'bored' ? r * 0.18 : 0), r * 0.44, 0, Math.PI * 2);
            ctx.fill();
        }

        // Point blanc de reflet
        ctx.fillStyle = '#ffffff';
        ctx.beginPath();
        ctx.arc(eye.x + lookShift - r * 0.2, eye.y - r * 0.2, r * 0.18, 0, Math.PI * 2);
        ctx.fill();

        // Paupières spécifiques
        if (style === 'bored') {
            ctx.fillStyle = '#d97706';
            ctx.strokeStyle = '#0f172a';
            ctx.lineWidth = 2.0;
            ctx.beginPath();
            ctx.ellipse(eye.x, eye.y, r, ry, 0, Math.PI, Math.PI * 2);
            ctx.lineTo(eye.x + r, eye.y + ry * 0.12);
            ctx.lineTo(eye.x - r, eye.y + ry * 0.12);
            ctx.closePath();
            ctx.fill();
            ctx.stroke();
        } else if (style === 'sly') {
            ctx.fillStyle = 'rgba(30, 41, 59, 0.85)';
            ctx.strokeStyle = '#0f172a';
            ctx.lineWidth = 2.0;
            ctx.beginPath();
            ctx.ellipse(eye.x, eye.y, r, ry, 0, Math.PI * 1.05, Math.PI * 1.95);
            ctx.closePath();
            ctx.fill();
            ctx.stroke();
        } else if (style === 'mocking') {
            // Plissement de rire en bas de l'œil
            ctx.fillStyle = '#e11d48';
            ctx.beginPath();
            ctx.arc(eye.x, eye.y + r * 0.9, r * 0.92, Math.PI * 1.15, Math.PI * 1.85);
            ctx.fill();
            ctx.strokeStyle = '#0f172a';
            ctx.lineWidth = 2.1;
            ctx.beginPath();
            ctx.arc(eye.x, eye.y + r * 0.9, r * 0.9, Math.PI * 1.18, Math.PI * 1.82);
            ctx.stroke();
        }

        // Sourcils expressifs
        ctx.strokeStyle = '#0f172a';
        ctx.lineWidth = Math.max(2.4, r * 0.38);
        ctx.beginPath();
        if (style === 'angry') {
            ctx.moveTo(eye.x + eye.side * r * 1.15, eye.y - r * 1.15);
            ctx.lineTo(eye.x - eye.side * r * 0.95, eye.y - r * 0.45);
        } else if (style === 'sly') {
            ctx.moveTo(eye.x - eye.side * r * 0.95, eye.y - r * 1.05);
            ctx.quadraticCurveTo(eye.x, eye.y - r * 1.5, eye.x + eye.side * r * 1.05, eye.y - r * 0.85);
        } else if (style === 'bored') {
            ctx.moveTo(eye.x - r * 1.0, eye.y - ry * 1.15);
            ctx.lineTo(eye.x + r * 1.0, eye.y - ry * 1.15);
        } else if (style === 'mocking') {
            ctx.moveTo(eye.x - eye.side * r * 0.9, eye.y - r * 0.95);
            ctx.quadraticCurveTo(eye.x, eye.y - r * 1.6, eye.x + eye.side * r * 1.1, eye.y - r * 1.1);
        }
        ctx.stroke();
    });

    ctx.restore();
}

// --- Éclaboussure d'eau lors d'un impact du fusil à eau ---
function drawWaterSplashEffect(ctx, centerX, centerY, size, hitFlash, isHeavy = false) {
    const maxDur = isHeavy ? 0.34 : 0.25;
    const progress = Math.min(1, Math.max(0, (maxDur - hitFlash) / maxDur));
    const alpha = Math.max(0, 1 - progress * 0.85);
    const ringRadius = size * ((isHeavy ? 0.36 : 0.30) + progress * (isHeavy ? 0.56 : 0.36));

    ctx.save();
    if (isHeavy) {
        // Onde de choc externe rouge/or + halo d'impact massif du Méga-Canon
        const burstGrad = ctx.createRadialGradient(centerX, centerY, 2, centerX, centerY, ringRadius * 0.9);
        burstGrad.addColorStop(0, `rgba(255, 255, 255, ${(alpha * 0.72).toFixed(2)})`);
        burstGrad.addColorStop(0.45, `rgba(254, 240, 138, ${(alpha * 0.45).toFixed(2)})`);
        burstGrad.addColorStop(1, 'rgba(239, 68, 68, 0)');
        ctx.fillStyle = burstGrad;
        ctx.beginPath();
        ctx.arc(centerX, centerY, ringRadius * 0.9, 0, Math.PI * 2);
        ctx.fill();

        ctx.strokeStyle = `rgba(254, 240, 138, ${(alpha * 0.95).toFixed(2)})`;
        ctx.lineWidth = Math.max(3, size * 0.065);
        ctx.beginPath();
        ctx.arc(centerX, centerY, ringRadius * 1.12, 0, Math.PI * 2);
        ctx.stroke();

        ctx.strokeStyle = `rgba(239, 68, 68, ${(alpha * 0.78).toFixed(2)})`;
        ctx.lineWidth = Math.max(2, size * 0.04);
        ctx.beginPath();
        ctx.arc(centerX, centerY, ringRadius * 0.72, 0, Math.PI * 2);
        ctx.stroke();
    }

    ctx.strokeStyle = `rgba(186, 230, 253, ${alpha * 0.9})`;
    ctx.lineWidth = Math.max(2, size * (isHeavy ? 0.06 : 0.045));
    ctx.beginPath();
    ctx.arc(centerX, centerY, ringRadius, 0, Math.PI * 2);
    ctx.stroke();

    const dropCount = isHeavy ? 12 : 7;
    for (let i = 0; i < dropCount; i++) {
        const angle = (i / dropCount) * Math.PI * 2 + progress * (isHeavy ? 1.1 : 0.8);
        const dist = size * ((isHeavy ? 0.28 : 0.22) + progress * (isHeavy ? 0.66 : 0.44));
        const dx = centerX + Math.cos(angle) * dist;
        const dy = centerY + Math.sin(angle) * dist;
        const dropR = Math.max(2, size * (isHeavy ? 0.072 : 0.055) * (1 - progress * 0.45));

        if (isHeavy) {
            ctx.strokeStyle = i % 3 === 0
                ? `rgba(254, 240, 138, ${(alpha * 0.85).toFixed(2)})`
                : `rgba(56, 189, 248, ${(alpha * 0.85).toFixed(2)})`;
            ctx.lineWidth = Math.max(1.8, dropR * 0.6);
            ctx.beginPath();
            ctx.moveTo(centerX + Math.cos(angle) * (dist * 0.55), centerY + Math.sin(angle) * (dist * 0.55));
            ctx.lineTo(dx, dy);
            ctx.stroke();
        }

        ctx.fillStyle = isHeavy && i % 3 === 0
            ? `rgba(254, 240, 138, ${alpha})`
            : (i % 2 === 0 ? `rgba(56, 189, 248, ${alpha})` : `rgba(224, 242, 254, ${alpha})`);
        ctx.beginPath();
        ctx.arc(dx, dy, dropR, 0, Math.PI * 2);
        ctx.fill();
    }
    ctx.restore();
}

// --- Table des 11 dessinateurs thématiques (espace normalisé [-50, 50] x [-50, 50]) ---
const ENEMY_SPRITE_DRAWERS = {
    // 0. DESSIN EFFACÉ : Feuille de dessin / devoir déchirée, trace de gomme & gomme furieuse
    erased_drawing(ctx, phase, isHit) {
        ctx.save();
        ctx.rotate(Math.sin(phase * 2.6) * 0.08);

        // Feuille déchirée (coin haut-gauche corné, bords droit et bas en dents de scie)
        ctx.fillStyle = isHit ? '#bae6fd' : '#f8fafc';
        ctx.strokeStyle = '#334155';
        ctx.lineWidth = 2.6;
        ctx.lineJoin = 'round';
        ctx.beginPath();
        ctx.moveTo(-33, -27);
        ctx.lineTo(-20, -40);
        ctx.lineTo(31, -40);
        ctx.lineTo(27, -25);
        ctx.lineTo(34, -15);
        ctx.lineTo(26, -3);
        ctx.lineTo(33, 9);
        ctx.lineTo(25, 21);
        ctx.lineTo(31, 34);
        // Bord inférieur déchiré
        ctx.lineTo(18, 28);
        ctx.lineTo(8, 37);
        ctx.lineTo(-4, 27);
        ctx.lineTo(-15, 38);
        ctx.lineTo(-24, 29);
        ctx.lineTo(-33, 35);
        ctx.closePath();
        ctx.fill();
        ctx.stroke();

        // Coin corné replié
        ctx.fillStyle = '#cbd5e1';
        ctx.beginPath();
        ctx.moveTo(-33, -27);
        ctx.lineTo(-20, -27);
        ctx.lineTo(-20, -40);
        ctx.closePath();
        ctx.fill();
        ctx.stroke();

        // Lignes de feuille discrètes
        ctx.strokeStyle = 'rgba(148, 163, 184, 0.35)';
        ctx.lineWidth = 2.0;
        for (let ly = -22; ly <= 20; ly += 14) {
            ctx.beginPath();
            ctx.moveTo(-27, ly);
            ctx.lineTo(22, ly);
            ctx.stroke();
        }

        // Petit dessin coloré (soleil + colline) partiellement effacé
        ctx.fillStyle = '#facc15';
        ctx.beginPath();
        ctx.arc(16, -26, 6.5, 0, Math.PI * 2);
        ctx.fill();

        ctx.fillStyle = '#4ade80';
        ctx.beginPath();
        ctx.moveTo(-28, 22);
        ctx.quadraticCurveTo(-12, 4, 8, 24);
        ctx.lineTo(-28, 24);
        ctx.closePath();
        ctx.fill();

        // Large trace de gomme diagonale (effet effacé)
        ctx.save();
        ctx.rotate(-0.42);
        ctx.fillStyle = isHit ? 'rgba(125, 211, 252, 0.5)' : 'rgba(244, 114, 182, 0.38)';
        ctx.beginPath();
        ctx.roundRect(-24, -14, 48, 16, 8);
        ctx.fill();
        ctx.fillStyle = 'rgba(248, 250, 252, 0.55)';
        ctx.beginPath();
        ctx.roundRect(-18, -8, 36, 10, 5);
        ctx.fill();
        ctx.restore();

        // Yeux furieux et bouche en déchirure zig-zag
        drawEnemyEyes(ctx, -11, -7, 11, -7, 6.2, 'angry', phase);

        ctx.strokeStyle = '#0f172a';
        ctx.lineWidth = 2.6;
        ctx.beginPath();
        ctx.moveTo(-14, 12);
        ctx.lineTo(-7, 16);
        ctx.lineTo(0, 11);
        ctx.lineTo(7, 16);
        ctx.lineTo(14, 12);
        ctx.stroke();

        // Miettes de gomme roses flottantes
        ctx.fillStyle = '#f472b6';
        const crumbs = [
            [10, 32, 2.6],
            [20, 38, 2.2],
            [34, 24, 2.5],
            [37, 12, 2.0]
        ];
        crumbs.forEach(([cx, cy, cr], i) => {
            ctx.beginPath();
            ctx.arc(cx, cy + Math.sin(phase * 4 + i) * 2.5, cr, 0, Math.PI * 2);
            ctx.fill();
        });

        // Gomme bicolore rose/bleu au coin inférieur droit
        ctx.save();
        ctx.translate(27, 25);
        ctx.rotate(-0.45);
        ctx.strokeStyle = '#0f172a';
        ctx.lineWidth = 2.2;
        ctx.fillStyle = '#fb7185';
        ctx.fillRect(-10, -6, 11, 12);
        ctx.fillStyle = '#3b82f6';
        ctx.fillRect(1, -6, 9, 12);
        ctx.strokeRect(-10, -6, 20, 12);
        ctx.restore();

        ctx.restore();
    },

    // 1. ORDI PLANTÉ : Moniteur rétro BSOD en glitch + fumée + étincelles
    crashed_pc(ctx, phase, isHit, pixelSize) {
        // Volutes de fumée animées en haut à gauche
        for (let i = 0; i < 2; i++) {
            const puffY = -36 - ((phase * 8 + i * 7) % 12);
            const puffX = -18 + Math.sin(phase * 3 + i * 2) * 3;
            ctx.fillStyle = `rgba(148, 163, 184, ${0.75 - i * 0.2})`;
            ctx.beginPath();
            ctx.arc(puffX, puffY, 6.5 - i * 1.4, 0, Math.PI * 2);
            ctx.fill();
        }

        // Éclairs d'étincelle en haut à droite
        ctx.strokeStyle = '#fde047';
        ctx.lineWidth = 2.4;
        ctx.beginPath();
        ctx.moveTo(18, -28);
        ctx.lineTo(25, -40);
        ctx.lineTo(21, -40);
        ctx.lineTo(31, -48);
        ctx.stroke();

        // Câble coupé pendant à droite
        ctx.strokeStyle = '#1e293b';
        ctx.lineWidth = 2.8;
        ctx.beginPath();
        ctx.moveTo(35, 10);
        ctx.quadraticCurveTo(46, 14, 42, 27);
        ctx.stroke();
        ctx.fillStyle = '#f97316';
        ctx.beginPath();
        ctx.arc(42, 28, 3.2, 0, Math.PI * 2);
        ctx.fill();

        // Pied du moniteur
        ctx.fillStyle = '#475569';
        ctx.strokeStyle = '#0f172a';
        ctx.lineWidth = 2.4;
        ctx.fillRect(-10, 23, 20, 10);
        ctx.strokeRect(-10, 23, 20, 10);
        ctx.beginPath();
        ctx.roundRect(-24, 33, 48, 9, 3);
        ctx.fill();
        ctx.stroke();

        // Boîtier CRT principal
        ctx.fillStyle = isHit ? '#38bdf8' : '#64748b';
        ctx.beginPath();
        ctx.roundRect(-36, -28, 72, 53, 6);
        ctx.fill();
        ctx.stroke();

        // Écran bleu BSOD interne
        ctx.fillStyle = isHit ? '#0284c7' : '#1d4ed8';
        ctx.fillRect(-29, -21, 58, 38);
        ctx.strokeStyle = '#0f172a';
        ctx.lineWidth = 2.2;
        ctx.strokeRect(-29, -21, 58, 38);

        // Barres de glitch horizontales
        const glitchShift = Math.sin(phase * 14) > 0.65 ? 3 : 0;
        ctx.fillStyle = 'rgba(34, 211, 238, 0.55)';
        ctx.fillRect(-27 + glitchShift, -17, 26, 3);
        ctx.fillStyle = 'rgba(239, 68, 68, 0.7)';
        ctx.fillRect(2 - glitchShift, 11, 23, 3);

        if (pixelSize > 44) {
            ctx.fillStyle = '#bfdbfe';
            ctx.font = 'bold 8px monospace';
            ctx.textAlign = 'left';
            ctx.fillText('ERR!', -25, -13);
        }

        // LED d'alerte rouge clignotante
        ctx.fillStyle = Math.sin(phase * 8) > 0 ? '#ef4444' : '#7f1d1d';
        ctx.beginPath();
        ctx.arc(24, 21, 2.5, 0, Math.PI * 2);
        ctx.fill();

        // Yeux glitch + bouche statique électrique
        drawEnemyEyes(ctx, -11, -3, 11, -3, 5.4, 'glitch', phase);

        ctx.strokeStyle = '#fde047';
        ctx.lineWidth = 2.4;
        ctx.beginPath();
        ctx.moveTo(-14, 10);
        ctx.lineTo(-7, 7);
        ctx.lineTo(0, 12);
        ctx.lineTo(7, 7);
        ctx.lineTo(14, 10);
        ctx.stroke();
    },

    // 2. ACCUSÉ À TORT : Balance de justice fortement penchée + poids accusateur
    unfair_scale(ctx, phase, isHit) {
        const beamAngle = -0.34 + Math.sin(phase * 2.8) * 0.06;
        const beamPivotY = -24;
        const armLen = 30;
        const lx = -armLen * Math.cos(beamAngle);
        const ly = beamPivotY - armLen * Math.sin(beamAngle);
        const rx = armLen * Math.cos(beamAngle);
        const ry = beamPivotY + armLen * Math.sin(beamAngle);

        // Pilier central & socle
        ctx.fillStyle = isHit ? '#38bdf8' : '#dc2626';
        ctx.strokeStyle = '#0f172a';
        ctx.lineWidth = 2.5;
        ctx.fillRect(-5, -28, 10, 62);
        ctx.strokeRect(-5, -28, 10, 62);

        ctx.fillStyle = '#facc15';
        ctx.beginPath();
        ctx.roundRect(-24, 32, 48, 10, 4);
        ctx.fill();
        ctx.stroke();

        // Fléau incliné
        ctx.save();
        ctx.translate(0, beamPivotY);
        ctx.rotate(beamAngle);
        ctx.fillStyle = '#facc15';
        ctx.strokeStyle = '#0f172a';
        ctx.lineWidth = 2.4;
        ctx.beginPath();
        ctx.roundRect(-33, -4, 66, 8, 4);
        ctx.fill();
        ctx.stroke();
        ctx.restore();

        // Chapeau doré du pivot
        ctx.fillStyle = '#fde047';
        ctx.beginPath();
        ctx.arc(0, beamPivotY, 5.5, 0, Math.PI * 2);
        ctx.fill();
        ctx.stroke();

        // Plateau gauche (très lourd, très bas)
        const leftPanY = ly + 22;
        ctx.strokeStyle = '#e2e8f0';
        ctx.lineWidth = 2.0;
        ctx.beginPath();
        ctx.moveTo(lx, ly);
        ctx.lineTo(lx - 11, leftPanY);
        ctx.moveTo(lx, ly);
        ctx.lineTo(lx + 11, leftPanY);
        ctx.stroke();

        // Bloc lourd sombre sur le plateau gauche
        ctx.fillStyle = '#7f1d1d';
        ctx.strokeStyle = '#0f172a';
        ctx.lineWidth = 2.2;
        ctx.beginPath();
        ctx.roundRect(lx - 9, leftPanY - 12, 18, 13, 3);
        ctx.fill();
        ctx.stroke();
        ctx.fillStyle = '#fde047';
        ctx.font = 'bold 10px monospace';
        ctx.textAlign = 'center';
        ctx.fillText('!', lx, leftPanY - 2);

        ctx.fillStyle = '#facc15';
        ctx.beginPath();
        ctx.arc(lx, leftPanY, 12, 0, Math.PI);
        ctx.closePath();
        ctx.fill();
        ctx.stroke();

        // Plateau droit (haut et vide)
        const rightPanY = ry + 18;
        ctx.strokeStyle = '#e2e8f0';
        ctx.lineWidth = 2.0;
        ctx.beginPath();
        ctx.moveTo(rx, ry);
        ctx.lineTo(rx - 10, rightPanY);
        ctx.moveTo(rx, ry);
        ctx.lineTo(rx + 10, rightPanY);
        ctx.stroke();

        ctx.fillStyle = '#facc15';
        ctx.strokeStyle = '#0f172a';
        ctx.lineWidth = 2.2;
        ctx.beginPath();
        ctx.arc(rx, rightPanY, 11, 0, Math.PI);
        ctx.closePath();
        ctx.fill();
        ctx.stroke();

        // Médaillon central portant le visage furieux
        ctx.fillStyle = isHit ? '#38bdf8' : '#b91c1c';
        ctx.strokeStyle = '#facc15';
        ctx.lineWidth = 2.6;
        ctx.beginPath();
        ctx.roundRect(-20, -14, 40, 32, 10);
        ctx.fill();
        ctx.stroke();

        // Veine de colère comic en haut du médaillon
        ctx.strokeStyle = '#fef08a';
        ctx.lineWidth = 2.0;
        ctx.beginPath();
        ctx.moveTo(-4, -12);
        ctx.lineTo(0, -9);
        ctx.lineTo(4, -12);
        ctx.stroke();

        drawEnemyEyes(ctx, -9, -1, 9, -1, 4.8, 'angry', phase);

        // Moue accusatrice
        ctx.strokeStyle = '#0f172a';
        ctx.lineWidth = 2.4;
        ctx.beginPath();
        ctx.arc(0, 15, 7, Math.PI * 1.15, Math.PI * 1.85);
        ctx.stroke();
    },

    // 3. RÈGLE BRISÉE : Règle d'école jaune cassée en deux avec graduations & éclats
    broken_rule(ctx, phase, isHit) {
        const wobble = Math.sin(phase * 3.2) * 0.06;

        ctx.save();
        ctx.strokeStyle = '#0f172a';
        ctx.lineWidth = 2.5;
        ctx.lineJoin = 'round';
        ctx.lineCap = 'round';

        // Éclats de cassure au centre
        const sparkPulse = Math.abs(Math.sin(phase * 5)) * 2.5;
        ctx.strokeStyle = '#fde047';
        ctx.lineWidth = 2.2;
        [[-4, -22, -9, -31 - sparkPulse], [4, -20, 10, -29 - sparkPulse], [0, 20, -3, 29 + sparkPulse]].forEach(([x1, y1, x2, y2]) => {
            ctx.beginPath();
            ctx.moveTo(x1, y1);
            ctx.lineTo(x2, y2);
            ctx.stroke();
        });

        // Moitié gauche de la règle (inclinée vers le haut-gauche)
        ctx.save();
        ctx.translate(-22, -2);
        ctx.rotate(-0.24 + wobble);
        ctx.fillStyle = isHit ? '#7dd3fc' : '#facc15';
        ctx.strokeStyle = '#0f172a';
        ctx.lineWidth = 2.5;
        ctx.beginPath();
        ctx.moveTo(-22, -13);
        ctx.lineTo(18, -13);
        ctx.lineTo(13, -4);
        ctx.lineTo(20, 3);
        ctx.lineTo(14, 13);
        ctx.lineTo(-22, 13);
        ctx.closePath();
        ctx.fill();
        ctx.stroke();

        // Graduations sur le bord supérieur (moitié gauche)
        ctx.strokeStyle = '#0f172a';
        ctx.lineWidth = 1.8;
        for (let tx = -18; tx <= 12; tx += 5) {
            const tickH = (tx % 10 === 0) ? 6.5 : 4;
            ctx.beginPath();
            ctx.moveTo(tx, -13);
            ctx.lineTo(tx, -13 + tickH);
            ctx.stroke();
        }

        // Œil gauche furieux sur la moitié gauche
        drawEnemyEyes(ctx, -3, 1, 9, 1, 4.4, 'angry', phase);
        ctx.restore();

        // Moitié droite de la règle (inclinée vers le bas-droite)
        ctx.save();
        ctx.translate(22, 4);
        ctx.rotate(0.28 - wobble);
        ctx.fillStyle = isHit ? '#38bdf8' : '#eab308';
        ctx.strokeStyle = '#0f172a';
        ctx.lineWidth = 2.5;
        ctx.beginPath();
        ctx.moveTo(-16, -13);
        ctx.lineTo(22, -13);
        ctx.lineTo(22, 13);
        ctx.lineTo(-18, 13);
        ctx.lineTo(-13, 3);
        ctx.lineTo(-20, -4);
        ctx.closePath();
        ctx.fill();
        ctx.stroke();

        // Graduations sur le bord supérieur (moitié droite)
        ctx.strokeStyle = '#0f172a';
        ctx.lineWidth = 1.8;
        for (let tx = -12; tx <= 18; tx += 5) {
            const tickH = (tx % 10 === 0) ? 6.5 : 4;
            ctx.beginPath();
            ctx.moveTo(tx, -13);
            ctx.lineTo(tx, -13 + tickH);
            ctx.stroke();
        }

        // Bouche grinçante sur la moitié droite
        ctx.fillStyle = '#ffffff';
        ctx.strokeStyle = '#0f172a';
        ctx.lineWidth = 2.0;
        ctx.fillRect(-5, 0, 18, 7);
        ctx.strokeRect(-5, 0, 18, 7);
        for (let dx = 1; dx <= 7; dx += 6) {
            ctx.beginPath();
            ctx.moveTo(dx, 0);
            ctx.lineTo(dx, 7);
            ctx.stroke();
        }
        ctx.restore();

        ctx.restore();
    },

    // 4. PAROLE COUPÉE : Mégaphone hurleur vibrant avec ondes sonores
    cut_off_speech(ctx, phase, isHit) {
        const vibX = Math.sin(phase * 22) * 1.6;
        const vibY = Math.cos(phase * 27) * 1.2;

        ctx.save();
        ctx.translate(vibX, vibY);

        // Ondes sonores animées vers la droite
        for (let i = 0; i < 3; i++) {
            const pulse = ((phase * 3 + i * 0.4) % 1.2);
            const arcR = 13 + i * 9 + pulse * 4;
            ctx.strokeStyle = i % 2 === 0 ? '#fde047' : '#fb7185';
            ctx.lineWidth = 2.8;
            ctx.lineCap = 'round';
            ctx.beginPath();
            ctx.arc(20, 0, arcR, -0.55, 0.55);
            ctx.stroke();
        }

        // Poignée du mégaphone
        ctx.fillStyle = '#334155';
        ctx.strokeStyle = '#0f172a';
        ctx.lineWidth = 2.5;
        ctx.beginPath();
        ctx.roundRect(-23, 10, 12, 25, 4);
        ctx.fill();
        ctx.stroke();

        // Corps conique principal
        ctx.fillStyle = isHit ? '#38bdf8' : '#fb7185';
        ctx.beginPath();
        ctx.moveTo(-36, -11);
        ctx.lineTo(18, -30);
        ctx.lineTo(18, 30);
        ctx.lineTo(-36, 11);
        ctx.closePath();
        ctx.fill();
        ctx.stroke();

        // Pavillon ouvert à droite
        ctx.fillStyle = '#4c0519';
        ctx.strokeStyle = '#e2e8f0';
        ctx.lineWidth = 2.6;
        ctx.beginPath();
        ctx.ellipse(18, 0, 8.5, 30, 0, 0, Math.PI * 2);
        ctx.fill();
        ctx.stroke();

        // Dents sonores blanches à l'intérieur du pavillon
        ctx.fillStyle = '#ffffff';
        ctx.beginPath();
        ctx.moveTo(15, -18);
        ctx.lineTo(22, -13);
        ctx.lineTo(15, -8);
        ctx.moveTo(15, 8);
        ctx.lineTo(22, 13);
        ctx.lineTo(15, 18);
        ctx.fill();

        // Yeux furieux posés sur le cône
        drawEnemyEyes(ctx, -19, -2, -2, -5, 5.2, 'angry', phase);

        ctx.restore();
    },

    // 5. FAUSSE RUMEUR : Bulle de parole toxique à pointes avec langue fourchue
    false_rumor(ctx, phase, isHit) {
        const s = 1 + Math.sin(phase * 3.5) * 0.04;
        ctx.save();
        ctx.scale(s, s);

        // Petites bulles de chuchotement en haut à droite
        ctx.fillStyle = isHit ? '#38bdf8' : '#f472b6';
        ctx.strokeStyle = '#500724';
        ctx.lineWidth = 2.2;
        ctx.beginPath();
        ctx.arc(34, -33, 5.5, 0, Math.PI * 2);
        ctx.fill();
        ctx.stroke();
        ctx.beginPath();
        ctx.arc(42, -41, 3.5, 0, Math.PI * 2);
        ctx.fill();
        ctx.stroke();

        // Bulle hérissée de pointes + queue de dialogue
        ctx.fillStyle = isHit ? '#38bdf8' : '#ec4899';
        ctx.strokeStyle = '#500724';
        ctx.lineWidth = 2.6;
        ctx.lineJoin = 'round';
        ctx.beginPath();
        ctx.moveTo(0, -39);
        ctx.lineTo(13, -31);
        ctx.lineTo(29, -37);
        ctx.lineTo(27, -20);
        ctx.lineTo(41, -11);
        ctx.lineTo(31, 3);
        ctx.lineTo(40, 19);
        ctx.lineTo(23, 22);
        ctx.lineTo(19, 36);
        ctx.lineTo(4, 28);
        ctx.lineTo(-9, 36);
        ctx.lineTo(-14, 26);
        ctx.lineTo(-30, 44); // Pointe de bulle
        ctx.lineTo(-24, 22);
        ctx.lineTo(-40, 15);
        ctx.lineTo(-30, 0);
        ctx.lineTo(-41, -15);
        ctx.lineTo(-24, -22);
        ctx.lineTo(-27, -37);
        ctx.lineTo(-11, -31);
        ctx.closePath();
        ctx.fill();
        ctx.stroke();

        // Yeux sournois lorgnant sur le côté
        drawEnemyEyes(ctx, -12, -7, 12, -7, 6.0, 'sly', phase);

        // Sourire large + langue fourchue
        ctx.strokeStyle = '#500724';
        ctx.lineWidth = 2.5;
        ctx.beginPath();
        ctx.arc(0, 7, 14, 0.15, Math.PI - 0.15);
        ctx.stroke();

        ctx.fillStyle = '#fb7185';
        ctx.strokeStyle = '#500724';
        ctx.lineWidth = 2.0;
        ctx.beginPath();
        ctx.moveTo(-4, 15);
        ctx.lineTo(-4, 24);
        ctx.lineTo(0, 20);
        ctx.lineTo(4, 24);
        ctx.lineTo(4, 15);
        ctx.closePath();
        ctx.fill();
        ctx.stroke();

        ctx.restore();
    },

    // 6. ÉQUIPIER PASSIF : Sac à dos affalé bâillant avec "Zzz"
    lazy_partner(ctx, phase, isHit) {
        ctx.save();
        ctx.rotate(Math.sin(phase * 1.6) * 0.06);

        // Poignée supérieure
        ctx.strokeStyle = '#b45309';
        ctx.lineWidth = 4.2;
        ctx.beginPath();
        ctx.arc(0, -34, 8, Math.PI, Math.PI * 2);
        ctx.stroke();

        // Bretelles molles pendantes sur les côtés
        ctx.strokeStyle = '#92400e';
        ctx.lineWidth = 5.0;
        ctx.lineCap = 'round';
        ctx.beginPath();
        ctx.moveTo(-26, -8);
        ctx.quadraticCurveTo(-40, 8, -34, 26);
        ctx.moveTo(26, -8);
        ctx.quadraticCurveTo(40, 8, 34, 26);
        ctx.stroke();

        // Corps du sac à dos affalé
        ctx.fillStyle = isHit ? '#38bdf8' : '#f59e0b';
        ctx.strokeStyle = '#451a03';
        ctx.lineWidth = 2.6;
        ctx.beginPath();
        ctx.roundRect(-29, -30, 58, 66, [18, 18, 12, 12]);
        ctx.fill();
        ctx.stroke();

        // Rabat supérieur
        ctx.fillStyle = isHit ? '#0284c7' : '#d97706';
        ctx.beginPath();
        ctx.roundRect(-29, -30, 58, 30, [18, 18, 10, 10]);
        ctx.fill();
        ctx.stroke();

        // Poche avant zippée
        ctx.fillStyle = isHit ? '#0369a1' : '#b45309';
        ctx.beginPath();
        ctx.roundRect(-22, 6, 44, 24, 8);
        ctx.fill();
        ctx.stroke();

        ctx.strokeStyle = '#fde047';
        ctx.lineWidth = 2.0;
        ctx.beginPath();
        ctx.moveTo(-18, 12);
        ctx.lineTo(18, 12);
        ctx.stroke();

        // Yeux fatigués à paupières lourdes
        drawEnemyEyes(ctx, -11, -12, 11, -12, 6.0, 'bored', phase);

        // Bouche bâillante ovale
        ctx.fillStyle = '#450a0a';
        ctx.strokeStyle = '#0f172a';
        ctx.lineWidth = 2.0;
        ctx.beginPath();
        ctx.ellipse(0, 21, 5.5, 6.5, 0, 0, Math.PI * 2);
        ctx.fill();
        ctx.stroke();

        ctx.restore();

        // Trois lettres "Z z z" qui flottent vers le haut à droite
        ctx.save();
        ctx.fillStyle = '#a5f3fc';
        ctx.strokeStyle = '#0f172a';
        ctx.lineWidth = 2.4;
        ctx.font = 'bold 11px monospace';
        ctx.textAlign = 'center';
        ['z', 'z', 'Z'].forEach((ch, idx) => {
            const drift = (phase * 6 + idx * 4) % 12;
            const zx = 22 + idx * 8;
            const zy = -24 - idx * 7 - drift * 0.4;
            ctx.strokeText(ch, zx, zy);
            ctx.fillText(ch, zx, zy);
        });
        ctx.restore();
    },

    // 7. OBJET PRIS : Crayon géant chapardeur avec mains gantées voleuses
    stolen_item(ctx, phase, isHit) {
        const bounceY = Math.abs(Math.sin(phase * 5)) * -4;
        ctx.save();
        ctx.translate(0, bounceY);
        ctx.rotate(Math.sin(phase * 3.2) * 0.12 - 0.16);

        // Petites mains gantées voleuses sur les côtés
        const handWave = Math.sin(phase * 6) * 4;
        [[-26, 2 + handWave, -1], [26, 2 - handWave, 1]].forEach(([hx, hy, dir]) => {
            ctx.strokeStyle = '#0f172a';
            ctx.lineWidth = 2.6;
            ctx.beginPath();
            ctx.moveTo(dir * 11, 0);
            ctx.lineTo(hx - dir * 4, hy);
            ctx.stroke();

            ctx.fillStyle = '#f8fafc';
            ctx.beginPath();
            ctx.arc(hx, hy, 6.2, 0, Math.PI * 2);
            ctx.fill();
            ctx.stroke();
        });

        // Gomme rose au sommet
        ctx.strokeStyle = '#0f172a';
        ctx.lineWidth = 2.4;
        ctx.fillStyle = '#f472b6';
        ctx.beginPath();
        ctx.roundRect(-12, -42, 24, 12, [6, 6, 0, 0]);
        ctx.fill();
        ctx.stroke();

        // Virole métallique argentée
        ctx.fillStyle = '#cbd5e1';
        ctx.fillRect(-12, -30, 24, 8);
        ctx.strokeRect(-12, -30, 24, 8);

        // Corps hexagonal du crayon (3 facettes)
        ctx.fillStyle = '#fb923c';
        ctx.fillRect(-12, -22, 8, 44);
        ctx.fillStyle = isHit ? '#38bdf8' : '#ea580c';
        ctx.fillRect(-4, -22, 8, 44);
        ctx.fillStyle = '#c2410c';
        ctx.fillRect(4, -22, 8, 44);
        ctx.strokeRect(-12, -22, 24, 44);

        // Cône de bois taillé & mine graphite
        ctx.fillStyle = '#fde68a';
        ctx.beginPath();
        ctx.moveTo(-12, 22);
        ctx.lineTo(12, 22);
        ctx.lineTo(0, 45);
        ctx.closePath();
        ctx.fill();
        ctx.stroke();

        ctx.fillStyle = '#1e293b';
        ctx.beginPath();
        ctx.moveTo(-4, 37);
        ctx.lineTo(4, 37);
        ctx.lineTo(0, 45);
        ctx.closePath();
        ctx.fill();

        // Yeux sournois + petit sourire
        drawEnemyEyes(ctx, -6.5, -7, 6.5, -7, 4.6, 'sly', phase);

        ctx.strokeStyle = '#0f172a';
        ctx.lineWidth = 2.2;
        ctx.beginPath();
        ctx.arc(0, 3, 5.5, 0.2, Math.PI - 0.2);
        ctx.stroke();

        ctx.restore();
    },

    // 8. RIRE MOQUEUR : Tête cramoisie hilare + main qui pointe du doigt
    mocking_laugh(ctx, phase, isHit, pixelSize) {
        const laughBounce = Math.abs(Math.sin(phase * 6.5)) * 4.5;
        const hx = -9;
        const hy = 2 - laughBounce * 0.6;

        // Tête cramoisie hérissée
        ctx.fillStyle = isHit ? '#38bdf8' : '#e11d48';
        ctx.strokeStyle = '#4c0519';
        ctx.lineWidth = 2.6;
        ctx.beginPath();
        ctx.arc(hx, hy, 26, 0, Math.PI * 2);
        ctx.fill();
        ctx.stroke();

        // Mèches de colère/moquerie au sommet
        ctx.beginPath();
        ctx.moveTo(hx - 10, hy - 24);
        ctx.lineTo(hx - 4, hy - 34);
        ctx.lineTo(hx + 2, hy - 25);
        ctx.lineTo(hx + 9, hy - 33);
        ctx.lineTo(hx + 13, hy - 22);
        ctx.fill();
        ctx.stroke();

        // Yeux plissés de rire
        drawEnemyEyes(ctx, hx - 9, hy - 7, hx + 9, hy - 7, 5.2, 'mocking', phase);

        // Grande bouche ouverte hilare + dents + langue
        const jawOpen = 10 + Math.abs(Math.sin(phase * 8)) * 4;
        ctx.fillStyle = '#450a0a';
        ctx.strokeStyle = '#0f172a';
        ctx.lineWidth = 2.2;
        ctx.beginPath();
        ctx.moveTo(hx - 14, hy + 4);
        ctx.lineTo(hx + 14, hy + 4);
        ctx.quadraticCurveTo(hx, hy + 4 + jawOpen * 1.4, hx - 14, hy + 4);
        ctx.fill();
        ctx.stroke();

        ctx.fillStyle = '#ffffff';
        ctx.fillRect(hx - 10, hy + 4.5, 20, 4);
        ctx.fillStyle = '#fb7185';
        ctx.beginPath();
        ctx.arc(hx, hy + 11, 5.5, 0, Math.PI);
        ctx.fill();

        // Main cartoon qui pointe du doigt (à droite, va-et-vient)
        const pokeX = Math.sin(phase * 8) * 3.5;
        ctx.save();
        ctx.translate(22 + pokeX, 10);
        ctx.fillStyle = '#fdba74';
        ctx.strokeStyle = '#0f172a';
        ctx.lineWidth = 2.4;
        // Paume & doigts repliés
        ctx.beginPath();
        ctx.roundRect(-8, -6, 18, 17, 5);
        ctx.fill();
        ctx.stroke();
        // Index pointé vers l'avant/droite
        ctx.beginPath();
        ctx.roundRect(4, -10, 21, 7.5, 4);
        ctx.fill();
        ctx.stroke();
        ctx.restore();

        // Texte "HA!" si suffisamment grand
        if (pixelSize > 42) {
            ctx.fillStyle = '#fde047';
            ctx.strokeStyle = '#0f172a';
            ctx.lineWidth = 2.4;
            ctx.font = 'bold 10px monospace';
            ctx.textAlign = 'center';
            ctx.strokeText('HA!', 25, -24 - laughBounce * 0.4);
            ctx.fillText('HA!', 25, -24 - laughBounce * 0.4);
        }
    },

    // 9. PUNITION DE GROUPE : Réveil furieux "-5 min" qui sonne
    group_punishment(ctx, phase, isHit, pixelSize) {
        const isRinging = Math.sin(phase * 2.5) > -0.2;
        const ringX = isRinging ? Math.sin(phase * 45) * 1.8 : 0;
        const ringRot = isRinging ? Math.sin(phase * 38) * 0.06 : 0;

        ctx.save();
        ctx.translate(ringX, 0);
        ctx.rotate(ringRot);

        // Arcs de sonnerie autour des cloches
        if (isRinging) {
            ctx.strokeStyle = '#fde047';
            ctx.lineWidth = 2.2;
            ctx.beginPath();
            ctx.arc(-25, -27, 13, Math.PI * 0.9, Math.PI * 1.45);
            ctx.stroke();
            ctx.beginPath();
            ctx.arc(25, -27, 13, -Math.PI * 0.45, Math.PI * 0.1);
            ctx.stroke();
        }

        // Pieds du réveil
        ctx.strokeStyle = '#0f172a';
        ctx.lineWidth = 4.5;
        ctx.lineCap = 'round';
        ctx.beginPath();
        ctx.moveTo(-16, 26);
        ctx.lineTo(-24, 38);
        ctx.moveTo(16, 26);
        ctx.lineTo(24, 38);
        ctx.stroke();

        // Cloches dorées en haut
        ctx.fillStyle = '#facc15';
        ctx.strokeStyle = '#0f172a';
        ctx.lineWidth = 2.4;
        [[-22, -26, -0.5], [22, -26, 0.5]].forEach(([bx, by, rot]) => {
            ctx.save();
            ctx.translate(bx, by);
            ctx.rotate(rot);
            ctx.beginPath();
            ctx.arc(0, 0, 10, Math.PI, Math.PI * 2);
            ctx.closePath();
            ctx.fill();
            ctx.stroke();
            ctx.restore();
        });

        // Marteau oscillant au centre haut
        ctx.strokeStyle = '#cbd5e1';
        ctx.lineWidth = 2.5;
        ctx.beginPath();
        ctx.moveTo(0, -28);
        ctx.lineTo(isRinging ? Math.sin(phase * 40) * 5 : 0, -37);
        ctx.stroke();

        // Boîtier rouge sang du réveil
        ctx.fillStyle = isHit ? '#38bdf8' : '#b91c1c';
        ctx.strokeStyle = '#450a0a';
        ctx.lineWidth = 2.8;
        ctx.beginPath();
        ctx.arc(0, 2, 31, 0, Math.PI * 2);
        ctx.fill();
        ctx.stroke();

        // Cadran crème
        ctx.fillStyle = '#fffbeb';
        ctx.strokeStyle = '#0f172a';
        ctx.lineWidth = 2.2;
        ctx.beginPath();
        ctx.arc(0, 2, 24, 0, Math.PI * 2);
        ctx.fill();
        ctx.stroke();

        // Quartier rouge "-5 min" (entre 12h et 2h)
        ctx.fillStyle = 'rgba(220, 38, 38, 0.85)';
        ctx.beginPath();
        ctx.moveTo(0, 2);
        ctx.arc(0, 2, 23, -Math.PI / 2, -Math.PI / 6);
        ctx.closePath();
        ctx.fill();

        if (pixelSize > 48) {
            ctx.fillStyle = '#ffffff';
            ctx.font = 'bold 7.5px monospace';
            ctx.textAlign = 'center';
            ctx.fillText('-5', 9.5, -13);
        }

        // Yeux furieux sur le cadran
        drawEnemyEyes(ctx, -9, -3, 9, -3, 4.7, 'angry', phase);

        // Bouche à mâchoire serrée (dents grinçantes)
        ctx.fillStyle = '#ffffff';
        ctx.strokeStyle = '#0f172a';
        ctx.lineWidth = 2.0;
        ctx.fillRect(-11, 9, 22, 8);
        ctx.strokeRect(-11, 9, 22, 8);
        for (let tx = -5; tx <= 5; tx += 5) {
            ctx.beginPath();
            ctx.moveTo(tx, 9);
            ctx.lineTo(tx, 17);
            ctx.stroke();
        }

        ctx.restore();
    },

    // 10. BOSS : L'EXAMEN DE FIN D'ANNÉE — Pile géante, chaotique et terrifiante de feuilles d'examen
    boss(ctx, phase, isHit) {
        const enraged = Boolean(gameState.bossEnraged);
        const auraPulse = 1 + Math.sin(phase * (enraged ? 6.5 : 3.2)) * 0.05;
        const paperBase = isHit ? '#bae6fd' : '#f8fafc';
        const paperShade = isHit ? '#7dd3fc' : '#e2e8f0';
        const paperEdge = isHit ? '#38bdf8' : '#cbd5e1';

        const drawExamText = (text, x, y, size, color, align = 'center', weight = 'bold') => {
            ctx.save();
            ctx.translate(x, y);
            ctx.scale(0.25, 0.25);
            ctx.font = `${weight} ${size * 4}px monospace`;
            ctx.textAlign = align;
            ctx.textBaseline = 'middle';
            ctx.fillStyle = color;
            ctx.fillText(text, 0, 0);
            ctx.restore();
        };

        const drawCircledGrade = (text, x, y, size, color = '#dc2626') => {
            drawExamText(text, x, y, size, color, 'center', '900');
            ctx.strokeStyle = color;
            ctx.lineWidth = 1.2;
            ctx.beginPath();
            ctx.ellipse(x, y, size * 1.55, size * 0.95, -0.12, 0, Math.PI * 2);
            ctx.stroke();
        };

        const drawExamSheet = (cx, cy, sw, sh, angle, title, lines, gradeText, hasX) => {
            ctx.save();
            ctx.translate(cx, cy);
            ctx.rotate(angle);
            const hw = sw / 2;
            const hh = sh / 2;

            // Ombre sous la feuille
            ctx.fillStyle = 'rgba(2, 6, 23, 0.42)';
            ctx.fillRect(-hw + 1.4, -hh + 1.6, sw, sh);

            // Feuille avec coin corné
            ctx.fillStyle = paperBase;
            ctx.strokeStyle = '#1e293b';
            ctx.lineWidth = 1.4;
            ctx.beginPath();
            ctx.moveTo(-hw, -hh);
            ctx.lineTo(hw - 4, -hh);
            ctx.lineTo(hw, -hh + 4);
            ctx.lineTo(hw, hh);
            ctx.lineTo(-hw, hh);
            ctx.closePath();
            ctx.fill();
            ctx.stroke();

            // Coin replié
            ctx.fillStyle = paperEdge;
            ctx.beginPath();
            ctx.moveTo(hw - 4, -hh);
            ctx.lineTo(hw - 4, -hh + 4);
            ctx.lineTo(hw, -hh + 4);
            ctx.closePath();
            ctx.fill();

            // Lignes bleues de cahier + marge rouge
            ctx.strokeStyle = 'rgba(96, 165, 250, 0.45)';
            ctx.lineWidth = 0.7;
            for (let ly = -hh + 5; ly < hh - 2; ly += 3.6) {
                ctx.beginPath();
                ctx.moveTo(-hw + 1.5, ly);
                ctx.lineTo(hw - 1.5, ly);
                ctx.stroke();
            }
            ctx.strokeStyle = 'rgba(248, 113, 113, 0.55)';
            ctx.lineWidth = 0.8;
            ctx.beginPath();
            ctx.moveTo(-hw + 3.5, -hh + 1);
            ctx.lineTo(-hw + 3.5, hh - 1);
            ctx.stroke();

            if (title) {
                drawExamText(title, 0, -hh + 3.5, 3.2, '#0f172a', 'center', '900');
            }
            if (lines && lines.length > 0) {
                lines.forEach((ln, idx) => {
                    drawExamText(ln, -hw + 5, -hh + 7.8 + idx * 3.8, 2.7, '#334155', 'left', 'bold');
                });
            }
            if (gradeText) {
                drawCircledGrade(gradeText, hw - 5.5, hh - 4.2, 3.4, '#dc2626');
            }
            if (hasX) {
                ctx.strokeStyle = '#dc2626';
                ctx.lineWidth = 1.4;
                ctx.beginPath();
                ctx.moveTo(-hw + 4.5, hh - 6.5);
                ctx.lineTo(-hw + 8.5, hh - 2.5);
                ctx.moveTo(-hw + 8.5, hh - 6.5);
                ctx.lineTo(-hw + 4.5, hh - 2.5);
                ctx.stroke();
            }

            ctx.restore();
        };

        // 1. Aura sombre bleu d'angoisse (et halo rouge sombre si enragé)
        ctx.fillStyle = enraged ? 'rgba(220, 38, 38, 0.22)' : 'rgba(29, 78, 216, 0.28)';
        ctx.beginPath();
        ctx.arc(0, 1, 44.5 * auraPulse, 0, Math.PI * 2);
        ctx.fill();
        ctx.fillStyle = 'rgba(15, 23, 82, 0.34)';
        ctx.beginPath();
        ctx.arc(0, 2, 37.5 * auraPulse, 0, Math.PI * 2);
        ctx.fill();

        // 2. Huit feuilles en bordel qui dépassent à l'arrière
        const backSheets = [
            [-23, -29, 23, 21, -0.34, 'MATHS', ['3/4 + 1/2'], '6/20', true],
            [23, -28, 23, 21, 0.31, 'FRANÇAIS', ['DICTÉE'], '4/20', true],
            [-28, -10, 21, 19, -0.45, '7×8=?', ['24 ÷ 4'], '3/15', true],
            [28, -9, 21, 19, 0.43, 'ACCORD!', ['VERBE'], '8/25', true],
            [-26, 14, 23, 20, -0.28, 'FRACT.', ['5/6 - 1/3'], '9/30', false],
            [26, 15, 23, 20, 0.29, 'ORTHO.', ['SYNTAXE'], '5/20', true],
            [-21, 30, 24, 19, -0.22, 'PROBL.', ['? ÷ ?'], '11/40', true],
            [21, 31, 24, 19, 0.20, 'RÉDACT.', ['FAUTES'], '2/10', true]
        ];
        backSheets.forEach(([sx, sy, sw, sh, ang, title, lines, grade, hasX]) => {
            drawExamSheet(sx, sy, sw, sh, ang, title, lines, grade, hasX);
        });

        // 3. Serres de feuilles froissées et pointues à gauche et à droite
        const clawTwitch = Math.sin(phase * (enraged ? 7 : 4.2)) * 0.14;
        [[-36, 7, -1], [36, 7, 1]].forEach(([cx, cy, dir]) => {
            ctx.save();
            ctx.translate(cx, cy);
            ctx.rotate(dir * clawTwitch);

            for (let f = -1; f <= 1; f++) {
                ctx.save();
                ctx.rotate(dir * (f * 0.32 - 0.1));
                ctx.fillStyle = paperShade;
                ctx.strokeStyle = '#0f172a';
                ctx.lineWidth = 1.5;
                ctx.beginPath();
                ctx.moveTo(0, f * 3 - 2);
                ctx.lineTo(dir * 10, f * 7 - 5);
                ctx.lineTo(dir * 5, f * 5 + 3);
                ctx.closePath();
                ctx.fill();
                ctx.stroke();

                ctx.strokeStyle = '#dc2626';
                ctx.lineWidth = 1.0;
                ctx.beginPath();
                ctx.moveTo(dir * 3, f * 4 - 1);
                ctx.lineTo(dir * 7, f * 6 - 3);
                ctx.stroke();
                ctx.restore();
            }
            drawExamText('0/20', dir * 4, 10, 2.7, '#dc2626', 'center', '900');
            ctx.restore();
        });

        // 4. Pile principale géante et penchée de feuilles empilées
        // Base / épaisseur sombre du tas de feuilles
        ctx.fillStyle = '#0f172a';
        ctx.beginPath();
        ctx.moveTo(-28, -36);
        ctx.lineTo(27, -38);
        ctx.lineTo(35, 39);
        ctx.lineTo(-35, 39);
        ctx.closePath();
        ctx.fill();

        // Tranches empilées visibles sur les côtés
        for (let layer = 0; layer < 5; layer++) {
            const off = layer * 1.4;
            ctx.fillStyle = layer % 2 === 0 ? paperEdge : paperShade;
            ctx.strokeStyle = '#334155';
            ctx.lineWidth = 1.1;
            ctx.beginPath();
            ctx.moveTo(-29 + off * 0.5, -33 + off);
            ctx.lineTo(28 - off * 0.4, -35 + off);
            ctx.lineTo(33 - off * 0.3, 35 - off * 0.3);
            ctx.lineTo(-33 + off * 0.3, 35 - off * 0.3);
            ctx.closePath();
            ctx.fill();
            ctx.stroke();
        }

        // Feuille flanc gauche : MATHÉMATIQUES
        drawExamSheet(-16, 2, 24, 34, -0.07, 'MATHS', ['3/4 + 2/5', '24 ÷ 6 = ?', '7/8 - 1/2'], '7/25', true);

        // Feuille flanc droit : FRANÇAIS
        drawExamSheet(16, 2, 24, 34, 0.06, 'FRANÇAIS', ['GRAMMAIRE', 'CONJUG.', 'FAUTE !'], '5/20', true);

        // Soulignements ondulés rouges de fautes sur le flanc droit
        ctx.strokeStyle = '#dc2626';
        ctx.lineWidth = 1.1;
        ctx.beginPath();
        ctx.moveTo(8, 3);
        ctx.quadraticCurveTo(12, 5, 16, 3);
        ctx.quadraticCurveTo(20, 1, 24, 3);
        ctx.stroke();

        // Feuille centrale froissée servant de corps du visage
        ctx.save();
        ctx.fillStyle = paperBase;
        ctx.strokeStyle = '#0f172a';
        ctx.lineWidth = 2.0;
        ctx.beginPath();
        ctx.moveTo(-24, -22);
        ctx.lineTo(24, -22);
        ctx.lineTo(26, 28);
        ctx.lineTo(10, 26);
        ctx.lineTo(0, 30);
        ctx.lineTo(-12, 26);
        ctx.lineTo(-26, 28);
        ctx.closePath();
        ctx.fill();
        ctx.stroke();

        // Lignes bleues sur la feuille centrale + plis froissés
        ctx.strokeStyle = 'rgba(96, 165, 250, 0.4)';
        ctx.lineWidth = 0.8;
        for (let ly = -16; ly <= 22; ly += 5) {
            ctx.beginPath();
            ctx.moveTo(-22, ly);
            ctx.lineTo(22, ly);
            ctx.stroke();
        }
        ctx.strokeStyle = 'rgba(100, 116, 139, 0.45)';
        ctx.lineWidth = 0.9;
        ctx.beginPath();
        ctx.moveTo(-24, -12);
        ctx.lineTo(-14, -7);
        ctx.moveTo(24, -14);
        ctx.lineTo(15, -8);
        ctx.moveTo(-22, 18);
        ctx.lineTo(-11, 13);
        ctx.moveTo(22, 17);
        ctx.lineTo(12, 12);
        ctx.stroke();
        ctx.restore();

        // Feuille couronne du haut : EXAMEN DE FIN D'ANNÉE (bord supérieur déchiré)
        ctx.save();
        ctx.translate(0, -31);
        ctx.rotate(-0.04);
        ctx.fillStyle = paperBase;
        ctx.strokeStyle = '#0f172a';
        ctx.lineWidth = 1.9;
        ctx.beginPath();
        ctx.moveTo(-27, 11);
        ctx.lineTo(-26, -10);
        ctx.lineTo(-18, -14);
        ctx.lineTo(-9, -10);
        ctx.lineTo(0, -15);
        ctx.lineTo(9, -10);
        ctx.lineTo(19, -14);
        ctx.lineTo(27, -9);
        ctx.lineTo(26, 11);
        ctx.closePath();
        ctx.fill();
        ctx.stroke();

        drawExamText('EXAMEN', -4, -6.5, 4.8, '#0f172a', 'center', '900');
        drawExamText("DE FIN D'ANNÉE", -3, -1.0, 3.1, '#1e3a8a', 'center', '900');
        ctx.strokeStyle = '#0f172a';
        ctx.lineWidth = 0.9;
        ctx.beginPath();
        ctx.moveTo(-21, 3.2);
        ctx.lineTo(11, 3.2);
        ctx.moveTo(-21, 6.8);
        ctx.lineTo(8, 6.8);
        ctx.stroke();

        drawCircledGrade('4/20', 18, 2.5, 4.3, '#dc2626');
        // Double soulignement rouge + croix
        ctx.strokeStyle = '#dc2626';
        ctx.lineWidth = 1.2;
        ctx.beginPath();
        ctx.moveTo(12, 7.6);
        ctx.lineTo(23, 7.6);
        ctx.moveTo(12, 9.4);
        ctx.lineTo(23, 9.4);
        ctx.stroke();
        ctx.restore();

        // Feuilles débordant en bas (avalanche de notes en fractions)
        drawExamSheet(-15, 32, 22, 17, -0.14, 'FRACTIONS', ['3/15', '0/10'], '3/15', true);
        drawExamSheet(15, 32, 22, 17, 0.13, 'DICTÉE', ['8/30', '12/40'], '8/30', true);
        drawExamSheet(0, 35, 22, 16, 0.03, 'BILAN', ['MATHS / FR'], '6/20', true);

        // 5. VISAGE EFFRAYANT DÉCHIRÉ DIRECTEMENT DANS LA PILE DE FEUILLES
        // Orbites déchirées noires et menaçantes
        [[-13, -1], [13, -1]].forEach(([ex, ey]) => {
            ctx.fillStyle = paperEdge;
            ctx.strokeStyle = '#1e293b';
            ctx.lineWidth = 1.4;
            ctx.beginPath();
            ctx.moveTo(ex - 9.5, ey - 2);
            ctx.lineTo(ex - 5, ey - 7.5);
            ctx.lineTo(ex + 5, ey - 7.5);
            ctx.lineTo(ex + 9.5, ey - 1);
            ctx.lineTo(ex + 7, ey + 6.5);
            ctx.lineTo(ex - 7, ey + 6.5);
            ctx.closePath();
            ctx.fill();
            ctx.stroke();

            ctx.fillStyle = '#020617';
            ctx.beginPath();
            ctx.moveTo(ex - 8, ey - 1.5);
            ctx.lineTo(ex - 4, ey - 6);
            ctx.lineTo(ex + 4, ey - 6);
            ctx.lineTo(ex + 8, ey - 0.5);
            ctx.lineTo(ex + 5.5, ey + 5);
            ctx.lineTo(ex - 5.5, ey + 5);
            ctx.closePath();
            ctx.fill();
        });

        // Yeux glaciaux/terrifiants du Boss Examen
        drawEnemyEyes(ctx, -13, -1, 13, -1, 6.2, 'boss', phase);

        // Gueule béante déchirée avec crocs en papier tachés d'encre rouge
        const roarOpen = 9.5 + Math.sin(phase * (enraged ? 7.5 : 4.5)) * 2.8;
        const mawTop = 10;
        const mawBot = mawTop + roarOpen;

        // Bord déchiré autour de la bouche
        ctx.fillStyle = paperEdge;
        ctx.strokeStyle = '#0f172a';
        ctx.lineWidth = 1.8;
        ctx.beginPath();
        ctx.moveTo(-20, mawTop - 1);
        ctx.lineTo(-10, mawTop - 3);
        ctx.lineTo(0, mawTop - 1.5);
        ctx.lineTo(10, mawTop - 3);
        ctx.lineTo(20, mawTop - 1);
        ctx.lineTo(16, mawBot + 2);
        ctx.lineTo(6, mawBot + 3.5);
        ctx.lineTo(-6, mawBot + 3.5);
        ctx.lineTo(-16, mawBot + 2);
        ctx.closePath();
        ctx.fill();
        ctx.stroke();

        // Cavité sombre abyssale + lueur interne bleue/rouge
        ctx.fillStyle = '#020617';
        ctx.beginPath();
        ctx.moveTo(-18, mawTop);
        ctx.lineTo(18, mawTop);
        ctx.lineTo(14, mawBot + 1);
        ctx.lineTo(-14, mawBot + 1);
        ctx.closePath();
        ctx.fill();

        ctx.fillStyle = enraged ? 'rgba(220, 38, 38, 0.35)' : 'rgba(37, 99, 235, 0.32)';
        ctx.beginPath();
        ctx.ellipse(0, mawTop + roarOpen * 0.55, 11, Math.max(2, roarOpen * 0.35), 0, 0, Math.PI * 2);
        ctx.fill();

        // Crocs déchirés en papier (haut et bas) tachés d'encre rouge
        for (let dx = -13; dx <= 13; dx += 5.2) {
            const fangH = 4.2 + (Math.abs(dx) % 2 === 0 ? 1.4 : 0);
            ctx.fillStyle = paperBase;
            ctx.strokeStyle = '#0f172a';
            ctx.lineWidth = 1.0;
            ctx.beginPath();
            ctx.moveTo(dx - 2.3, mawTop);
            ctx.lineTo(dx, mawTop + fangH);
            ctx.lineTo(dx + 2.3, mawTop);
            ctx.closePath();
            ctx.fill();
            ctx.stroke();

            // Pointe rouge encre de correction
            ctx.fillStyle = '#dc2626';
            ctx.beginPath();
            ctx.moveTo(dx - 0.9, mawTop + fangH - 1.5);
            ctx.lineTo(dx, mawTop + fangH);
            ctx.lineTo(dx + 0.9, mawTop + fangH - 1.5);
            ctx.closePath();
            ctx.fill();
        }
        for (let dx = -10.5; dx <= 10.5; dx += 5.2) {
            ctx.fillStyle = paperBase;
            ctx.strokeStyle = '#0f172a';
            ctx.lineWidth = 1.0;
            ctx.beginPath();
            ctx.moveTo(dx - 2.1, mawBot + 1);
            ctx.lineTo(dx, mawBot - 3.4);
            ctx.lineTo(dx + 2.1, mawBot + 1);
            ctx.closePath();
            ctx.fill();
            ctx.stroke();
        }

        // 6. Morceaux de papier & mauvaises notes qui tourbillonnent autour (rayon <= 44)
        const scraps = [
            { txt: '0/10', col: '#dc2626', rX: 43, rY: 36, speed: 1.5, off: 0 },
            { txt: '4/20', col: '#dc2626', rX: 41, rY: 40, speed: 1.7, off: 1.1 },
            { txt: '✗', col: '#ef4444', rX: 44, rY: 34, speed: 1.9, off: 2.2 },
            { txt: '?', col: '#1d4ed8', rX: 40, rY: 42, speed: 1.6, off: 3.3 },
            { txt: '3/15', col: '#dc2626', rX: 43, rY: 38, speed: 1.8, off: 4.4 },
            { txt: '✗', col: '#ef4444', rX: 42, rY: 35, speed: 1.4, off: 5.4 }
        ];
        const orbitMult = enraged ? 1.7 : 1.0;
        scraps.forEach((sc) => {
            const a = phase * sc.speed * orbitMult + sc.off;
            const sx = Math.cos(a) * sc.rX;
            const sy = Math.sin(a) * sc.rY;
            ctx.save();
            ctx.translate(sx, sy);
            ctx.rotate(Math.sin(phase * 3 + sc.off) * 0.45);
            ctx.fillStyle = paperBase;
            ctx.strokeStyle = '#1e293b';
            ctx.lineWidth = 1.0;
            ctx.fillRect(-4.5, -3.5, 9, 7);
            ctx.strokeRect(-4.5, -3.5, 9, 7);
            drawExamText(sc.txt, 0, 0.2, 2.7, sc.col, 'center', '900');
            ctx.restore();
        });
    }
};

if (LEVELS[1]) {
    LEVELS[1].spriteDrawers = ENEMY_SPRITE_DRAWERS;
}
