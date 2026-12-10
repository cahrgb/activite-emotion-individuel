/***********************************************************************
 * SPRITES UNIQUES DES 10 INQUIÉTUDES + BOSS CLOCHE D'ÉCOLE (NIVEAU 2)
 ***********************************************************************/

const WORRY_SPRITE_DRAWERS = {
    // 0. PEUR D'ÊTRE TOUT SEUL : Nuage gris d'orage avec parapluie percé et gouttes
    lonely_cloud(ctx, phase, isHit) {
        ctx.save();
        ctx.lineCap = 'round';
        ctx.lineJoin = 'round';

        // Gouttes de pluie animées en dessous
        ctx.fillStyle = isHit ? '#bae6fd' : '#38bdf8';
        [-22, -7, 9, 24].forEach((gx, i) => {
            const gy = 18 + ((phase * 14 + i * 7) % 24);
            ctx.beginPath();
            ctx.moveTo(gx, gy - 5);
            ctx.lineTo(gx - 3, gy + 2);
            ctx.arc(gx, gy + 2, 3, Math.PI, 0, true);
            ctx.closePath();
            ctx.fill();
        });

        // Petit parapluie incliné et troué
        ctx.strokeStyle = '#334155';
        ctx.lineWidth = 2.6;
        ctx.beginPath();
        ctx.moveTo(22, 26);
        ctx.lineTo(22, -6);
        ctx.stroke();

        ctx.fillStyle = isHit ? '#7dd3fc' : '#64748b';
        ctx.strokeStyle = '#0f172a';
        ctx.lineWidth = 2.2;
        ctx.beginPath();
        ctx.arc(22, -6, 16, Math.PI, 0);
        ctx.closePath();
        ctx.fill();
        ctx.stroke();

        // Corps principal du nuage sombre inquiet
        ctx.fillStyle = isHit ? '#93c5fd' : '#475569';
        ctx.strokeStyle = '#0f172a';
        ctx.lineWidth = 2.6;
        ctx.beginPath();
        ctx.arc(-18, -6, 17, 0, Math.PI * 2);
        ctx.arc(0, -16, 22, 0, Math.PI * 2);
        ctx.arc(17, -6, 16, 0, Math.PI * 2);
        ctx.arc(0, 2, 20, 0, Math.PI * 2);
        ctx.fill();
        ctx.stroke();

        // Visage triste/inquiet
        drawEnemyEyes(ctx, -10, -8, 10, -8, 5.4, 'bored', phase);

        ctx.strokeStyle = '#e2e8f0';
        ctx.lineWidth = 2.5;
        ctx.beginPath();
        ctx.arc(0, 14, 9, Math.PI * 1.15, Math.PI * 1.85);
        ctx.stroke();

        ctx.restore();
    },

    // 1. PEUR DE RATER SON LANCER : Ballon orange stressé aux yeux écarquillés
    missed_ball(ctx, phase, isHit) {
        ctx.save();
        const bounce = Math.abs(Math.sin(phase * 3.8)) * -6;
        ctx.translate(0, bounce);
        ctx.rotate(Math.sin(phase * 2.5) * 0.14);

        // Ballon orange
        ctx.fillStyle = isHit ? '#7dd3fc' : '#f97316';
        ctx.strokeStyle = '#0f172a';
        ctx.lineWidth = 2.8;
        ctx.beginPath();
        ctx.arc(0, 0, 32, 0, Math.PI * 2);
        ctx.fill();
        ctx.stroke();

        // Nervures noires du ballon
        ctx.strokeStyle = '#7c2d12';
        ctx.lineWidth = 2.2;
        ctx.beginPath();
        ctx.moveTo(-31, 0);
        ctx.lineTo(31, 0);
        ctx.moveTo(0, -31);
        ctx.lineTo(0, 31);
        ctx.stroke();

        ctx.beginPath();
        ctx.arc(-22, 0, 20, -0.95, 0.95);
        ctx.stroke();
        ctx.beginPath();
        ctx.arc(22, 0, 20, Math.PI - 0.95, Math.PI + 0.95);
        ctx.stroke();

        // Yeux grands ouverts + sueur bleue
        drawEnemyEyes(ctx, -11, -7, 11, -7, 6.4, 'angry', phase);

        ctx.fillStyle = '#38bdf8';
        ctx.beginPath();
        ctx.arc(23, -18 + Math.sin(phase * 4) * 2, 4.2, 0, Math.PI * 2);
        ctx.fill();

        // Bouche ondulante stressée
        ctx.strokeStyle = '#0f172a';
        ctx.lineWidth = 2.6;
        ctx.beginPath();
        ctx.moveTo(-12, 14);
        ctx.quadraticCurveTo(-5, 9, 0, 14);
        ctx.quadraticCurveTo(6, 19, 12, 14);
        ctx.stroke();

        ctx.restore();
    },

    // 2. PEUR DU REGARD DES AUTRES : Grappe de 3 yeux / lunettes violettes scrutatrices
    watching_eyes(ctx, phase, isHit) {
        ctx.save();
        // Aura violette vibrante
        const auraR = 36 + Math.sin(phase * 3.5) * 3;
        ctx.fillStyle = isHit ? 'rgba(56, 189, 248, 0.35)' : 'rgba(168, 85, 247, 0.28)';
        ctx.beginPath();
        ctx.arc(0, 0, auraR, 0, Math.PI * 2);
        ctx.fill();

        // Rayons scrutateurs
        ctx.strokeStyle = '#d8b4fe';
        ctx.lineWidth = 2.0;
        for (let i = 0; i < 6; i++) {
            const a = (i / 6) * Math.PI * 2 + phase * 0.6;
            ctx.beginPath();
            ctx.moveTo(Math.cos(a) * 24, Math.sin(a) * 24);
            ctx.lineTo(Math.cos(a) * 42, Math.sin(a) * 42);
            ctx.stroke();
        }

        // Corps noyau violet
        ctx.fillStyle = isHit ? '#38bdf8' : '#7e22ce';
        ctx.strokeStyle = '#0f172a';
        ctx.lineWidth = 2.6;
        ctx.beginPath();
        ctx.roundRect(-34, -22, 68, 44, 18);
        ctx.fill();
        ctx.stroke();

        // 3 gros yeux (gauche, centre haut, droite)
        const eyeCoords = [
            { x: -18, y: 2, r: 9.5 },
            { x: 0,   y: -11, r: 10.5 },
            { x: 18,  y: 2, r: 9.5 }
        ];
        const lookX = Math.sin(phase * 2.2) * 3.2;
        eyeCoords.forEach((ec) => {
            ctx.fillStyle = '#fef08a';
            ctx.strokeStyle = '#0f172a';
            ctx.lineWidth = 2.2;
            ctx.beginPath();
            ctx.arc(ec.x, ec.y, ec.r, 0, Math.PI * 2);
            ctx.fill();
            ctx.stroke();

            ctx.fillStyle = '#581c87';
            ctx.beginPath();
            ctx.arc(ec.x + lookX, ec.y, ec.r * 0.45, 0, Math.PI * 2);
            ctx.fill();

            ctx.fillStyle = '#ffffff';
            ctx.beginPath();
            ctx.arc(ec.x + lookX - 1.5, ec.y - 1.8, 2, 0, Math.PI * 2);
            ctx.fill();
        });

        // Monture de lunettes reliant les yeux
        ctx.strokeStyle = '#facc15';
        ctx.lineWidth = 2.4;
        ctx.beginPath();
        ctx.moveTo(-9, 2);
        ctx.lineTo(9, 2);
        ctx.stroke();

        ctx.restore();
    },

    // 3. PEUR DE SE FAIRE BOUSCULER (MISE À TERRE) : Lourd sac à dos noir/rouge + bottes + éclairs
    shove_bully_shadow(ctx, phase, isHit) {
        ctx.save();
        const stomp = Math.sin(phase * 4.5) * 3;
        ctx.translate(0, stomp * 0.4);

        // Grosses bottes menaçantes
        ctx.fillStyle = '#1e293b';
        ctx.strokeStyle = '#0f172a';
        ctx.lineWidth = 2.5;
        ctx.beginPath();
        ctx.roundRect(-26, 26, 20, 15, 4);
        ctx.roundRect(6, 26, 20, 15, 4);
        ctx.fill();
        ctx.stroke();

        // Sac à dos massif et épaules larges
        ctx.fillStyle = isHit ? '#38bdf8' : '#b91c1c';
        ctx.beginPath();
        ctx.roundRect(-34, -26, 68, 56, 14);
        ctx.fill();
        ctx.stroke();

        // Poche avant noire & bande orange choc
        ctx.fillStyle = '#1f2937';
        ctx.beginPath();
        ctx.roundRect(-24, 2, 48, 24, 8);
        ctx.fill();
        ctx.stroke();

        ctx.fillStyle = '#f97316';
        ctx.fillRect(-28, -4, 56, 7);

        // Poings/bras écartés prêts à bousculer
        ctx.fillStyle = '#991b1b';
        ctx.beginPath();
        ctx.arc(-38, 4, 9, 0, Math.PI * 2);
        ctx.arc(38, 4, 9, 0, Math.PI * 2);
        ctx.fill();
        ctx.stroke();

        // Yeux furieux
        drawEnemyEyes(ctx, -12, -13, 12, -13, 6.2, 'angry', phase);

        // Icône d'impact 💥
        ctx.fillStyle = '#fde047';
        ctx.font = 'bold 12px sans-serif';
        ctx.textAlign = 'center';
        ctx.fillText('💥', 0, -33);

        ctx.restore();
    },

    // 4. PEUR D'OUBLIER LES RÈGLES : Sifflet emmêlé dans des nœuds + points d'interrogation
    tangled_whistle(ctx, phase, isHit) {
        ctx.save();
        ctx.rotate(Math.sin(phase * 3.0) * 0.1);

        // Corde rouge emmêlée en boucle derrière
        ctx.strokeStyle = '#ef4444';
        ctx.lineWidth = 3.2;
        ctx.beginPath();
        ctx.moveTo(-34, -20);
        ctx.bezierCurveTo(-40, 20, 40, -30, 32, 18);
        ctx.bezierCurveTo(20, 42, -30, 35, -34, -20);
        ctx.stroke();

        // Corps du sifflet doré/jaune
        ctx.fillStyle = isHit ? '#7dd3fc' : '#eab308';
        ctx.strokeStyle = '#0f172a';
        ctx.lineWidth = 2.6;
        ctx.beginPath();
        ctx.arc(-6, 6, 22, 0, Math.PI * 2);
        ctx.fill();
        ctx.stroke();

        ctx.fillRect(6, -12, 28, 16);
        ctx.strokeRect(6, -12, 28, 16);

        // Embout noir
        ctx.fillStyle = '#1e293b';
        ctx.fillRect(28, -12, 8, 16);

        // Yeux perdus/sourcils inquiets
        drawEnemyEyes(ctx, -14, 4, 2, 4, 5.2, 'sly', phase);

        // Points d'interrogation flottants
        ctx.fillStyle = '#fef08a';
        ctx.strokeStyle = '#0f172a';
        ctx.lineWidth = 2;
        ctx.font = 'bold 16px monospace';
        ctx.textAlign = 'center';
        [
            { x: -26, y: -24 + Math.sin(phase * 3) * 3 },
            { x: 24,  y: -26 + Math.cos(phase * 3) * 3 },
            { x: 0,   y: -32 + Math.sin(phase * 4) * 3 }
        ].forEach((q) => {
            ctx.strokeText('?', q.x, q.y);
            ctx.fillText('?', q.x, q.y);
        });

        ctx.restore();
    },

    // 5. PEUR D'ÊTRE REJETÉ DU GROUPE : Cercle fermé de silhouettes + panneau COMPLET
    closed_circle(ctx, phase, isHit) {
        ctx.save();
        // 3 silhouettes dos tourné formant un mur serré
        const colors = isHit ? ['#38bdf8', '#7dd3fc', '#0284c7'] : ['#991b1b', '#dc2626', '#7f1d1d'];
        const offsets = [-22, 0, 22];
        offsets.forEach((ox, idx) => {
            const yShift = idx === 1 ? -5 : 4;
            ctx.fillStyle = colors[idx];
            ctx.strokeStyle = '#0f172a';
            ctx.lineWidth = 2.5;
            ctx.beginPath();
            ctx.roundRect(ox - 13, yShift - 8, 26, 38, 8);
            ctx.fill();
            ctx.stroke();

            ctx.beginPath();
            ctx.arc(ox, yShift - 18, 10, 0, Math.PI * 2);
            ctx.fill();
            ctx.stroke();
        });

        // Yeux sévères sur le personnage central
        drawEnemyEyes(ctx, -7, -23, 7, -23, 4.2, 'angry', phase);

        // Panneau rouge COMPLET devant
        ctx.fillStyle = '#b91c1c';
        ctx.strokeStyle = '#fef08a';
        ctx.lineWidth = 2.2;
        ctx.beginPath();
        ctx.roundRect(-34, 8, 68, 20, 5);
        ctx.fill();
        ctx.stroke();

        ctx.fillStyle = '#ffffff';
        ctx.font = 'bold 11px monospace';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText('🚫 COMPLET', 0, 18);

        ctx.restore();
    },

    // 6. PEUR DES MOQUERIES : Double mégaphone rose/violet crachant des chuchotements
    whisper_megaphones(ctx, phase, isHit) {
        ctx.save();
        const vib = Math.sin(phase * 8) * 1.8;

        // Deux mégaphones croisés
        [-1, 1].forEach((side) => {
            ctx.save();
            ctx.translate(side * 10, vib * side);
            ctx.rotate(side * 0.25);
            ctx.fillStyle = isHit ? '#38bdf8' : '#db2777';
            ctx.strokeStyle = '#0f172a';
            ctx.lineWidth = 2.5;
            ctx.beginPath();
            ctx.moveTo(-12, -10);
            ctx.lineTo(side * 34, -24);
            ctx.lineTo(side * 34, 24);
            ctx.lineTo(-12, 10);
            ctx.closePath();
            ctx.fill();
            ctx.stroke();
            ctx.restore();
        });

        // Boîtier central
        ctx.fillStyle = isHit ? '#0284c7' : '#9d174d';
        ctx.strokeStyle = '#0f172a';
        ctx.lineWidth = 2.6;
        ctx.beginPath();
        ctx.arc(0, 0, 19, 0, Math.PI * 2);
        ctx.fill();
        ctx.stroke();

        drawEnemyEyes(ctx, -8, -4, 8, -4, 4.8, 'mocking', phase);

        // Bulles Chut... animées
        ctx.fillStyle = '#fdf2f8';
        ctx.strokeStyle = '#be185d';
        ctx.lineWidth = 1.6;
        const bx = Math.sin(phase * 3) * 4;
        ctx.beginPath();
        ctx.roundRect(-24 + bx, -42, 48, 16, 6);
        ctx.fill();
        ctx.stroke();
        ctx.fillStyle = '#831843';
        ctx.font = 'bold 9px monospace';
        ctx.textAlign = 'center';
        ctx.fillText('Chut...', bx, -31);

        ctx.restore();
    },

    // 7. PEUR DE TOMBER SUR LE GRAVIER (MISE À TERRE) : Golem de béton & gravier avec pansement
    dizzy_gravel_golem(ctx, phase, isHit) {
        ctx.save();
        const quake = Math.sin(phase * 5.2) * 2.2;
        ctx.translate(quake, 0);

        // Onde de choc sous les pieds
        ctx.strokeStyle = 'rgba(249, 115, 22, 0.75)';
        ctx.lineWidth = 2.4;
        ctx.beginPath();
        ctx.ellipse(0, 41, 36 + Math.sin(phase * 6) * 5, 7, 0, 0, Math.PI * 2);
        ctx.stroke();

        // Corps massif en bloc de béton & cailloux
        ctx.fillStyle = isHit ? '#7dd3fc' : '#78716c';
        ctx.strokeStyle = '#0f172a';
        ctx.lineWidth = 2.8;
        ctx.beginPath();
        ctx.moveTo(-32, 34);
        ctx.lineTo(-36, -12);
        ctx.lineTo(-20, -34);
        ctx.lineTo(22, -32);
        ctx.lineTo(36, -8);
        ctx.lineTo(30, 34);
        ctx.closePath();
        ctx.fill();
        ctx.stroke();

        // Cailloux de gravier incrustés
        ctx.fillStyle = '#d6d3d1';
        [[-18, 16, 4], [16, 20, 4.5], [22, -8, 3.5], [-22, -6, 3.5]].forEach(([px, py, pr]) => {
            ctx.beginPath();
            ctx.arc(px, py, pr, 0, Math.PI * 2);
            ctx.fill();
        });

        // Grand pansement beige croisé sur le front
        ctx.save();
        ctx.translate(10, -20);
        ctx.rotate(-0.3);
        ctx.fillStyle = '#fde68a';
        ctx.strokeStyle = '#92400e';
        ctx.lineWidth = 1.8;
        ctx.beginPath();
        ctx.roundRect(-14, -6, 28, 12, 4);
        ctx.fill();
        ctx.stroke();
        ctx.restore();

        drawEnemyEyes(ctx, -12, -5, 12, -5, 5.8, 'angry', phase);

        // Bouche en fissure dentelée
        ctx.strokeStyle = '#1c1917';
        ctx.lineWidth = 2.8;
        ctx.beginPath();
        ctx.moveTo(-16, 13);
        ctx.lineTo(-6, 18);
        ctx.lineTo(4, 12);
        ctx.lineTo(16, 17);
        ctx.stroke();

        ctx.restore();
    },

    // 8. PEUR DE MANQUER DE TEMPS : Sablier fissuré néon cyan/orange frénétique
    panic_hourglass(ctx, phase, isHit) {
        ctx.save();
        ctx.rotate(Math.sin(phase * 9.0) * 0.12);

        // Socles haut & bas
        ctx.fillStyle = '#0f172a';
        ctx.strokeStyle = '#22d3ee';
        ctx.lineWidth = 2.2;
        ctx.fillRect(-26, -38, 52, 8);
        ctx.strokeRect(-26, -38, 52, 8);
        ctx.fillRect(-26, 30, 52, 8);
        ctx.strokeRect(-26, 30, 52, 8);

        // Verre du sablier
        ctx.fillStyle = isHit ? '#bae6fd' : '#083344';
        ctx.strokeStyle = '#38bdf8';
        ctx.lineWidth = 2.5;
        ctx.beginPath();
        ctx.moveTo(-22, -30);
        ctx.lineTo(22, -30);
        ctx.lineTo(6, 0);
        ctx.lineTo(22, 30);
        ctx.lineTo(-22, 30);
        ctx.lineTo(-6, 0);
        ctx.closePath();
        ctx.fill();
        ctx.stroke();

        // Sable orange qui file vers le bas
        ctx.fillStyle = '#f97316';
        ctx.beginPath();
        ctx.moveTo(-16, 28);
        ctx.lineTo(16, 28);
        ctx.lineTo(0, 8);
        ctx.closePath();
        ctx.fill();

        ctx.strokeStyle = '#fb923c';
        ctx.lineWidth = 2;
        ctx.beginPath();
        ctx.moveTo(0, -10);
        ctx.lineTo(0, 18);
        ctx.stroke();

        // Yeux paniqués
        drawEnemyEyes(ctx, -9, -15, 9, -15, 4.8, 'glitch', phase);

        ctx.restore();
    },

    // 9. PEUR DU BRUIT ET DU CHAOS (MISE À TERRE) : Tourbillon sombre d'éclairs et de feuilles
    chaos_tornado(ctx, phase, isHit) {
        ctx.save();

        // Anneaux tourbillonnants de tornade (du bas vers le haut)
        const layers = [
            { y: 28, w: 14 },
            { y: 16, w: 22 },
            { y: 4,  w: 28 },
            { y: -10, w: 34 },
            { y: -24, w: 38 }
        ];
        layers.forEach((ly, idx) => {
            const shift = Math.sin(phase * 7 + idx * 1.1) * 5;
            ctx.fillStyle = isHit ? '#38bdf8' : (idx % 2 === 0 ? '#312e81' : '#4338ca');
            ctx.strokeStyle = '#0f172a';
            ctx.lineWidth = 2.2;
            ctx.beginPath();
            ctx.ellipse(shift, ly.y, ly.w, 8.5, 0, 0, Math.PI * 2);
            ctx.fill();
            ctx.stroke();
        });

        // Éclairs jaunes & feuilles qui orbitent
        ctx.strokeStyle = '#fde047';
        ctx.lineWidth = 2.6;
        ctx.beginPath();
        ctx.moveTo(-36, -12);
        ctx.lineTo(-26, -2);
        ctx.lineTo(-32, 0);
        ctx.lineTo(-22, 14);
        ctx.stroke();

        ctx.beginPath();
        ctx.moveTo(36, -18);
        ctx.lineTo(26, -6);
        ctx.lineTo(32, -4);
        ctx.lineTo(22, 10);
        ctx.stroke();

        drawEnemyEyes(ctx, -12, -16, 12, -16, 6.0, 'angry', phase);

        ctx.restore();
    },

    // BOSS FINAL NIVEAU 2 : LA CLOCHE D'ÉCOLE GÉANTE (DRING !)
    school_bell(ctx, phase, isHit) {
        ctx.save();
        const isEnraged = typeof gameState !== 'undefined' && gameState.bossEnraged;
        const ringSpeed = isEnraged ? 18 : 11;
        const bellShake = Math.sin(phase * ringSpeed) * (isEnraged ? 0.14 : 0.08);

        // Ondes sonores concentriques vibrantes
        for (let rIdx = 0; rIdx < 3; rIdx++) {
            const pulse = ((phase * 1.8 + rIdx * 0.33) % 1);
            const ringR = 28 + pulse * 24;
            const alpha = (1 - pulse) * (isEnraged ? 0.85 : 0.6);
            ctx.strokeStyle = isEnraged
                ? `rgba(239, 68, 68, ${alpha.toFixed(2)})`
                : `rgba(251, 191, 36, ${alpha.toFixed(2)})`;
            ctx.lineWidth = 2.5;
            ctx.beginPath();
            ctx.arc(0, -2, ringR, -0.7, 0.7);
            ctx.stroke();
            ctx.beginPath();
            ctx.arc(0, -2, ringR, Math.PI - 0.7, Math.PI + 0.7);
            ctx.stroke();
        }

        // Boîtier de fixation rouge/fonte au sommet
        ctx.fillStyle = '#1e293b';
        ctx.strokeStyle = '#0f172a';
        ctx.lineWidth = 2.8;
        ctx.beginPath();
        ctx.roundRect(-22, -46, 44, 18, 4);
        ctx.fill();
        ctx.stroke();

        // Gyrophare rouge clignotant
        ctx.fillStyle = Math.sin(phase * 10) > 0 ? '#ef4444' : '#991b1b';
        ctx.beginPath();
        ctx.arc(0, -37, 5, 0, Math.PI * 2);
        ctx.fill();

        // Tige & marteau qui frappe la cloche
        const clapperSwing = Math.sin(phase * ringSpeed * 1.3) * 10;
        ctx.strokeStyle = '#94a3b8';
        ctx.lineWidth = 4;
        ctx.beginPath();
        ctx.moveTo(0, -28);
        ctx.lineTo(clapperSwing, 34);
        ctx.stroke();

        ctx.fillStyle = '#dc2626';
        ctx.strokeStyle = '#0f172a';
        ctx.lineWidth = 2.2;
        ctx.beginPath();
        ctx.arc(clapperSwing, 36, 7.5, 0, Math.PI * 2);
        ctx.fill();
        ctx.stroke();

        // Grande cloche métallique dorée/bronze qui vibre
        ctx.save();
        ctx.rotate(bellShake);
        const bellGrad = ctx.createLinearGradient(-34, -24, 34, 28);
        if (isHit) {
            bellGrad.addColorStop(0, '#bae6fd');
            bellGrad.addColorStop(0.5, '#38bdf8');
            bellGrad.addColorStop(1, '#0284c7');
        } else if (isEnraged) {
            bellGrad.addColorStop(0, '#fde047');
            bellGrad.addColorStop(0.5, '#f97316');
            bellGrad.addColorStop(1, '#b91c1c');
        } else {
            bellGrad.addColorStop(0, '#fef08a');
            bellGrad.addColorStop(0.5, '#eab308');
            bellGrad.addColorStop(1, '#a16207');
        }
        ctx.fillStyle = bellGrad;
        ctx.strokeStyle = '#0f172a';
        ctx.lineWidth = 3.2;

        ctx.beginPath();
        ctx.moveTo(-26, -12);
        ctx.quadraticCurveTo(-24, -34, 0, -34);
        ctx.quadraticCurveTo(24, -34, 26, -12);
        ctx.lineTo(36, 22);
        ctx.quadraticCurveTo(38, 28, 30, 28);
        ctx.lineTo(-30, 28);
        ctx.quadraticCurveTo(-38, 28, -36, 22);
        ctx.closePath();
        ctx.fill();
        ctx.stroke();

        // Reflet métallique
        ctx.strokeStyle = 'rgba(255, 255, 255, 0.5)';
        ctx.lineWidth = 3;
        ctx.beginPath();
        ctx.moveTo(-17, -22);
        ctx.lineTo(-22, 16);
        ctx.stroke();

        // Yeux furieux de boss sur la cloche
        drawEnemyEyes(ctx, -12, -5, 12, -5, 6.8, 'boss', phase);

        // Bouche qui crie DRING !
        ctx.fillStyle = '#0f172a';
        ctx.beginPath();
        ctx.ellipse(0, 14, 12, 7.5, 0, 0, Math.PI * 2);
        ctx.fill();
        ctx.fillStyle = '#ef4444';
        ctx.beginPath();
        ctx.ellipse(0, 16, 7, 3.5, 0, 0, Math.PI * 2);
        ctx.fill();

        ctx.restore();
        ctx.restore();
    }
};

function drawCourtyardProjectile(ctx, ent, centerX, centerY, w, h) {
    ctx.save();
    ctx.translate(centerX, centerY);
    ctx.scale(w / 100, h / 100);

    if (ent.type === 'worry_gaze') {
        ctx.fillStyle = '#a855f7';
        ctx.strokeStyle = '#fef08a';
        ctx.lineWidth = 3;
        ctx.beginPath();
        ctx.ellipse(0, 0, 32, 20, 0, 0, Math.PI * 2);
        ctx.fill();
        ctx.stroke();

        ctx.fillStyle = '#fef08a';
        ctx.beginPath();
        ctx.arc(0, 0, 11, 0, Math.PI * 2);
        ctx.fill();
        ctx.fillStyle = '#3b0764';
        ctx.beginPath();
        ctx.arc(0, 0, 5, 0, Math.PI * 2);
        ctx.fill();
    } else if (ent.type === 'worry_rumor') {
        ctx.fillStyle = '#fdf2f8';
        ctx.strokeStyle = '#db2777';
        ctx.lineWidth = 3.2;
        ctx.beginPath();
        ctx.roundRect(-34, -22, 68, 44, 14);
        ctx.fill();
        ctx.stroke();

        ctx.fillStyle = '#9d174d';
        ctx.font = 'bold 18px monospace';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText('CHUT!', 0, 1);
    } else if (ent.type === 'bell_wave') {
        ctx.rotate(ent.angle || 0);
        ctx.strokeStyle = '#fde047';
        ctx.lineWidth = 7;
        ctx.beginPath();
        ctx.arc(0, 0, 28, -0.8, 0.8);
        ctx.stroke();

        ctx.strokeStyle = '#ef4444';
        ctx.lineWidth = 4;
        ctx.beginPath();
        ctx.arc(-8, 0, 22, -0.7, 0.7);
        ctx.stroke();

        ctx.fillStyle = '#ffffff';
        ctx.font = 'bold 14px monospace';
        ctx.textAlign = 'center';
        ctx.fillText('DRING!', -4, 4);
    }

    ctx.restore();
}

if (LEVELS[3]) {
    WORRY_SPRITE_DRAWERS.too_much_noise = GYM_SPRITE_DRAWERS.too_much_noise;
    LEVELS[3].spriteDrawers = WORRY_SPRITE_DRAWERS;
}
