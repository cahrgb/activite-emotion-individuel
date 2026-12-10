/***********************************************************************
 * DESSIN DU FUSIL À EAU (HYDRO-BLASTER MK-II) AVEC JAUGE & ÉBULLITION
 ***********************************************************************/
function drawWaterGunHUD(w, h) {
    const p = gameState.player;
    const heat = gameState.overheat;
    const heatRatio = Math.max(0, Math.min(1, heat / 100));
    const isBoiling = gameState.isBoilingLocked || heat >= 100;
    const nowMs = performance.now();

    // Animation de marche + recul du tir + tremblement si l'eau bout
    const bobX = Math.cos(p.walkBob * 0.5) * 7 + (isBoiling ? (Math.random() - 0.5) * 6.5 : 0);
    const bobY = Math.abs(Math.sin(p.walkBob)) * 6 + (p.shootAnim * 13) + (isBoiling ? (Math.random() - 0.5) * 5.5 : 0);

    const gunCenterX = w * 0.5 + bobX;
    const gunBottomY = h + bobY + 8 + (p.jumpZ || 0) * 28;

    // Palette dynamique selon la température
    let waterTop = '#67e8f9';
    let waterBot = '#0284c7';
    let accentColor = '#22d3ee';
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

    // 1. Jet d'eau pressurisé & cône d'éclaboussure vers le viseur lors du tir
    if (p.shootAnim > 0.15 && !isBoiling) {
        const jetAlpha = Math.min(1, p.shootAnim * 1.1);
        const nozzleY = gunBottomY - 154;
        const aimX = w * 0.5;
        const aimY = h * 0.50;

        const coneGrad = ctx.createLinearGradient(gunCenterX, nozzleY, aimX, aimY);
        coneGrad.addColorStop(0, `rgba(103, 232, 249, ${(jetAlpha * 0.58).toFixed(2)})`);
        coneGrad.addColorStop(0.55, `rgba(34, 211, 238, ${(jetAlpha * 0.34).toFixed(2)})`);
        coneGrad.addColorStop(1, 'rgba(224, 242, 254, 0)');

        ctx.fillStyle = coneGrad;
        ctx.beginPath();
        ctx.moveTo(gunCenterX - 7, nozzleY);
        ctx.lineTo(aimX - 24, aimY);
        ctx.lineTo(aimX + 24, aimY);
        ctx.lineTo(gunCenterX + 7, nozzleY);
        ctx.closePath();
        ctx.fill();

        ctx.strokeStyle = `rgba(224, 242, 254, ${(jetAlpha * 0.78).toFixed(2)})`;
        ctx.lineWidth = 4.5 * p.shootAnim;
        ctx.beginPath();
        ctx.moveTo(gunCenterX, nozzleY);
        ctx.lineTo(aimX + (Math.random() - 0.5) * 4, aimY + 8);
        ctx.stroke();

        // Anneau d'éclaboussure à la bouche du canon
        ctx.strokeStyle = `rgba(165, 243, 252, ${(jetAlpha * 0.72).toFixed(2)})`;
        ctx.lineWidth = 2.2;
        ctx.beginPath();
        ctx.ellipse(gunCenterX, nozzleY - 3, 16 + (1 - p.shootAnim) * 10, 6, 0, 0, Math.PI * 2);
        ctx.stroke();
    }

    // 2. Particules de tir d'eau et vapeur brûlante
    for (let i = gameState.waterParticles.length - 1; i >= 0; i--) {
        const pt = gameState.waterParticles[i];
        pt.x += pt.vx;
        pt.y += pt.vy;
        pt.alpha -= pt.isSteam ? 0.032 : 0.045;

        if (pt.alpha <= 0) {
            gameState.waterParticles.splice(i, 1);
            continue;
        }

        ctx.beginPath();
        if (pt.isSteam) {
            ctx.fillStyle = `rgba(248, 250, 252, ${(pt.alpha * 0.60).toFixed(2)})`;
            ctx.arc(pt.x, pt.y, pt.size * 1.35, 0, Math.PI * 2);
            ctx.fill();
        } else {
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
            x: fromSide ? gunCenterX + sideDir * 30 : gunCenterX + (Math.random() - 0.5) * 18,
            y: fromSide ? gunBottomY - 128 : gunBottomY - 152,
            vx: fromSide ? sideDir * (1.1 + Math.random() * 1.4) : (Math.random() - 0.5) * 1.4,
            vy: -1.4 - Math.random() * 2.2,
            size: 5 + Math.random() * 6,
            alpha: 0.72,
            isSteam: true
        });
    }

    // 3. Mains gantées style DOOM tenant les poignées avant gauche/droite
    ctx.strokeStyle = '#0f172a';
    ctx.lineWidth = 2.6;
    [-1, 1].forEach((side) => {
        ctx.save();
        ctx.translate(gunCenterX + side * 86, gunBottomY - 16);
        ctx.rotate(side * -0.18);
        ctx.fillStyle = '#334155';
        ctx.beginPath();
        ctx.roundRect(-14, -18, 28, 34, 9);
        ctx.fill();
        ctx.stroke();

        // Renfort dorsal du gant + doigts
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

    // 4. Buse de sortie sculptée + collier d'évents thermiques
    // Pointe orange vif / rouge ébullition
    const nozzleTipGrad = ctx.createLinearGradient(gunCenterX - 18, 0, gunCenterX + 18, 0);
    nozzleTipGrad.addColorStop(0, isBoiling ? '#b91c1c' : '#c2410c');
    nozzleTipGrad.addColorStop(0.45, isBoiling ? '#f87171' : '#fb923c');
    nozzleTipGrad.addColorStop(1, isBoiling ? '#991b1b' : '#9a3412');
    ctx.fillStyle = nozzleTipGrad;
    ctx.strokeStyle = '#0f172a';
    ctx.lineWidth = 2.6;
    ctx.beginPath();
    ctx.roundRect(gunCenterX - 17, gunBottomY - 158, 34, 18, 5);
    ctx.fill();
    ctx.stroke();

    // Orifice du canon (lueur cyan ou alarme rouge)
    ctx.fillStyle = '#0f172a';
    ctx.beginPath();
    ctx.ellipse(gunCenterX, gunBottomY - 156, 10, 4.5, 0, 0, Math.PI * 2);
    ctx.fill();
    ctx.fillStyle = isBoiling ? '#ef4444' : (p.shootAnim > 0.2 ? '#e0f2fe' : '#22d3ee');
    ctx.beginPath();
    ctx.ellipse(gunCenterX, gunBottomY - 156, 6.2, 2.6, 0, 0, Math.PI * 2);
    ctx.fill();

    // Collier de refroidissement métallique avec 3 fentes lumineuses par côté
    const collarGrad = ctx.createLinearGradient(gunCenterX - 28, 0, gunCenterX + 28, 0);
    collarGrad.addColorStop(0, '#1e293b');
    collarGrad.addColorStop(0.5, '#64748b');
    collarGrad.addColorStop(1, '#1e293b');
    ctx.fillStyle = collarGrad;
    ctx.strokeStyle = '#0f172a';
    ctx.lineWidth = 2.5;
    ctx.beginPath();
    ctx.moveTo(gunCenterX - 24, gunBottomY - 142);
    ctx.lineTo(gunCenterX + 24, gunBottomY - 142);
    ctx.lineTo(gunCenterX + 34, gunBottomY - 118);
    ctx.lineTo(gunCenterX - 34, gunBottomY - 118);
    ctx.closePath();
    ctx.fill();
    ctx.stroke();

    // Fentes d'aération latérales qui brillent selon la chaleur
    [-1, 1].forEach((side) => {
        for (let v = 0; v < 3; v++) {
            const vx = gunCenterX + side * (16 + v * 3);
            const vy = gunBottomY - 137 + v * 6;
            ctx.fillStyle = ventGlow;
            ctx.strokeStyle = '#0f172a';
            ctx.lineWidth = 1.1;
            ctx.beginPath();
            ctx.roundRect(vx - 5, vy, 10, 3.6, 1.5);
            ctx.fill();
            ctx.stroke();
        }
    });

    // 5. Tubes pressurisés latéraux gauche & droit (reliant le réservoir au canon)
    [-1, 1].forEach((side) => {
        ctx.strokeStyle = '#0f172a';
        ctx.lineWidth = 10;
        ctx.beginPath();
        ctx.moveTo(gunCenterX + side * 44, gunBottomY - 104);
        ctx.quadraticCurveTo(gunCenterX + side * 72, gunBottomY - 72, gunCenterX + side * 66, gunBottomY - 26);
        ctx.stroke();

        ctx.strokeStyle = waterBot;
        ctx.lineWidth = 5.5;
        ctx.beginPath();
        ctx.moveTo(gunCenterX + side * 44, gunBottomY - 104);
        ctx.quadraticCurveTo(gunCenterX + side * 72, gunBottomY - 72, gunCenterX + side * 66, gunBottomY - 26);
        ctx.stroke();

        // Reflet sur la vitre du tube
        ctx.strokeStyle = 'rgba(255, 255, 255, 0.48)';
        ctx.lineWidth = 1.6;
        ctx.beginPath();
        ctx.moveTo(gunCenterX + side * 46, gunBottomY - 100);
        ctx.quadraticCurveTo(gunCenterX + side * 69, gunBottomY - 72, gunCenterX + side * 64, gunBottomY - 30);
        ctx.stroke();
    });

    // 6. Châssis principal biseauté style DOOM + rails stabilisateurs
    const bodyGrad = ctx.createLinearGradient(gunCenterX - 88, 0, gunCenterX + 88, 0);
    bodyGrad.addColorStop(0, '#1e293b');
    bodyGrad.addColorStop(0.25, '#475569');
    bodyGrad.addColorStop(0.5, '#64748b');
    bodyGrad.addColorStop(0.75, '#334155');
    bodyGrad.addColorStop(1, '#0f172a');

    ctx.fillStyle = bodyGrad;
    ctx.strokeStyle = '#0f172a';
    ctx.lineWidth = 2.8;
    ctx.beginPath();
    ctx.moveTo(gunCenterX - 84, gunBottomY);
    ctx.lineTo(gunCenterX - 66, gunBottomY - 62);
    ctx.lineTo(gunCenterX - 46, gunBottomY - 120);
    ctx.lineTo(gunCenterX + 46, gunBottomY - 120);
    ctx.lineTo(gunCenterX + 66, gunBottomY - 62);
    ctx.lineTo(gunCenterX + 84, gunBottomY);
    ctx.closePath();
    ctx.fill();
    ctx.stroke();

    // Rails stabilisateurs latéraux luminescents
    [-1, 1].forEach((side) => {
        ctx.fillStyle = accentColor;
        ctx.strokeStyle = '#0f172a';
        ctx.lineWidth = 1.6;
        ctx.beginPath();
        ctx.moveTo(gunCenterX + side * 52, gunBottomY - 110);
        ctx.lineTo(gunCenterX + side * 58, gunBottomY - 110);
        ctx.lineTo(gunCenterX + side * 74, gunBottomY - 58);
        ctx.lineTo(gunCenterX + side * 68, gunBottomY - 58);
        ctx.closePath();
        ctx.fill();
        ctx.stroke();
    });

    // Rivets d'armure sur les épaules du châssis
    ctx.fillStyle = '#94a3b8';
    [
        [gunCenterX - 40, gunBottomY - 112],
        [gunCenterX + 40, gunBottomY - 112],
        [gunCenterX - 72, gunBottomY - 14],
        [gunCenterX + 72, gunBottomY - 14]
    ].forEach(([rx, ry]) => {
        ctx.beginPath();
        ctx.arc(rx, ry, 2.2, 0, Math.PI * 2);
        ctx.fill();
    });

    // 7. GRAND RÉSERVOIR CYLINDRIQUE TRANSPARENT AU CENTRE
    const tankX = gunCenterX - 42;
    const tankY = gunBottomY - 106;
    const tankW = 84;
    const tankH = 62;

    // Fond sombre du réservoir
    ctx.fillStyle = 'rgba(9, 15, 28, 0.92)';
    ctx.beginPath();
    ctx.roundRect(tankX, tankY, tankW, tankH, 9);
    ctx.fill();

    // Vagues dynamiques (double couche + écume) + bulles d'ébullition
    const waveAmp = isBoiling ? 5.5 : (heat >= 60 ? 3.2 : 1.6);
    const waveSpeed = isBoiling ? 0.025 : 0.008;
    const wt = nowMs * waveSpeed;

    ctx.save();
    ctx.beginPath();
    ctx.roundRect(tankX + 3, tankY + 3, tankW - 6, tankH - 6, 7);
    ctx.clip();

    // Couche arrière plus sombre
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

    // Couche principale avec dégradé thermique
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

    // Ligne d'écume brillante sur la crête de la vague
    ctx.strokeStyle = 'rgba(255, 255, 255, 0.72)';
    ctx.lineWidth = 1.6;
    ctx.beginPath();
    for (let wx = 0; wx <= tankW; wx += 5) {
        const wy = tankY + 14 + Math.sin(wt + wx * 0.16) * waveAmp;
        if (wx === 0) ctx.moveTo(tankX + wx, wy);
        else ctx.lineTo(tankX + wx, wy);
    }
    ctx.stroke();

    // Bulles d'ébullition dans l'eau
    const activeBubblesCount = isBoiling ? 18 : Math.max(3, Math.floor(heatRatio * 14));
    ctx.fillStyle = isBoiling ? 'rgba(254, 240, 138, 0.92)' : 'rgba(255, 255, 255, 0.68)';
    for (let i = 0; i < activeBubblesCount; i++) {
        const b = gameState.steamBubbles[i];
        b.y -= b.speed * (isBoiling ? 0.055 : 0.018);
        if (b.y < 0.12) {
            b.y = 0.94;
            b.x = 0.12 + Math.random() * 0.76;
        }
        const bx = tankX + b.x * tankW;
        const by = tankY + b.y * tankH;
        ctx.beginPath();
        ctx.arc(bx, by, b.r * (isBoiling ? 1.25 : 0.72), 0, Math.PI * 2);
        ctx.fill();
    }

    // Graduations volumétriques discrètes à droite du verre
    ctx.strokeStyle = 'rgba(226, 232, 240, 0.45)';
    ctx.lineWidth = 1.2;
    for (let m = 1; m <= 4; m++) {
        const my = tankY + m * 12;
        ctx.beginPath();
        ctx.moveTo(tankX + tankW - 11, my);
        ctx.lineTo(tankX + tankW - 4, my);
        ctx.stroke();
    }

    // Reflets spéculaires du cylindre de verre
    ctx.fillStyle = 'rgba(255, 255, 255, 0.24)';
    ctx.beginPath();
    ctx.roundRect(tankX + 8, tankY + 6, 9, tankH - 12, 4);
    ctx.fill();
    ctx.fillStyle = 'rgba(255, 255, 255, 0.14)';
    ctx.beginPath();
    ctx.roundRect(tankX + 20, tankY + 8, 3, tankH - 16, 1.5);
    ctx.fill();

    ctx.restore();

    // Contour du verre + bouchons métalliques haut/bas
    ctx.strokeStyle = isBoiling ? '#ef4444' : '#38bdf8';
    ctx.lineWidth = 2.6;
    ctx.beginPath();
    ctx.roundRect(tankX, tankY, tankW, tankH, 9);
    ctx.stroke();

    ctx.fillStyle = '#334155';
    ctx.strokeStyle = '#0f172a';
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.roundRect(tankX - 3, tankY - 4, tankW + 6, 8, 3);
    ctx.fill();
    ctx.stroke();
    ctx.beginPath();
    ctx.roundRect(tankX - 3, tankY + tankH - 4, tankW + 6, 8, 3);
    ctx.fill();
    ctx.stroke();

    // 8. MINI MANOMÈTRE ANALOGIQUE DE PRESSION SUR L'ÉPAULE DROITE
    const gx = gunCenterX + 60;
    const gy = gunBottomY - 78;
    const gr = 16;
    ctx.fillStyle = '#1e293b';
    ctx.strokeStyle = '#0f172a';
    ctx.lineWidth = 2.4;
    ctx.beginPath();
    ctx.arc(gx, gy, gr, 0, Math.PI * 2);
    ctx.fill();
    ctx.stroke();

    ctx.fillStyle = '#090d16';
    ctx.beginPath();
    ctx.arc(gx, gy, gr - 3.2, 0, Math.PI * 2);
    ctx.fill();

    // Zones vert / jaune / rouge sur le cadran
    const gaugeZones = [
        { a0: Math.PI * 0.78, a1: Math.PI * 1.25, col: '#22d3ee' },
        { a0: Math.PI * 1.25, a1: Math.PI * 1.72, col: '#facc15' },
        { a0: Math.PI * 1.72, a1: Math.PI * 2.22, col: '#ef4444' }
    ];
    gaugeZones.forEach(({ a0, a1, col }) => {
        ctx.strokeStyle = col;
        ctx.lineWidth = 2.6;
        ctx.beginPath();
        ctx.arc(gx, gy, gr - 5.5, a0, a1);
        ctx.stroke();
    });

    // Aiguille du manomètre (tremble quand l'eau bout)
    const needleJitter = isBoiling ? Math.sin(nowMs * 0.08) * 0.14 : 0;
    const needleAngle = Math.PI * 0.78 + heatRatio * (Math.PI * 1.44) + needleJitter;
    ctx.strokeStyle = '#f8fafc';
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.moveTo(gx, gy);
    ctx.lineTo(gx + Math.cos(needleAngle) * (gr - 5), gy + Math.sin(needleAngle) * (gr - 5));
    ctx.stroke();
    ctx.fillStyle = '#f59e0b';
    ctx.beginPath();
    ctx.arc(gx, gy, 2.6, 0, Math.PI * 2);
    ctx.fill();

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

    ctx.font = 'bold 10.5px monospace';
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

    // Barre de chauffe à 8 segments LED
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

    // 10. HITMARKER CYAN AU CENTRE DU RÉTICULE LORS D'UN IMPACT
    if (gameState.hitmarkerTimer > 0) {
        const alpha = Math.min(1, gameState.hitmarkerTimer / 0.14);
        const cx = canvas.width * 0.5;
        const cy = canvas.height * 0.5;
        const inner = 6;
        const outer = 13;
        ctx.save();
        ctx.strokeStyle = `rgba(34, 211, 238, ${alpha.toFixed(2)})`;
        ctx.lineWidth = 2.6;
        ctx.lineCap = 'round';
        ctx.beginPath();
        ctx.moveTo(cx - outer, cy - outer); ctx.lineTo(cx - inner, cy - inner);
        ctx.moveTo(cx + outer, cy - outer); ctx.lineTo(cx + inner, cy - inner);
        ctx.moveTo(cx - outer, cy + outer); ctx.lineTo(cx - inner, cy + inner);
        ctx.moveTo(cx + outer, cy + outer); ctx.lineTo(cx + inner, cy + inner);
        ctx.stroke();
        ctx.restore();
    }

    ctx.restore();
}
