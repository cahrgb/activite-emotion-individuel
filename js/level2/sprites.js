/***********************************************************************
 * SPRITES 3D DES DÉFIS DU GYMNASE & DU BOSS PROF D'ÉDUC (NIVEAU 2)
 ***********************************************************************/

const GYM_SPRITE_DRAWERS = {
    // 0. TROP DE BRUIT : Haut-parleur vibrant avec ondes sonores et éclairs
    too_much_noise(ctx, phase, isHit) {
        ctx.save();
        const shakeX = Math.sin(phase * 18) * 2.2;
        const pulse = 1 + Math.sin(phase * 10) * 0.06;
        ctx.translate(shakeX, 0);
        ctx.scale(pulse, pulse);

        // Ondes sonores qui pulsent autour
        for (let i = 0; i < 2; i++) {
            const waveProg = (phase * 1.4 + i * 0.5) % 1;
            const r = 28 + waveProg * 22;
            const alpha = (1 - waveProg) * 0.75;
            ctx.strokeStyle = isHit ? `rgba(125, 211, 252, ${alpha.toFixed(2)})` : `rgba(250, 204, 21, ${alpha.toFixed(2)})`;
            ctx.lineWidth = 3;
            ctx.beginPath();
            ctx.arc(0, 0, r, -0.75, 0.75);
            ctx.stroke();
            ctx.beginPath();
            ctx.arc(0, 0, r, Math.PI - 0.75, Math.PI + 0.75);
            ctx.stroke();
        }

        // Caisson de haut-parleur violet/indigo
        ctx.fillStyle = isHit ? '#7dd3fc' : '#6d28d9';
        ctx.strokeStyle = '#0f172a';
        ctx.lineWidth = 3.2;
        ctx.beginPath();
        ctx.roundRect(-24, -30, 48, 60, 8);
        ctx.fill();
        ctx.stroke();

        // Membrane basse qui vibre
        ctx.fillStyle = '#1e1b4b';
        ctx.strokeStyle = '#c4b5fd';
        ctx.lineWidth = 2.5;
        ctx.beginPath();
        ctx.arc(0, 12, 14 + Math.sin(phase * 16) * 1.8, 0, Math.PI * 2);
        ctx.fill();
        ctx.stroke();

        ctx.fillStyle = '#f43f5e';
        ctx.beginPath();
        ctx.arc(0, 12, 5.5, 0, Math.PI * 2);
        ctx.fill();

        // Yeux fâchés en haut du caisson
        drawEnemyEyes(ctx, -9, -14, 9, -14, 5, 'angry', phase);
        ctx.restore();
    },

    // 1. PASSE RATÉE : Ballon orange furieux avec bande d'impact et soupir
    missed_pass(ctx, phase, isHit) {
        ctx.save();
        ctx.rotate(Math.sin(phase * 3.5) * 0.14);

        ctx.fillStyle = isHit ? '#7dd3fc' : '#ea580c';
        ctx.strokeStyle = '#0f172a';
        ctx.lineWidth = 3;
        ctx.beginPath();
        ctx.arc(0, 2, 30, 0, Math.PI * 2);
        ctx.fill();
        ctx.stroke();

        ctx.strokeStyle = '#431407';
        ctx.lineWidth = 2.2;
        ctx.beginPath();
        ctx.moveTo(-29, 2); ctx.lineTo(29, 2);
        ctx.moveTo(0, -27); ctx.lineTo(0, 31);
        ctx.stroke();

        // Étoile d'erreur rouge
        ctx.fillStyle = '#fde047';
        ctx.beginPath();
        ctx.arc(22, -22, 8, 0, Math.PI * 2);
        ctx.fill();
        ctx.stroke();

        drawEnemyEyes(ctx, -10, -4, 10, -4, 5.5, 'angry', phase);
        ctx.restore();
    },

    // 2. BALLON CHASSEUR : Ballon rouge vif rebondissant avec viseur cible
    dodgeball_hit(ctx, phase, isHit) {
        ctx.save();
        const squish = 1 + Math.sin(phase * 7) * 0.07;
        ctx.scale(squish, 2 - squish);

        ctx.fillStyle = isHit ? '#38bdf8' : '#dc2626';
        ctx.strokeStyle = '#0f172a';
        ctx.lineWidth = 3;
        ctx.beginPath();
        ctx.arc(0, 0, 29, 0, Math.PI * 2);
        ctx.fill();
        ctx.stroke();

        ctx.strokeStyle = '#fecaca';
        ctx.lineWidth = 2.2;
        ctx.beginPath();
        ctx.arc(-8, -10, 8, 0.3, 1.8);
        ctx.stroke();

        drawEnemyEyes(ctx, -10, -3, 10, -3, 5.8, 'angry', phase);
        ctx.restore();
    },

    // 3. FAUTE INJUSTE : Carton jaune/rouge géant + sifflet colérique
    bad_ref(ctx, phase, isHit) {
        ctx.save();
        ctx.rotate(Math.sin(phase * 5) * 0.12);

        ctx.fillStyle = isHit ? '#bae6fd' : '#facc15';
        ctx.strokeStyle = '#0f172a';
        ctx.lineWidth = 3;
        ctx.beginPath();
        ctx.roundRect(-24, -34, 48, 66, 6);
        ctx.fill();
        ctx.stroke();

        ctx.fillStyle = '#dc2626';
        ctx.fillRect(-16, 12, 32, 14);
        ctx.strokeRect(-16, 12, 32, 14);

        drawEnemyEyes(ctx, -10, -10, 10, -10, 5.4, 'angry', phase);
        ctx.restore();
    },

    // 4. CHOISI DERNIER : Nuage gris et chaussure de sport isolée
    team_pick_last(ctx, phase, isHit) {
        ctx.save();
        ctx.fillStyle = isHit ? '#7dd3fc' : '#64748b';
        ctx.strokeStyle = '#0f172a';
        ctx.lineWidth = 2.8;
        ctx.beginPath();
        ctx.arc(-14, -4, 18, 0, Math.PI * 2);
        ctx.arc(14, -4, 18, 0, Math.PI * 2);
        ctx.arc(0, -16, 22, 0, Math.PI * 2);
        ctx.fill();
        ctx.stroke();

        // Gouttes de pluie bleues
        ctx.fillStyle = '#38bdf8';
        [-14, 0, 14].forEach((rx, idx) => {
            const ry = 22 + ((phase * 14 + idx * 6) % 12);
            ctx.beginPath();
            ctx.arc(rx, ry, 3, 0, Math.PI * 2);
            ctx.fill();
        });

        drawEnemyEyes(ctx, -9, -10, 9, -10, 5.2, 'sad', phase);
        ctx.restore();
    },

    // 5. BOUSCULADE AU RELAIS (MISE À TERRE) : Coureur d'ombre fonçant avec témoin
    relay_shove(ctx, phase, isHit) {
        ctx.save();
        ctx.translate(Math.sin(phase * 10) * 3, 0);

        ctx.fillStyle = isHit ? '#38bdf8' : '#b91c1c';
        ctx.strokeStyle = '#0f172a';
        ctx.lineWidth = 3;
        ctx.beginPath();
        ctx.moveTo(-26, 26);
        ctx.lineTo(-18, -24);
        ctx.lineTo(18, -24);
        ctx.lineTo(26, 26);
        ctx.closePath();
        ctx.fill();
        ctx.stroke();

        // Épaulettes d'impact jaunes
        ctx.fillStyle = '#facc15';
        ctx.beginPath();
        ctx.arc(-22, -16, 9, 0, Math.PI * 2);
        ctx.arc(22, -16, 9, 0, Math.PI * 2);
        ctx.fill();
        ctx.stroke();

        drawEnemyEyes(ctx, -9, -8, 9, -8, 5.6, 'boss', phase);
        ctx.restore();
    },

    // 6. SCORE INJUSTE : Petit tableau numérique clignotant fâché
    lost_match(ctx, phase, isHit) {
        ctx.save();
        ctx.fillStyle = isHit ? '#bae6fd' : '#1e293b';
        ctx.strokeStyle = '#f97316';
        ctx.lineWidth = 3;
        ctx.beginPath();
        ctx.roundRect(-30, -28, 60, 54, 6);
        ctx.fill();
        ctx.stroke();

        ctx.fillStyle = '#ef4444';
        ctx.font = 'bold 16px monospace';
        ctx.textAlign = 'center';
        ctx.fillText('0 - 9', 0, 16);

        drawEnemyEyes(ctx, -11, -10, 11, -10, 5.4, 'glitch', phase);
        ctx.restore();
    },

    // 7. ÉCHO DU GYMNASE : Double haut-parleur vibrant à ondes
    gym_noise(ctx, phase, isHit) {
        ctx.save();
        const pulse = 1 + Math.sin(phase * 12) * 0.08;
        ctx.scale(pulse, pulse);

        ctx.fillStyle = isHit ? '#7dd3fc' : '#312e81';
        ctx.strokeStyle = '#a5b4fc';
        ctx.lineWidth = 3;
        ctx.beginPath();
        ctx.roundRect(-28, -28, 56, 56, 10);
        ctx.fill();
        ctx.stroke();

        ctx.fillStyle = '#0f172a';
        ctx.beginPath();
        ctx.arc(0, 12, 12, 0, Math.PI * 2);
        ctx.fill();
        ctx.strokeStyle = '#fde047';
        ctx.lineWidth = 2;
        ctx.stroke();

        drawEnemyEyes(ctx, -11, -12, 11, -12, 5.4, 'angry', phase);
        ctx.restore();
    },

    // BOSS NIVEAU 2 : LE PROF D'ÉDUC (lanceur de ballons qui rebondissent)
    gym_teacher(ctx, phase, isHit) {
        ctx.save();
        const isEnraged = typeof gameState !== 'undefined' && gameState.bossEnraged;
        const bounce = Math.sin(phase * (isEnraged ? 11 : 6)) * 2.5;
        ctx.translate(0, bounce);

        // Aura sonore de sifflet enragé
        if (isEnraged) {
            for (let i = 0; i < 2; i++) {
                const p = (phase * 1.8 + i * 0.5) % 1;
                ctx.strokeStyle = `rgba(249, 115, 22, ${((1 - p) * 0.75).toFixed(2)})`;
                ctx.lineWidth = 2.6;
                ctx.beginPath();
                ctx.arc(0, -10, 32 + p * 22, 0, Math.PI * 2);
                ctx.stroke();
            }
        }

        // Survêtement d'éduc rouge/marine large
        ctx.fillStyle = isHit ? '#38bdf8' : (isEnraged ? '#b91c1c' : '#dc2626');
        ctx.strokeStyle = '#0f172a';
        ctx.lineWidth = 3.2;
        ctx.beginPath();
        ctx.roundRect(-30, -8, 60, 50, 10);
        ctx.fill();
        ctx.stroke();

        // Bandes blanches latérales & col bleu marine
        ctx.fillStyle = '#f8fafc';
        ctx.fillRect(-26, -2, 6, 40);
        ctx.fillRect(20, -2, 6, 40);
        ctx.fillStyle = '#1e3a8a';
        ctx.fillRect(-16, -8, 32, 14);
        ctx.strokeRect(-16, -8, 32, 14);

        // Sifflet argenté autour du cou
        ctx.strokeStyle = '#cbd5e1';
        ctx.lineWidth = 2.4;
        ctx.beginPath();
        ctx.moveTo(-10, -6);
        ctx.lineTo(0, 14);
        ctx.lineTo(10, -6);
        ctx.stroke();
        ctx.fillStyle = '#e2e8f0';
        ctx.strokeStyle = '#0f172a';
        ctx.lineWidth = 2;
        ctx.beginPath();
        ctx.roundRect(-7, 11, 14, 9, 3);
        ctx.fill();
        ctx.stroke();

        // Ballon rouge tenu prêt à lancer sur le côté droit
        ctx.fillStyle = '#ef4444';
        ctx.strokeStyle = '#0f172a';
        ctx.lineWidth = 2.4;
        ctx.beginPath();
        ctx.arc(32, 12, 13, 0, Math.PI * 2);
        ctx.fill();
        ctx.stroke();
        ctx.fillStyle = 'rgba(255,255,255,0.45)';
        ctx.beginPath();
        ctx.arc(28, 8, 4, 0, Math.PI * 2);
        ctx.fill();

        // Tête & bandeau de sport rouge
        ctx.fillStyle = isHit ? '#bae6fd' : '#fdba74';
        ctx.strokeStyle = '#0f172a';
        ctx.lineWidth = 3;
        ctx.beginPath();
        ctx.arc(0, -26, 20, 0, Math.PI * 2);
        ctx.fill();
        ctx.stroke();

        ctx.fillStyle = '#1e3a8a';
        ctx.fillRect(-20, -40, 40, 9);
        ctx.strokeRect(-20, -40, 40, 9);
        ctx.fillStyle = '#facc15';
        ctx.fillRect(-6, -38, 12, 5);

        drawEnemyEyes(ctx, -8, -26, 8, -26, 5.2, 'boss', phase);

        // Bouche qui crie les consignes
        ctx.fillStyle = '#7f1d1d';
        ctx.beginPath();
        ctx.ellipse(0, -14, 7, 4.5, 0, 0, Math.PI * 2);
        ctx.fill();

        ctx.restore();
    }
};

function drawGymProjectile(ctx, ent, centerX, centerY, w, h) {
    ctx.save();
    ctx.translate(centerX, centerY);
    ctx.rotate(ent.angle || 0);
    ctx.scale(w / 100, h / 100);

    if (ent.type === 'thrown_basketball' || ent.type === 'ground_basketball') {
        // Ballon de basketball orange du joueur
        ctx.fillStyle = '#f97316';
        ctx.strokeStyle = '#0f172a';
        ctx.lineWidth = 3.4;
        ctx.beginPath();
        ctx.arc(0, 0, 34, 0, Math.PI * 2);
        ctx.fill();
        ctx.stroke();

        ctx.strokeStyle = '#431407';
        ctx.lineWidth = 2.6;
        ctx.beginPath();
        ctx.moveTo(-33, 0); ctx.lineTo(33, 0);
        ctx.moveTo(0, -33); ctx.lineTo(0, 33);
        ctx.stroke();

        ctx.beginPath();
        ctx.arc(-22, 0, 22, -0.95, 0.95);
        ctx.stroke();
        ctx.beginPath();
        ctx.arc(22, 0, 22, Math.PI - 0.95, Math.PI + 0.95);
        ctx.stroke();

        ctx.fillStyle = 'rgba(255,255,255,0.40)';
        ctx.beginPath();
        ctx.arc(-11, -12, 8, 0, Math.PI * 2);
        ctx.fill();
    } else {
        // Ballon rebondissant du Prof d'Éduc / Ballon-chasseur
        const isBossBounce = ent.type === 'gym_bounce_ball';
        ctx.fillStyle = isBossBounce ? '#dc2626' : '#f43f5e';
        ctx.strokeStyle = isBossBounce ? '#fde047' : '#0f172a';
        ctx.lineWidth = 3.6;
        ctx.beginPath();
        ctx.arc(0, 0, 32, 0, Math.PI * 2);
        ctx.fill();
        ctx.stroke();

        // Motif étoile / cercle brillant
        ctx.fillStyle = 'rgba(255, 255, 255, 0.45)';
        ctx.beginPath();
        ctx.arc(-10, -10, 9, 0, Math.PI * 2);
        ctx.fill();

        ctx.strokeStyle = 'rgba(15, 23, 42, 0.45)';
        ctx.lineWidth = 2.4;
        ctx.beginPath();
        ctx.arc(0, 0, 20, 0.3, 2.5);
        ctx.stroke();
    }

    ctx.restore();
}

if (LEVELS[2]) {
    LEVELS[2].spriteDrawers = GYM_SPRITE_DRAWERS;
}
