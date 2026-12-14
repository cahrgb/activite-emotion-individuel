function lerpHexColor(hexA, hexB, t) {
    const a = parseInt(hexA.slice(1), 16);
    const b = parseInt(hexB.slice(1), 16);
    const r = Math.round(((a >> 16) & 255) * (1 - t) + ((b >> 16) & 255) * t);
    const g = Math.round(((a >> 8) & 255) * (1 - t) + ((b >> 8) & 255) * t);
    const bl = Math.round((a & 255) * (1 - t) + (b & 255) * t);
    return `rgb(${r}, ${g}, ${bl})`;
}

function clipNearSegment(ax, ay, atx, aty, bx, by, btx, bty, nearZ) {
    if (aty < nearZ && bty < nearZ) return null;
    let p1x = atx, p1y = aty, p2x = btx, p2y = bty;
    if (aty < nearZ) {
        const t = (nearZ - aty) / (bty - aty);
        p1x = atx + t * (btx - atx);
        p1y = nearZ;
    } else if (bty < nearZ) {
        const t = (nearZ - aty) / (bty - aty);
        p2x = atx + t * (btx - atx);
        p2y = nearZ;
    }
    return [p1x, p1y, p2x, p2y];
}

function getRenderCamera() {
    if (gameState.bossIntro && gameState.bossIntro.active) {
        return gameState.bossIntro.cam;
    }
    return gameState.player;
}

function getPlayerEyeZ() {
    if (gameState.bossIntro && gameState.bossIntro.active) {
        return gameState.bossIntro.cam.eyeZ ?? 0.5;
    }
    if (gameState.activeLevelId === 0 && gameState.morningIntro) {
        const mi = gameState.morningIntro;
        if (mi.busRideActive || !mi.checkinDone) {
            return 0.46 + (mi.busRideBob || 0);
        }
        const standT = Math.max(0, Math.min(1, mi.standUpProgress ?? 1));
        const baseZ = 0.46 + 0.04 * standT;
        const p = gameState.player;
        const inBus = p && p.x > 17.10 && p.x < 18.32 && p.y > 6.70 && p.y < 10.00;
        const jumpOff = inBus ? Math.min(0.28, p.jumpZ || 0) : (p.jumpZ || 0);
        return baseZ + jumpOff;
    }
    return 0.5 + (gameState.player.jumpZ || 0);
}

function getCurrentPitchOffset() {
    if (gameState.bossIntro && gameState.bossIntro.active) {
        return gameState.bossIntro.cam.pitchOffset || 0;
    }
    const p = gameState.player;
    const h = canvas.height;
    const isKnocked = gameState.knockdownTimer > 0;
    const dropT = isKnocked ? Math.min(1, gameState.knockdownTimer / 0.28) : 0;
    const swingBob = gameState.swingState.onSwing ? Math.sin(gameState.swingState.swingPhase) * 16 : 0;
    const walkBobY = (p.jumpZ || 0) > 0.001 ? 0 : Math.sin(p.walkBob) * 5;
    const jumpLiftY = (p.jumpZ || 0) * 34;
    const cannonKick = (gameState.cannonShakeTimer || 0) > 0
        ? Math.sin((gameState.cannonShakeTimer / 0.24) * Math.PI) * 11
        : 0;
    return walkBobY + swingBob + jumpLiftY + cannonKick - dropT * (h * 0.14);
}

function drawWorldSegment(x1, y1, x2, y2, z, strokeStyle, lineWidth = 1) {
    const w = canvas.width;
    const h = canvas.height;
    const p = getRenderCamera();
    const eyeZ = getPlayerEyeZ();
    const invDet = 1.0 / (p.planeX * p.dirY - p.dirX * p.planeY);
    const horizonY = h * 0.5 + getCurrentPitchOffset();

    const dx1 = x1 - p.x, dy1 = y1 - p.y;
    const dx2 = x2 - p.x, dy2 = y2 - p.y;
    const tx1 = invDet * (p.dirY * dx1 - p.dirX * dy1);
    const ty1 = invDet * (-p.planeY * dx1 + p.planeX * dy1);
    const tx2 = invDet * (p.dirY * dx2 - p.dirX * dy2);
    const ty2 = invDet * (-p.planeY * dx2 + p.planeX * dy2);

    const clipped = clipNearSegment(x1, y1, tx1, ty1, x2, y2, tx2, ty2, 0.12);
    if (!clipped) return;

    const [cx1, cy1, cx2, cy2] = clipped;
    const sx1 = (w * 0.5) * (1 + cx1 / cy1);
    const sy1 = horizonY + (eyeZ - z) * (h / cy1);
    const sx2 = (w * 0.5) * (1 + cx2 / cy2);
    const sy2 = horizonY + (eyeZ - z) * (h / cy2);

    ctx.save();
    ctx.strokeStyle = strokeStyle;
    ctx.lineWidth = lineWidth;
    ctx.beginPath();
    ctx.moveTo(sx1, sy1);
    ctx.lineTo(sx2, sy2);
    ctx.stroke();
    ctx.restore();
}

function drawWorldQuad(x1, y1, x2, y2, z, fillStyle, strokeStyle = null, lineWidth = 1.5) {
    const w = canvas.width;
    const h = canvas.height;
    const p = getRenderCamera();
    const eyeZ = getPlayerEyeZ();
    const invDet = 1.0 / (p.planeX * p.dirY - p.dirX * p.planeY);
    const horizonY = h * 0.5 + getCurrentPitchOffset();
    const nearZ = 0.12;

    const corners = [
        [x1, y1],
        [x1, y2],
        [x2, y2],
        [x2, y1]
    ].map(([wx, wy]) => {
        const dx = wx - p.x;
        const dy = wy - p.y;
        return {
            tx: invDet * (p.dirY * dx - p.dirX * dy),
            ty: invDet * (-p.planeY * dx + p.planeX * dy)
        };
    });

    if (corners.every(c => c.ty < nearZ)) return;

    const poly = [];
    for (let i = 0; i < corners.length; i++) {
        const A = corners[i];
        const B = corners[(i + 1) % corners.length];
        const aIn = A.ty >= nearZ;
        const bIn = B.ty >= nearZ;
        if (aIn && bIn) {
            poly.push(B);
        } else if (aIn && !bIn) {
            const t = (nearZ - A.ty) / (B.ty - A.ty);
            poly.push({ tx: A.tx + t * (B.tx - A.tx), ty: nearZ });
        } else if (!aIn && bIn) {
            const t = (nearZ - A.ty) / (B.ty - A.ty);
            poly.push({ tx: A.tx + t * (B.tx - A.tx), ty: nearZ });
            poly.push(B);
        }
    }

    if (poly.length < 3) return;

    ctx.save();
    ctx.beginPath();
    poly.forEach((pt, idx) => {
        const sx = (w * 0.5) * (1 + pt.tx / pt.ty);
        const sy = horizonY + (eyeZ - z) * (h / pt.ty);
        if (idx === 0) ctx.moveTo(sx, sy);
        else ctx.lineTo(sx, sy);
    });
    ctx.closePath();
    if (fillStyle) {
        ctx.fillStyle = fillStyle;
        ctx.fill();
    }
    if (strokeStyle) {
        ctx.strokeStyle = strokeStyle;
        ctx.lineWidth = lineWidth;
        ctx.stroke();
    }
    ctx.restore();
}

function drawDoorSlice(x, sl, w, h, horizonY, eyeZ, stripWidth, wallTextures) {
    const lineHeight = h / sl.dist;
    const rawStart = horizonY - (1.0 - eyeZ) * lineHeight;
    const rawEnd = horizonY + eyeZ * lineHeight;
    const drawStart = Math.max(0, Math.floor(rawStart));
    const drawEnd = Math.min(h, Math.ceil(rawEnd));
    if (drawEnd <= drawStart || lineHeight <= 0.5) return;

    const srcY = Math.max(0, Math.min(TEX_SIZE - 0.01, ((drawStart - rawStart) / lineHeight) * TEX_SIZE));
    const srcH = Math.max(0.01, Math.min(TEX_SIZE - srcY, ((drawEnd - drawStart) / lineHeight) * TEX_SIZE));

    // 1. Linteau supérieur fixe (enseigne ÉCOLE côté extérieur, bandeau sobre côté intérieur)
    const transomId = sl.fromOutside ? (sl.cell === 13 ? 15 : 16) : 17;
    const transomTex = wallTextures[transomId];
    if (transomTex) {
        const transomTexX = Math.max(0, Math.min(TEX_SIZE - 1, Math.floor(sl.u * TEX_SIZE)));
        ctx.drawImage(transomTex, transomTexX, srcY, 1, srcH, x, drawStart, stripWidth, drawEnd - drawStart);
    }

    // 2. Vantail vitré coulissant (gauche = 13 glisse vers u=0, droit = 14 glisse vers u=1)
    const open = (gameState.morningIntro && gameState.morningIntro.doorOpen) || 0;
    const leafTex = wallTextures[sl.cell];
    if (!leafTex) return;

    if (sl.cell === 13 && sl.u <= 1 - open) {
        const leafTexX = Math.max(0, Math.min(TEX_SIZE - 1, Math.floor((sl.u + open) * TEX_SIZE)));
        ctx.drawImage(leafTex, leafTexX, srcY, 1, srcH, x, drawStart, stripWidth, drawEnd - drawStart);
    } else if (sl.cell === 14 && sl.u >= open) {
        const leafTexX = Math.max(0, Math.min(TEX_SIZE - 1, Math.floor((sl.u - open) * TEX_SIZE)));
        ctx.drawImage(leafTex, leafTexX, srcY, 1, srcH, x, drawStart, stripWidth, drawEnd - drawStart);
    }
}

function drawDeskSlice(x, slice, w, h, pitchOffset, stripWidth) {
    const deskCfg = getActiveDeskConfig();
    const cfg = slice.boxCfg || (deskCfg && deskCfg[slice.tile]);
    if (!cfg) return;

    const eyeZ = getPlayerEyeZ();
    const botZ = cfg.minZ || 0;
    const horizon = h * 0.5 + pitchOffset;
    const topBackY = horizon + (eyeZ - cfg.height) * (h / slice.dExit);
    const topFrontY = horizon + (eyeZ - cfg.height) * (h / slice.dEntry);
    const floorY = horizon + (eyeZ - botZ) * (h / slice.dEntry);
    const shade = Math.max(0.35, Math.min(1, 1.25 / (1 + slice.dEntry * 0.14)));

    // 1. Surface supérieure du bureau / capot / pupitre (uniquement visible si l'œil est au-dessus)
    if (!cfg.isThinPanel && eyeZ > cfg.height) {
        const topStart = Math.max(0, Math.floor(Math.min(topBackY, topFrontY)));
        const topEnd = Math.min(h, Math.ceil(Math.max(topBackY, topFrontY)));
        if (topEnd > topStart) {
            ctx.fillStyle = cfg.topColor;
            ctx.fillRect(x, topStart, stripWidth, topEnd - topStart);
            if (shade < 0.99) {
                ctx.fillStyle = `rgba(15, 12, 20, ${((1 - shade) * 0.65).toFixed(3)})`;
                ctx.fillRect(x, topStart, stripWidth, topEnd - topStart);
            }
        }

        // Bordures nettes du plateau
        ctx.fillStyle = cfg.rimColor;
        if (topFrontY >= 0 && topFrontY < h) {
            ctx.fillRect(x, Math.floor(topFrontY), stripWidth, 2);
        }
        if (slice.drawBackRim && topBackY >= 0 && topBackY < h) {
            ctx.fillRect(x, Math.floor(topBackY), stripWidth, 1);
        }
    } else if (cfg.rimColor && topFrontY >= 0 && topFrontY < h) {
        ctx.fillStyle = cfg.rimColor;
        ctx.fillRect(x, Math.floor(topFrontY), stripWidth, 2);
    }

    // 2. Face avant / latérale texturée du meuble ou véhicule
    const rawFaceStart = topFrontY;
    const rawFaceEnd = floorY;
    const faceHeight = rawFaceEnd - rawFaceStart;
    const faceDrawStart = Math.max(0, Math.floor(rawFaceStart));
    const faceDrawEnd = Math.min(h, Math.ceil(rawFaceEnd));
    const faceTex = (cfg.sideTextures && slice.faceKey && cfg.sideTextures[slice.faceKey]) || cfg.texture;

    if (faceDrawEnd > faceDrawStart && faceHeight > 0.5 && faceTex) {
        const texW = faceTex.width || TEX_SIZE;
        const texH = faceTex.height || TEX_SIZE;
        const texX = slice.u !== undefined
            ? Math.max(0, Math.min(texW - 1, Math.floor(slice.u * texW)))
            : Math.max(0, Math.min(texW - 1, slice.texX));
        const srcY = Math.max(0, Math.min(texH - 0.01, ((faceDrawStart - rawFaceStart) / faceHeight) * texH));
        const srcH = Math.max(0.01, Math.min(texH - srcY, ((faceDrawEnd - faceDrawStart) / faceHeight) * texH));
        ctx.drawImage(faceTex, texX, srcY, 1, srcH, x, faceDrawStart, stripWidth, faceDrawEnd - faceDrawStart);

        const faceShade = shade * (slice.side === 1 ? 0.88 : 1.0);
        if (faceShade < 0.99 && !faceTex.hasTransparency) {
            ctx.fillStyle = `rgba(15, 12, 20, ${(1 - faceShade).toFixed(3)})`;
            ctx.fillRect(x, faceDrawStart, stripWidth, faceDrawEnd - faceDrawStart);
        }
    }
}

/***********************************************************************
 * MOTEUR DE RENDU 3D RAYCASTER MULTI-NIVEAUX + SPRITES + FUSIL À EAU
 ***********************************************************************/
function drawKnockdownStarsOverlay(w, h) {
    const t = performance.now() * 0.004;
    ctx.save();
    for (let i = 0; i < 5; i++) {
        const angle = t * 2.2 + (i * Math.PI * 2) / 5;
        const sx = w * 0.5 + Math.cos(angle) * 78;
        const sy = h * 0.16 + Math.sin(angle) * 16;
        const scale = 0.8 + Math.sin(angle) * 0.25;
        ctx.save();
        ctx.translate(sx, sy);
        ctx.scale(scale, scale);
        ctx.fillStyle = '#fde047';
        ctx.strokeStyle = '#92400e';
        ctx.lineWidth = 2;
        ctx.beginPath();
        for (let pt = 0; pt < 10; pt++) {
            const r = pt % 2 === 0 ? 10 : 4.5;
            const a = (pt * Math.PI) / 5 - Math.PI * 0.5;
            if (pt === 0) ctx.moveTo(Math.cos(a) * r, Math.sin(a) * r);
            else ctx.lineTo(Math.cos(a) * r, Math.sin(a) * r);
        }
        ctx.closePath();
        ctx.fill();
        ctx.stroke();
        ctx.restore();
    }
    ctx.restore();
}

function drawBellWaveSegment3D(ctx, seg, w, h, horizonY, eyeZ, zBuffer, stripWidth, invDet, nowTime) {
    const p = getRenderCamera();
    const wave = seg.wave;

    const dx1 = seg.x1 - p.x, dy1 = seg.y1 - p.y;
    const dx2 = seg.x2 - p.x, dy2 = seg.y2 - p.y;
    const tx1 = invDet * (p.dirY * dx1 - p.dirX * dy1);
    const ty1 = invDet * (-p.planeY * dx1 + p.planeX * dy1);
    const tx2 = invDet * (p.dirY * dx2 - p.dirX * dy2);
    const ty2 = invDet * (-p.planeY * dx2 + p.planeX * dy2);

    const nearZ = 0.14;
    const clipped = clipNearSegment(seg.x1, seg.y1, tx1, ty1, seg.x2, seg.y2, tx2, ty2, nearZ);
    if (!clipped) return;

    const [cx1, cy1, cx2, cy2] = clipped;
    const sx1 = (w * 0.5) * (1 + cx1 / cy1);
    const sx2 = (w * 0.5) * (1 + cx2 / cy2);

    const minSx = Math.min(sx1, sx2);
    const maxSx = Math.max(sx1, sx2);
    if (maxSx < 0 || minSx > w) return;

    const zTop1 = wave.height * (0.88 + 0.12 * Math.sin(seg.a1 * 6 + nowTime * 10));
    const zTop2 = wave.height * (0.88 + 0.12 * Math.sin(seg.a2 * 6 + nowTime * 10));

    const botY1 = horizonY + eyeZ * (h / cy1);
    const botY2 = horizonY + eyeZ * (h / cy2);
    const topY1 = horizonY + (eyeZ - zTop1) * (h / cy1);
    const topY2 = horizonY + (eyeZ - zTop2) * (h / cy2);

    const startCol = Math.max(0, Math.floor(minSx / stripWidth) * stripWidth);
    const endCol = Math.min(w, Math.ceil(maxSx / stripWidth) * stripWidth);

    ctx.save();
    ctx.beginPath();
    let runStart = -1;
    let hasVisibleStrip = false;
    const spanX = sx2 - sx1;
    for (let sx = startCol; sx < endCol; sx += stripWidth) {
        const t = Math.abs(spanX) > 0.5 ? Math.max(0, Math.min(1, (sx + stripWidth * 0.5 - sx1) / spanX)) : 0.5;
        const invDepth = (1 / cy1) * (1 - t) + (1 / cy2) * t;
        const depthAtX = 1 / Math.max(1e-4, invDepth);
        if (depthAtX < zBuffer[sx]) {
            if (runStart < 0) runStart = sx;
            hasVisibleStrip = true;
        } else if (runStart >= 0) {
            ctx.rect(runStart, 0, sx - runStart, h);
            runStart = -1;
        }
    }
    if (runStart >= 0) {
        ctx.rect(runStart, 0, endCol - runStart, h);
    }
    if (!hasVisibleStrip) {
        ctx.restore();
        return;
    }

    ctx.clip();

    // Sillage lumineux au sol derrière la crête
    const trailR = Math.max(0.2, wave.radius - 0.35);
    const rx1 = wave.originX + Math.cos(seg.a1) * trailR - p.x;
    const ry1 = wave.originY + Math.sin(seg.a1) * trailR - p.y;
    const rx2 = wave.originX + Math.cos(seg.a2) * trailR - p.x;
    const ry2 = wave.originY + Math.sin(seg.a2) * trailR - p.y;
    const rtx1 = invDet * (p.dirY * rx1 - p.dirX * ry1);
    const rty1 = invDet * (-p.planeY * rx1 + p.planeX * ry1);
    const rtx2 = invDet * (p.dirY * rx2 - p.dirX * ry2);
    const rty2 = invDet * (-p.planeY * rx2 + p.planeX * ry2);
    const rClipped = clipNearSegment(0, 0, rtx1, rty1, 0, 0, rtx2, rty2, nearZ);

    if (rClipped) {
        const [rcx1, rcy1, rcx2, rcy2] = rClipped;
        const rsx1 = (w * 0.5) * (1 + rcx1 / rcy1);
        const rsx2 = (w * 0.5) * (1 + rcx2 / rcy2);
        const rsy1 = horizonY + (eyeZ - 0.01) * (h / rcy1);
        const rsy2 = horizonY + (eyeZ - 0.01) * (h / rcy2);

        ctx.fillStyle = wave.isHeavy ? 'rgba(239, 68, 68, 0.24)' : 'rgba(251, 191, 36, 0.22)';
        ctx.beginPath();
        ctx.moveTo(sx1, botY1);
        ctx.lineTo(sx2, botY2);
        ctx.lineTo(rsx2, rsy2);
        ctx.lineTo(rsx1, rsy1);
        ctx.closePath();
        ctx.fill();
    }

    // Ruban translucide de la vague
    const minTopY = Math.min(topY1, topY2);
    const maxBotY = Math.max(botY1, botY2);
    const grad = ctx.createLinearGradient(0, minTopY, 0, Math.max(minTopY + 1, maxBotY));
    if (wave.isHeavy) {
        grad.addColorStop(0, 'rgba(254, 240, 138, 0.92)');
        grad.addColorStop(0.35, 'rgba(239, 68, 68, 0.72)');
        grad.addColorStop(1, 'rgba(180, 83, 9, 0.28)');
    } else {
        grad.addColorStop(0, 'rgba(254, 249, 195, 0.88)');
        grad.addColorStop(0.4, 'rgba(245, 158, 11, 0.65)');
        grad.addColorStop(1, 'rgba(217, 119, 6, 0.22)');
    }

    ctx.fillStyle = grad;
    ctx.beginPath();
    ctx.moveTo(sx1, topY1);
    ctx.lineTo(sx2, topY2);
    ctx.lineTo(sx2, botY2);
    ctx.lineTo(sx1, botY1);
    ctx.closePath();
    ctx.fill();

    // Crête lumineuse
    ctx.strokeStyle = wave.isHeavy ? '#fde047' : '#fef9c3';
    ctx.lineWidth = wave.isHeavy ? 3.2 : 2.6;
    ctx.beginPath();
    ctx.moveTo(sx1, topY1);
    ctx.lineTo(sx2, topY2);
    ctx.stroke();

    ctx.restore();
}

function renderDoomScene() {
    const w = canvas.width;
    const h = canvas.height;
    const introActive = Boolean(gameState.bossIntro && gameState.bossIntro.active);
    const p = getRenderCamera();
    const lvl = getActiveLevel();
    const worldMap = getActiveMap();
    const wallTextures = getActiveWallTextures();
    ctx.imageSmoothingEnabled = false;

    const isKnocked = !introActive && gameState.knockdownTimer > 0;
    const dropT = isKnocked ? Math.min(1, gameState.knockdownTimer / 0.28) : 0;
    const pitchOffset = getCurrentPitchOffset();
    const horizonY = h * 0.5 + pitchOffset;
    const eyeZ = getPlayerEyeZ();
    const nowTime = performance.now() * 0.001;

    const heatRatio = gameState.overheat / 100;
    const heatTint = heatRatio > 0.65 ? Math.min(1, (heatRatio - 0.65) / 0.35) : 0;
    const blueProx = Math.max(0, Math.min(1, gameState.bossProximity || 0));

    ctx.save();
    if (isKnocked) {
        const tilt = 0.085 * (gameState.knockdownTiltDir || 1) * dropT;
        ctx.translate(w * 0.5, h * 0.5);
        ctx.rotate(tilt);
        ctx.scale(1.22, 1.22);
        ctx.translate(-w * 0.5, -h * 0.5);
    } else if (introActive && gameState.bossIntro.shakeTimer > 0) {
        ctx.translate(w * 0.5 + (p.shakeX || 0), h * 0.5 + (p.shakeY || 0));
        ctx.scale(1.03, 1.03);
        ctx.translate(-w * 0.5, -h * 0.5);
    } else if (!introActive && (gameState.cannonShakeTimer || 0) > 0) {
        const shakeRatio = Math.min(1, gameState.cannonShakeTimer / 0.24);
        const amp = shakeRatio * 7.5;
        const tMs = performance.now();
        const sx = Math.sin(tMs * 0.14) * amp;
        const sy = Math.cos(tMs * 0.17) * amp * 0.85;
        const zoom = 1 + shakeRatio * 0.032;
        ctx.translate(w * 0.5 + sx, h * 0.5 + sy);
        ctx.scale(zoom, zoom);
        ctx.translate(-w * 0.5, -h * 0.5);
    }

    // 1. Plafond / Ciel & Sol / Décors du niveau actif
    lvl.renderBackdrop(ctx, w, h, horizonY, heatTint, blueProx);
    lvl.renderFloorDecals(ctx, horizonY, heatTint, blueProx);

    // Buffer de profondeur (Z-Buffer) & tranches de mobilier mi-hauteur / portes coulissantes / boîtes 3D libres
    const zBuffer = new Float32Array(w);
    const stripWidth = 2;
    const columnDeskSlices = new Array(w);
    const columnDoorSlices = new Array(w);
    const hasDoorCheck = typeof lvl.isSlidingDoorTile === 'function';
    const extraBoxes = typeof lvl.getExtraBoxes === 'function' ? (lvl.getExtraBoxes() || []) : [];
    const extraDoors = typeof lvl.getExtraDoors === 'function' ? (lvl.getExtraDoors() || []) : [];

    // 2. Raycasting texturé des murs + collecte des pupitres/bureaux mi-hauteur & portes
    for (let x = 0; x < w; x += stripWidth) {
        const cameraX = 2 * x / w - 1;
        const rayDirX = p.dirX + p.planeX * cameraX;
        const rayDirY = p.dirY + p.planeY * cameraX;

        let mapX = Math.floor(p.x);
        let mapY = Math.floor(p.y);

        const deltaDistX = Math.abs(1 / (rayDirX || 1e-10));
        const deltaDistY = Math.abs(1 / (rayDirY || 1e-10));

        let stepX, stepY;
        let sideDistX, sideDistY;

        if (rayDirX < 0) {
            stepX = -1;
            sideDistX = (p.x - mapX) * deltaDistX;
        } else {
            stepX = 1;
            sideDistX = (mapX + 1.0 - p.x) * deltaDistX;
        }

        if (rayDirY < 0) {
            stepY = -1;
            sideDistY = (p.y - mapY) * deltaDistY;
        } else {
            stepY = 1;
            sideDistY = (mapY + 1.0 - p.y) * deltaDistY;
        }

        let hit = 0;
        let side = 0;
        let steps = 0;
        const colDeskHits = [];
        const colDoorHits = [];

        const tryRecordDoor = (mx, my, cellVal) => {
            if (!hasDoorCheck || !lvl.isSlidingDoorTile(cellVal) || Math.abs(rayDirX) < 1e-6) return false;
            const tDoor = (mx + 0.5 - p.x) / rayDirX;
            if (tDoor > 0.12) {
                const yAtDoor = p.y + tDoor * rayDirY;
                if (yAtDoor >= my && yAtDoor < my + 1) {
                    colDoorHits.push({
                        dist: tDoor,
                        cell: cellVal,
                        u: yAtDoor - my,
                        fromOutside: rayDirX < 0
                    });
                }
            }
            return true;
        };

        // Si le joueur est déjà dans la case de la porte, tester le plan de la porte devant lui
        if (hasDoorCheck && worldMap[mapX] && worldMap[mapX][mapY] !== undefined) {
            tryRecordDoor(mapX, mapY, worldMap[mapX][mapY]);
        }

        while (hit === 0 && steps < 48) {
            steps++;
            if (sideDistX < sideDistY) {
                sideDistX += deltaDistX;
                mapX += stepX;
                side = 0;
            } else {
                sideDistY += deltaDistY;
                mapY += stepY;
                side = 1;
            }

            const cell = worldMap[mapX] && worldMap[mapX][mapY];
            if (cell === undefined) break;

            if (tryRecordDoor(mapX, mapY, cell)) {
                continue;
            } else if (cell >= 20) {
                const deskCfg = getActiveDeskConfig();
                const curCfg = deskCfg && deskCfg[cell];
                const prevMx = side === 0 ? mapX - stepX : mapX;
                const prevMy = side === 1 ? mapY - stepY : mapY;
                const prevCell = worldMap[prevMx] && worldMap[prevMx][prevMy];
                const prevCfg = prevCell >= 20 && deskCfg ? deskCfg[prevCell] : null;
                if (curCfg && prevCfg && curCfg.group && curCfg.group === prevCfg.group) {
                    continue;
                }

                const dEntry = Math.max(0.08, side === 0 ? sideDistX - deltaDistX : sideDistY - deltaDistY);
                const dExit = Math.max(dEntry + 0.04, Math.min(sideDistX, sideDistY));

                let wallX = side === 0 ? p.y + dEntry * rayDirY : p.x + dEntry * rayDirX;
                wallX -= Math.floor(wallX);
                let texX = Math.max(0, Math.min(TEX_SIZE - 1, Math.floor(wallX * TEX_SIZE)));
                if ((side === 0 && rayDirX > 0) || (side === 1 && rayDirY < 0)) {
                    texX = TEX_SIZE - texX - 1;
                }

                const faceKey = side === 0
                    ? (rayDirX > 0 ? 'north' : 'south')
                    : (rayDirY > 0 ? 'west' : 'east');

                const nextIsX = sideDistX < sideDistY;
                const nextMx = nextIsX ? mapX + stepX : mapX;
                const nextMy = nextIsX ? mapY : mapY + stepY;
                const nextCell = worldMap[nextMx] && worldMap[nextMx][nextMy];

                colDeskHits.push({
                    mx: mapX,
                    my: mapY,
                    tile: cell,
                    dEntry,
                    dExit,
                    side,
                    faceKey,
                    texX,
                    drawBackRim: nextCell !== cell
                });
            } else if (cell > 0) {
                hit = cell;
            }
        }

        const perpWallDist = hit > 0
            ? Math.max(0.1, side === 0
                ? (mapX - p.x + (1 - stepX) / 2) / rayDirX
                : (mapY - p.y + (1 - stepY) / 2) / rayDirY)
            : 30;

        // Intersection exacte avec les boîtes 3D à proportions libres (ex: autobus, cadres de portes)
        if (extraBoxes.length > 0) {
            const invX = Math.abs(rayDirX) > 1e-8 ? 1 / rayDirX : 1e12;
            const invY = Math.abs(rayDirY) > 1e-8 ? 1 / rayDirY : 1e12;
            for (let bi = 0; bi < extraBoxes.length; bi++) {
                const box = extraBoxes[bi];
                if (box.noRender) continue;
                let tMinX = (box.minX - p.x) * invX;
                let tMaxX = (box.maxX - p.x) * invX;
                let faceX = 'north';
                if (tMinX > tMaxX) {
                    const tmp = tMinX; tMinX = tMaxX; tMaxX = tmp;
                    faceX = 'south';
                }
                let tMinY = (box.minY - p.y) * invY;
                let tMaxY = (box.maxY - p.y) * invY;
                let faceY = 'west';
                if (tMinY > tMaxY) {
                    const tmp = tMinY; tMinY = tMaxY; tMaxY = tmp;
                    faceY = 'east';
                }
                const tEntry = Math.max(tMinX, tMinY);
                const tExit = Math.min(tMaxX, tMaxY);
                if (tExit > 0.06 && tEntry < tExit && tEntry < perpWallDist) {
                    const dEntry = Math.max(0.06, tEntry);
                    const dExit = Math.max(dEntry + 0.04, tExit);
                    const hitSide = tMinX > tMinY ? 0 : 1;
                    const faceKey = hitSide === 0 ? faceX : faceY;
                    let u;
                    if (hitSide === 0) {
                        const hitY = p.y + dEntry * rayDirY;
                        u = (hitY - box.minY) / (box.maxY - box.minY);
                        if (faceKey === 'north') u = 1 - u;
                    } else {
                        const hitX = p.x + dEntry * rayDirX;
                        u = (hitX - box.minX) / (box.maxX - box.minX);
                        if (faceKey === 'east') u = 1 - u;
                    }
                    colDeskHits.push({
                        dEntry,
                        dExit,
                        side: hitSide,
                        faceKey,
                        u: Math.max(0, Math.min(0.9999, u)),
                        boxCfg: box,
                        drawBackRim: true
                    });
                }
            }
        }

        // Intersection exacte avec les vraies portes battantes 3D sur charnières
        if (extraDoors.length > 0) {
            for (let di = 0; di < extraDoors.length; di++) {
                const door = extraDoors[di];
                const sx = door.x2 - door.x1;
                const sy = door.y2 - door.y1;
                const det = rayDirX * sy - rayDirY * sx;
                if (Math.abs(det) > 1e-6) {
                    const dx = door.x1 - p.x;
                    const dy = door.y1 - p.y;
                    const t = (dx * sy - dy * sx) / det;
                    const u = (dx * rayDirY - dy * rayDirX) / det;
                    if (t > 0.06 && t < perpWallDist && u >= 0 && u <= 1) {
                        const isFront = det < 0;
                        const tex = isFront ? door.frontTex : (door.backTex || door.frontTex);
                        colDeskHits.push({
                            dEntry: t,
                            dExit: t + 0.02,
                            side: door.shadeSide ? 1 : 0,
                            u: Math.max(0, Math.min(0.9999, u)),
                            boxCfg: {
                                minZ: door.minZ || 0,
                                height: door.height,
                                texture: tex,
                                rimColor: door.rimColor || null,
                                isThinPanel: true
                            },
                            drawBackRim: false
                        });
                    }
                }
            }
        }

        if (colDeskHits.length > 1) {
            colDeskHits.sort((a, b) => a.dEntry - b.dEntry);
        }

        zBuffer[x] = perpWallDist;
        if (x + 1 < w) zBuffer[x + 1] = perpWallDist;
        columnDeskSlices[x] = colDeskHits;
        columnDoorSlices[x] = colDoorHits;

        if (hit > 0) {
            const lineHeight = h / perpWallDist;
            const rawStart = horizonY - (1.0 - eyeZ) * lineHeight;
            const rawEnd = horizonY + eyeZ * lineHeight;
            const drawStart = Math.max(0, Math.floor(rawStart));
            const drawEnd = Math.min(h, Math.ceil(rawEnd));

            let wallX = side === 0 ? p.y + perpWallDist * rayDirY : p.x + perpWallDist * rayDirX;
            wallX -= Math.floor(wallX);
            let texX = Math.max(0, Math.min(TEX_SIZE - 1, Math.floor(wallX * TEX_SIZE)));
            if ((side === 0 && rayDirX > 0) || (side === 1 && rayDirY < 0)) {
                texX = TEX_SIZE - texX - 1;
            }

            const tex = wallTextures[hit] || wallTextures[1];
            if (drawEnd > drawStart && lineHeight > 0.5) {
                const srcY = Math.max(0, Math.min(TEX_SIZE - 0.01, ((drawStart - rawStart) / lineHeight) * TEX_SIZE));
                const srcH = Math.max(0.01, Math.min(TEX_SIZE - srcY, ((drawEnd - drawStart) / lineHeight) * TEX_SIZE));
                ctx.drawImage(tex, texX, srcY, 1, srcH, x, drawStart, stripWidth, drawEnd - drawStart);

                const shade = Math.max(0.32, Math.min(1, 1.25 / (1 + perpWallDist * 0.14))) * (side === 1 ? 0.82 : 1.0);
                if (shade < 0.99 && !tex.hasTransparency) {
                    ctx.fillStyle = `rgba(15, 12, 20, ${(1 - shade).toFixed(3)})`;
                    ctx.fillRect(x, drawStart, stripWidth, drawEnd - drawStart);
                }
            }
        }

        // 3. Dessin des pupitres / véhicules 3D & portes vitrées coulissantes de loin en près
        if (colDoorHits.length === 0) {
            for (let i = colDeskHits.length - 1; i >= 0; i--) {
                drawDeskSlice(x, colDeskHits[i], w, h, pitchOffset, stripWidth);
            }
        } else {
            const combined = [];
            for (let i = 0; i < colDeskHits.length; i++) {
                combined.push({ kind: 'desk', dist: colDeskHits[i].dEntry, slice: colDeskHits[i] });
            }
            for (let i = 0; i < colDoorHits.length; i++) {
                if (colDoorHits[i].dist < perpWallDist) {
                    combined.push({ kind: 'door', dist: colDoorHits[i].dist, slice: colDoorHits[i] });
                }
            }
            combined.sort((a, b) => b.dist - a.dist);
            for (let i = 0; i < combined.length; i++) {
                if (combined[i].kind === 'desk') {
                    drawDeskSlice(x, combined[i].slice, w, h, pitchOffset, stripWidth);
                } else {
                    drawDoorSlice(x, combined[i].slice, w, h, horizonY, eyeZ, stripWidth, wallTextures);
                }
            }
        }
    }

    // 4. Rendu des Sprites 3D, Vagues au sol, Accessoires & Stations du niveau actif
    const visibleStations = getActiveStations().filter(stObj => lvl.isStationVisible(stObj));
    const bellWaveSegments = [];
    const WAVE_SEGS = 48;
    (gameState.bellWaves || []).forEach((wave) => {
        for (let i = 0; i < WAVE_SEGS; i++) {
            const a1 = (i * Math.PI * 2) / WAVE_SEGS;
            const a2 = ((i + 1) * Math.PI * 2) / WAVE_SEGS;
            const midA = (a1 + a2) * 0.5;
            bellWaveSegments.push({
                type: 'bell_wave_seg',
                x: wave.originX + Math.cos(midA) * wave.radius,
                y: wave.originY + Math.sin(midA) * wave.radius,
                x1: wave.originX + Math.cos(a1) * wave.radius,
                y1: wave.originY + Math.sin(a1) * wave.radius,
                x2: wave.originX + Math.cos(a2) * wave.radius,
                y2: wave.originY + Math.sin(a2) * wave.radius,
                a1,
                a2,
                wave
            });
        }
    });

    const renderables = [
        ...gameState.entities.filter(e => e.hp > 0),
        ...gameState.bossProjectiles,
        ...(lvl.getExtraRenderables ? lvl.getExtraRenderables() : []),
        ...bellWaveSegments,
        ...getActiveProps(),
        ...visibleStations
    ]
        .map(e => ({ ent: e, dist: (p.x - e.x) ** 2 + (p.y - e.y) ** 2 }))
        .sort((a, b) => b.dist - a.dist);

    const invDet = 1.0 / (p.planeX * p.dirY - p.dirX * p.planeY);

    renderables.forEach(({ ent }) => {
        if (ent.type === 'bell_wave_seg') {
            drawBellWaveSegment3D(ctx, ent, w, h, horizonY, eyeZ, zBuffer, stripWidth, invDet, nowTime);
            return;
        }

        const spriteX = ent.x - p.x;
        const spriteY = ent.y - p.y;

        const transformX = invDet * (p.dirY * spriteX - p.dirX * spriteY);
        const transformY = invDet * (-p.planeY * spriteX + p.planeX * spriteY);

        if (transformY <= 0.2) return;

        const spriteScreenX = Math.floor((w / 2) * (1 + transformX / transformY));
        const spriteHeight = Math.abs(Math.floor(h / transformY)) * (ent.scale || 0.88);
        const spriteWidth = spriteHeight;

        let drawStartY;
        if (ent.type === 'boss') {
            const groundY = horizonY + eyeZ * (h / transformY);
            drawStartY = Math.floor(groundY - spriteHeight * 0.94);
        } else if (ent.type === 'prop') {
            const groundY = ent.onDesk
                ? horizonY + (eyeZ - ent.deskHeight) * (h / transformY)
                : horizonY + eyeZ * (h / transformY);
            drawStartY = Math.floor(groundY - spriteHeight);
        } else {
            const entZ = typeof ent.z === 'number' ? ent.z : 0.5;
            const centerY = horizonY + (eyeZ - entZ) * (h / transformY);
            drawStartY = Math.floor(centerY - spriteHeight / 2);
        }
        const drawStartX = Math.floor(-spriteWidth / 2 + spriteScreenX);

        if (drawStartX + spriteWidth < 0 || drawStartX > w) return;

        const startCol = Math.max(0, Math.floor(drawStartX / stripWidth) * stripWidth);
        const endCol = Math.min(w, Math.ceil((drawStartX + spriteWidth) / stripWidth) * stripWidth);

        // Construction du masque de découpe par colonnes devant les murs
        ctx.save();
        ctx.beginPath();
        let runStart = -1;
        let hasVisibleStrip = false;
        for (let sx = startCol; sx < endCol; sx += stripWidth) {
            if (transformY < zBuffer[sx]) {
                if (runStart < 0) runStart = sx;
                hasVisibleStrip = true;
            } else if (runStart >= 0) {
                ctx.rect(runStart, 0, sx - runStart, h);
                runStart = -1;
            }
        }
        if (runStart >= 0) {
            ctx.rect(runStart, 0, endCol - runStart, h);
        }

        if (!hasVisibleStrip) {
            ctx.restore();
            return;
        }

        ctx.clip();
        if (ent.type !== 'prop' && ent.type !== 'boss' && typeof ent.z === 'number' && ent.z > 0.16) {
            const groundY = horizonY + eyeZ * (h / transformY);
            const shadowW = Math.max(4, spriteWidth * 0.36 * Math.max(0.4, 1 - ent.z * 0.45));
            const shadowH = Math.max(2, shadowW * 0.32);
            ctx.save();
            ctx.fillStyle = `rgba(15, 23, 42, ${Math.max(0.18, 0.42 - ent.z * 0.2).toFixed(2)})`;
            ctx.beginPath();
            ctx.ellipse(drawStartX + spriteWidth * 0.5, groundY, shadowW, shadowH, 0, 0, Math.PI * 2);
            ctx.fill();
            ctx.restore();
        }
        if (ent.type === 'prop') {
            ctx.save();
            ctx.translate(drawStartX + spriteWidth * 0.5, drawStartY + spriteHeight * 0.5);
            ctx.scale(spriteWidth / 100, spriteHeight / 100);
            lvl.drawProp(ctx, ent.propId, performance.now() * 0.004, ent);
            ctx.restore();
        } else {
            drawEntitySprite3D(ctx, ent, drawStartX, drawStartY, spriteWidth, spriteHeight, transformY);
        }
        ctx.restore();

        // Ré-affiche par-dessus les pupitres / véhicules 3D & portes vitrées situés devant ce sprite
        for (let sx = startCol; sx < endCol; sx += stripWidth) {
            if (transformY >= zBuffer[sx]) continue;
            const slices = columnDeskSlices[sx];
            const doorSlices = columnDoorSlices[sx];
            const hasDesks = slices && slices.length > 0;
            const hasDoors = doorSlices && doorSlices.length > 0;
            if (!hasDesks && !hasDoors) continue;

            if (!hasDoors) {
                for (let i = slices.length - 1; i >= 0; i--) {
                    const sl = slices[i];
                    if (sl.dEntry < transformY) {
                        if (ent.onDesk && (
                            (sl.mx === ent.deskX && sl.my === ent.deskY) ||
                            (sl.tile === ent.deskTile && Math.abs(sl.mx - ent.deskX) <= 1 && Math.abs(sl.my - ent.deskY) <= 1)
                        )) {
                            continue;
                        }
                        drawDeskSlice(sx, sl, w, h, pitchOffset, stripWidth);
                    }
                }
            } else if (!hasDesks) {
                for (let i = doorSlices.length - 1; i >= 0; i--) {
                    const dsl = doorSlices[i];
                    if (dsl.dist < transformY) {
                        drawDoorSlice(sx, dsl, w, h, horizonY, eyeZ, stripWidth, wallTextures);
                    }
                }
            } else {
                const over = [];
                for (let i = 0; i < slices.length; i++) {
                    const sl = slices[i];
                    if (sl.dEntry < transformY) {
                        if (ent.onDesk && (
                            (sl.mx === ent.deskX && sl.my === ent.deskY) ||
                            (sl.tile === ent.deskTile && Math.abs(sl.mx - ent.deskX) <= 1 && Math.abs(sl.my - ent.deskY) <= 1)
                        )) {
                            continue;
                        }
                        over.push({ kind: 'desk', dist: sl.dEntry, slice: sl });
                    }
                }
                for (let i = 0; i < doorSlices.length; i++) {
                    const dsl = doorSlices[i];
                    if (dsl.dist < transformY) {
                        over.push({ kind: 'door', dist: dsl.dist, slice: dsl });
                    }
                }
                over.sort((a, b) => b.dist - a.dist);
                for (let i = 0; i < over.length; i++) {
                    if (over[i].kind === 'desk') {
                        drawDeskSlice(sx, over[i].slice, w, h, pitchOffset, stripWidth);
                    } else {
                        drawDoorSlice(sx, over[i].slice, w, h, horizonY, eyeZ, stripWidth, wallTextures);
                    }
                }
            }
        }

        // Étiquettes & barres de vie non rognées horizontalement par la largeur du sprite
        if (!introActive) {
            const centerZCol = Math.max(0, Math.min(w - 1, spriteScreenX));
            if (transformY < zBuffer[centerZCol]) {
                if (ent.emoji && ent.interactDist && transformY < 5.0) {
                    drawStationLabel3D(ctx, ent, drawStartX, drawStartY, spriteWidth, spriteHeight);
                } else if (ent.type !== 'prop') {
                    drawEntityLabel3D(ctx, ent, drawStartX, drawStartY, spriteWidth, spriteHeight, transformY);
                }
            }
        }
    });

    // Anneau de télégraphe au sol autour de La Cloche avant l'émission d'une vague
    if (lvl.bossAttackMode === 'bell_waves') {
        const activeBell = gameState.entities.find(e => e.type === 'boss' && e.hp > 0 && (e.waveTelegraph || 0) > 0);
        if (activeBell) {
            const pulseR = 0.85 + Math.sin(nowTime * 22) * 0.14;
            const ringColor = activeBell.pendingWaveHeavy ? 'rgba(239, 68, 68, 0.92)' : 'rgba(250, 204, 21, 0.85)';
            const ringSteps = 24;
            for (let i = 0; i < ringSteps; i++) {
                const a1 = (i * Math.PI * 2) / ringSteps;
                const a2 = ((i + 1) * Math.PI * 2) / ringSteps;
                drawWorldSegment(
                    activeBell.x + Math.cos(a1) * pulseR,
                    activeBell.y + Math.sin(a1) * pulseR,
                    activeBell.x + Math.cos(a2) * pulseR,
                    activeBell.y + Math.sin(a2) * pulseR,
                    0.02,
                    ringColor,
                    activeBell.pendingWaveHeavy ? 3.2 : 2.2
                );
            }
        }
    }

    // Fin du repère caméra (chute / inclinaison en cas de mise à terre)
    ctx.restore();

    // 5 & 6. Premier plan : Outil externe actif ou Fusil à eau
    if (!isKnocked && !introActive) {
        if ((gameState.cannonFlashTimer || 0) > 0) {
            const flashRatio = Math.min(1, gameState.cannonFlashTimer / 0.16);
            ctx.save();
            const flashGrad = ctx.createRadialGradient(
                w * 0.5, h * 0.62, 12,
                w * 0.5, h * 0.56, Math.max(w, h) * 0.78
            );
            flashGrad.addColorStop(0, `rgba(254, 249, 195, ${(flashRatio * 0.34).toFixed(3)})`);
            flashGrad.addColorStop(0.42, `rgba(239, 68, 68, ${(flashRatio * 0.18).toFixed(3)})`);
            flashGrad.addColorStop(1, 'rgba(56, 189, 248, 0)');
            ctx.fillStyle = flashGrad;
            ctx.fillRect(0, 0, w, h);
            ctx.restore();
        }
        lvl.renderForegroundHUD(w, h);
    }

    // Transformation globale d'aura quand le Boss s'approche
    if (blueProx > 0.005) {
        ctx.save();
        if (lvl.bossAuraType === 'bell') {
            ctx.globalCompositeOperation = 'multiply';
            const mg = Math.round(255 - 85 * blueProx);
            const mb = Math.round(255 - 165 * blueProx);
            ctx.fillStyle = `rgb(255, ${mg}, ${mb})`;
            ctx.fillRect(0, 0, w, h);

            ctx.globalCompositeOperation = 'source-over';
            ctx.fillStyle = `rgba(217, 119, 6, ${(blueProx * 0.22).toFixed(3)})`;
            ctx.fillRect(0, 0, w, h);

            const vigGrad = ctx.createRadialGradient(
                w * 0.5, h * 0.5, Math.min(w, h) * 0.18,
                w * 0.5, h * 0.5, Math.max(w, h) * 0.72
            );
            vigGrad.addColorStop(0, 'rgba(180, 83, 9, 0)');
            vigGrad.addColorStop(1, `rgba(127, 29, 29, ${(blueProx * 0.68).toFixed(3)})`);
            ctx.fillStyle = vigGrad;
            ctx.fillRect(0, 0, w, h);
        } else if (lvl.bossAuraType === 'gym') {
            ctx.globalCompositeOperation = 'multiply';
            const mg = Math.round(255 - 115 * blueProx);
            const mb = Math.round(255 - 190 * blueProx);
            ctx.fillStyle = `rgb(255, ${mg}, ${mb})`;
            ctx.fillRect(0, 0, w, h);

            ctx.globalCompositeOperation = 'source-over';
            ctx.fillStyle = `rgba(234, 88, 12, ${(blueProx * 0.22).toFixed(3)})`;
            ctx.fillRect(0, 0, w, h);

            const vigGrad = ctx.createRadialGradient(
                w * 0.5, h * 0.5, Math.min(w, h) * 0.18,
                w * 0.5, h * 0.5, Math.max(w, h) * 0.72
            );
            vigGrad.addColorStop(0, 'rgba(194, 65, 12, 0)');
            vigGrad.addColorStop(1, `rgba(124, 45, 18, ${(blueProx * 0.68).toFixed(3)})`);
            ctx.fillStyle = vigGrad;
            ctx.fillRect(0, 0, w, h);
        } else {
            ctx.globalCompositeOperation = 'multiply';
            const mr = Math.round(255 - 195 * blueProx);
            const mg = Math.round(255 - 120 * blueProx);
            ctx.fillStyle = `rgb(${mr}, ${mg}, 255)`;
            ctx.fillRect(0, 0, w, h);

            ctx.globalCompositeOperation = 'source-over';
            ctx.fillStyle = `rgba(29, 78, 216, ${(blueProx * 0.26).toFixed(3)})`;
            ctx.fillRect(0, 0, w, h);

            const vigGrad = ctx.createRadialGradient(
                w * 0.5, h * 0.5, Math.min(w, h) * 0.18,
                w * 0.5, h * 0.5, Math.max(w, h) * 0.72
            );
            vigGrad.addColorStop(0, 'rgba(30, 64, 175, 0)');
            vigGrad.addColorStop(1, `rgba(10, 20, 68, ${(blueProx * 0.72).toFixed(3)})`);
            ctx.fillStyle = vigGrad;
            ctx.fillRect(0, 0, w, h);
        }
        ctx.restore();
    }

    if (isKnocked) {
        drawKnockdownStarsOverlay(w, h);
    }

    if (!introActive && gameState.invincibilityTimer > 0) {
        const invPulse = 0.45 + 0.35 * Math.sin(performance.now() * 0.015);
        ctx.save();
        ctx.strokeStyle = `rgba(34, 211, 238, ${invPulse.toFixed(2)})`;
        ctx.lineWidth = 6;
        ctx.strokeRect(3, 3, w - 6, h - 6);

        ctx.fillStyle = 'rgba(8, 51, 68, 0.85)';
        ctx.strokeStyle = '#fbbf24';
        ctx.lineWidth = 1.6;
        ctx.beginPath();
        ctx.roundRect(10, 10, 62, 22, 6);
        ctx.fill();
        ctx.stroke();

        ctx.fillStyle = '#fef08a';
        ctx.font = 'bold 11px monospace';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText(`🛡️ ${gameState.invincibilityTimer.toFixed(1)}s`, 41, 21);
        ctx.restore();
    }

    if (!introActive && !lvl.isPlayerLockedInStation() && !isKnocked) {
        drawCrosshair(w, h, !lvl.canShoot());
    }

    // 7. Rendu de la Mini-carte 2D
    drawMiniMap();
}

function drawMiniMap() {
    const mw = miniMapCanvas.width;
    const mh = miniMapCanvas.height;
    const worldMap = getActiveMap();
    const mapRows = worldMap.length;
    const mapCols = worldMap[0] ? worldMap[0].length : 16;
    const tile = Math.min(mw / mapCols, mh / mapRows);
    const offX = (mw - mapCols * tile) * 0.5;
    const offY = (mh - mapRows * tile) * 0.5;
    const p = gameState.player;
    const lvl = getActiveLevel();
    const isBellAura = lvl.bossAuraType === 'bell';

    miniMapCtx.save();
    miniMapCtx.fillStyle = '#090d16';
    miniMapCtx.fillRect(0, 0, mw, mh);
    miniMapCtx.translate(offX, offY);

    lvl.renderMiniMapBase(miniMapCtx, mw, mh, tile);

    // Vagues sonores en expansion sur la mini-carte
    (gameState.bellWaves || []).forEach((wave) => {
        const wx = wave.originY * tile;
        const wy = wave.originX * tile;
        const wr = wave.radius * tile;
        miniMapCtx.save();
        miniMapCtx.strokeStyle = wave.isHeavy ? 'rgba(239, 68, 68, 0.90)' : 'rgba(250, 204, 21, 0.85)';
        miniMapCtx.lineWidth = wave.isHeavy ? 2.0 : 1.4;
        miniMapCtx.beginPath();
        miniMapCtx.arc(wx, wy, wr, 0, Math.PI * 2);
        miniMapCtx.stroke();
        miniMapCtx.restore();
    });

    // Entités (Ennemis, Boss) + Zone de détection
    gameState.entities.forEach(ent => {
        if (ent.hp > 0) {
            const ex = ent.y * tile;
            const ey = ent.x * tile;
            const detectRadiusPx = (ent.aggroRange || 4.0) * tile;

            if (ent.type === 'boss') {
                miniMapCtx.save();
                miniMapCtx.setLineDash([3, 3]);
                miniMapCtx.strokeStyle = isBellAura ? 'rgba(251, 191, 36, 0.45)' : 'rgba(56, 189, 248, 0.35)';
                miniMapCtx.lineWidth = 1.0;
                miniMapCtx.beginPath();
                miniMapCtx.arc(ex, ey, 6.2 * tile, 0, Math.PI * 2);
                miniMapCtx.stroke();
                miniMapCtx.restore();
            }

            miniMapCtx.save();
            miniMapCtx.beginPath();
            miniMapCtx.arc(ex, ey, detectRadiusPx, 0, Math.PI * 2);
            if (ent.alerted) {
                miniMapCtx.fillStyle = ent.type === 'boss'
                    ? (isBellAura ? 'rgba(245, 158, 11, 0.24)' : 'rgba(59, 130, 246, 0.22)')
                    : 'rgba(239, 68, 68, 0.14)';
                miniMapCtx.fill();
                miniMapCtx.strokeStyle = ent.type === 'boss'
                    ? (isBellAura ? 'rgba(251, 191, 36, 0.85)' : 'rgba(96, 165, 250, 0.80)')
                    : 'rgba(248, 113, 113, 0.65)';
                miniMapCtx.lineWidth = 1.0;
            } else {
                miniMapCtx.setLineDash([2.5, 2.5]);
                miniMapCtx.strokeStyle = ent.type === 'boss'
                    ? (isBellAura ? 'rgba(217, 119, 6, 0.50)' : 'rgba(37, 99, 235, 0.45)')
                    : 'rgba(234, 88, 12, 0.32)';
                miniMapCtx.lineWidth = 0.8;
            }
            miniMapCtx.stroke();
            miniMapCtx.restore();

            miniMapCtx.fillStyle = ent.alerted
                ? (ent.type === 'boss' ? (isBellAura ? '#fbbf24' : '#60a5fa') : '#ef4444')
                : (ent.type === 'boss' ? (isBellAura ? '#d97706' : '#2563eb') : '#ea580c');
            miniMapCtx.beginPath();
            miniMapCtx.arc(ex, ey, ent.type === 'boss' ? 5.2 : 2.6, 0, Math.PI * 2);
            miniMapCtx.fill();
        }
    });

    if (gameState.bossProximity > 0.01) {
        miniMapCtx.fillStyle = isBellAura
            ? `rgba(217, 119, 6, ${(gameState.bossProximity * 0.32).toFixed(3)})`
            : `rgba(29, 78, 216, ${(gameState.bossProximity * 0.38).toFixed(3)})`;
        miniMapCtx.fillRect(0, 0, mw, mh);
    }

    // Joueur + flèche/cône de direction
    const px = p.y * tile;
    const py = p.x * tile;
    miniMapCtx.fillStyle = 'rgba(16, 185, 129, 0.24)';
    miniMapCtx.beginPath();
    miniMapCtx.moveTo(px, py);
    const dirAngle = Math.atan2(p.dirX, p.dirY);
    miniMapCtx.arc(px, py, 14, dirAngle - 0.55, dirAngle + 0.55);
    miniMapCtx.closePath();
    miniMapCtx.fill();

    miniMapCtx.strokeStyle = '#059669';
    miniMapCtx.lineWidth = 1.6;
    miniMapCtx.beginPath();
    miniMapCtx.moveTo(px, py);
    miniMapCtx.lineTo(px + p.dirY * 13, py + p.dirX * 13);
    miniMapCtx.stroke();

    miniMapCtx.fillStyle = '#10b981';
    miniMapCtx.strokeStyle = '#064e3b';
    miniMapCtx.lineWidth = 1;
    miniMapCtx.beginPath();
    miniMapCtx.arc(px, py, 3.2, 0, Math.PI * 2);
    miniMapCtx.fill();
    miniMapCtx.stroke();
    miniMapCtx.restore();
}
function drawEntitySprite3D(ctx, ent, x, y, w, h, depth) {
    const centerX = x + w / 2;
    const centerY = y + h / 2;
    const time = performance.now() * 0.004;

    ctx.save();

    if (ent.type === 'bug' || ent.type === 'boss') {
        const isBoss = ent.type === 'boss';
        const isHit = ent.hitFlash > 0;
        const phase = time + (ent.animOffset || 0);
        const bobY = isBoss
            ? Math.sin(phase * 1.9) * (h * 0.014) + (gameState.bossEnraged ? Math.sin(time * 42) * (h * 0.008) : 0)
            : Math.sin(phase * 2.4) * (h * 0.025);
        const bossDreadX = isBoss && gameState.bossEnraged ? Math.cos(time * 36) * (w * 0.01) : 0;
        const hitScale = ent.hitHeavy ? 1.85 : 1.0;
        const hitJitterX = isHit ? Math.sin(time * 65) * (w * 0.03 * hitScale) : 0;
        const hitJitterY = isHit ? -h * 0.03 * hitScale : 0;

        // Ombre au sol sous l'ennemi
        ctx.fillStyle = isBoss ? 'rgba(2, 6, 23, 0.58)' : 'rgba(0, 0, 0, 0.38)';
        ctx.beginPath();
        ctx.ellipse(
            centerX,
            centerY + h * (isBoss ? 0.44 : 0.45),
            w * (isBoss ? 0.38 : 0.30),
            h * (isBoss ? 0.075 : 0.07),
            0, 0, Math.PI * 2
        );
        ctx.fill();

        // Sprite thématique en espace normalisé [-50, 50]
        ctx.save();
        ctx.translate(centerX + hitJitterX + bossDreadX, centerY + bobY + hitJitterY);
        ctx.scale(w / 100, h / 100);
        const lvl = getActiveLevel();
        const introPulse = isBoss && gameState.bossIntro && gameState.bossIntro.active
            ? (gameState.bossIntro.revealPulse || 0)
            : 0;
        if (introPulse > 0) {
            const accentCol = (lvl && lvl.bossIntro && lvl.bossIntro.accent) || (lvl && lvl.bossColor) || '#fbbf24';
            const glowCol = (lvl && lvl.bossIntro && lvl.bossIntro.glow) || 'rgba(245, 158, 11, 0.55)';
            const ringR = 26 + (1 - introPulse) * 22;
            const ringGrad = ctx.createRadialGradient(0, -4, 6, 0, -4, 48);
            ringGrad.addColorStop(0, glowCol);
            ringGrad.addColorStop(1, 'rgba(0, 0, 0, 0)');
            ctx.save();
            ctx.globalAlpha = Math.min(1, introPulse * 0.85);
            ctx.fillStyle = ringGrad;
            ctx.beginPath();
            ctx.arc(0, -4, 48, 0, Math.PI * 2);
            ctx.fill();
            ctx.strokeStyle = accentCol;
            ctx.lineWidth = 2.6;
            ctx.beginPath();
            ctx.arc(0, -4, ringR, 0, Math.PI * 2);
            ctx.stroke();
            ctx.restore();
            const scaleBoost = 1 + Math.sin(introPulse * Math.PI) * 0.06;
            ctx.scale(scaleBoost, scaleBoost);
        }
        const drawers = getActiveSpriteDrawers();
        const fallbackKey = isBoss ? (lvl.id === 3 ? 'school_bell' : (lvl.id === 2 ? 'gym_teacher' : 'boss')) : 'erased_drawing';
        const drawer = drawers[ent.spriteId] || drawers[fallbackKey];
        if (drawer) {
            drawer(ctx, phase, isHit, w);
        }
        ctx.restore();

        // Éclaboussure d'eau lors d'un tir réussi
        if (isHit) {
            drawWaterSplashEffect(ctx, centerX, centerY + bobY, w, ent.hitFlash, Boolean(ent.hitHeavy));
        }
    } else if (ent.type === 'boss_sheet') {
        ctx.translate(centerX, centerY);
        ctx.rotate(ent.angle || 0);
        ctx.scale(w / 100, h / 100);

        // Feuille d'examen lancée par le Boss
        ctx.fillStyle = '#f8fafc';
        ctx.strokeStyle = '#0f172a';
        ctx.lineWidth = 3;
        ctx.fillRect(-26, -34, 52, 68);
        ctx.strokeRect(-26, -34, 52, 68);

        ctx.strokeStyle = 'rgba(96, 165, 250, 0.65)';
        ctx.lineWidth = 1.6;
        for (let ly = -20; ly <= 22; ly += 10) {
            ctx.beginPath();
            ctx.moveTo(-20, ly);
            ctx.lineTo(20, ly);
            ctx.stroke();
        }

        // Marge rouge + croix rouge d'erreur
        ctx.strokeStyle = '#dc2626';
        ctx.lineWidth = 2.2;
        ctx.beginPath();
        ctx.moveTo(-14, -30);
        ctx.lineTo(-14, 30);
        ctx.moveTo(-4, -10);
        ctx.lineTo(14, 10);
        ctx.moveTo(14, -10);
        ctx.lineTo(-4, 10);
        ctx.stroke();
    } else if ((ent.type === 'gym_bounce_ball' || ent.type === 'gym_dodgeball' || ent.type === 'thrown_basketball' || ent.type === 'ground_basketball') && typeof drawGymProjectile === 'function') {
        drawGymProjectile(ctx, ent, centerX, centerY, w, h);
    } else if ((ent.type === 'worry_gaze' || ent.type === 'worry_rumor' || ent.type === 'bell_wave') && typeof drawCourtyardProjectile === 'function') {
        drawCourtyardProjectile(ctx, ent, centerX, centerY, w, h);
    }

    ctx.restore();
}

function drawStationLabel3D(ctx, station, x, y, w, h) {
    const centerX = x + w / 2;
    const pillY = Math.max(6, Math.floor(y - 20));
    const borderColor = (station.id === 'courtyard_swings' && !gameState.swingState.occupied)
        ? '#22d3ee'
        : (station.mapColor || '#38bdf8');
    ctx.save();
    ctx.fillStyle = 'rgba(15, 23, 42, 0.85)';
    ctx.strokeStyle = borderColor;
    ctx.lineWidth = 1.5;
    ctx.beginPath();
    ctx.roundRect(centerX - 13, pillY, 26, 20, 6);
    ctx.fill();
    ctx.stroke();

    ctx.font = '13px sans-serif';
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.fillStyle = '#ffffff';
    ctx.fillText(station.emoji, centerX, pillY + 10.5);
    ctx.restore();
}

function drawEntityLabel3D(ctx, ent, x, y, w, h, depth) {
    const centerX = x + w / 2;
    const centerY = y + h / 2;

    ctx.save();

    if (ent.type === 'bug' || ent.type === 'boss') {
        const isBoss = ent.type === 'boss';
        const auraType = getActiveLevel().bossAuraType;
        const isBell = auraType === 'bell';
        const isGym = auraType === 'gym';
        const isTelegraph = (ent.telegraphTimer || 0) > 0 || (ent.bellSlamTelegraph || 0) > 0;
        const isAimed = typeof findAimedEntity === 'function' && findAimedEntity() === ent;
        const showText = isBoss ? depth < 9.5 : (depth < 5.5 || isAimed);

        if (depth < 10.5) {
            const fontSize = Math.max(10, Math.min(18, Math.floor(w * 0.145)));
            ctx.font = `bold ${fontSize}px monospace`;
            ctx.textAlign = 'center';

            const prefix = isTelegraph ? '⚡💥 ' : (ent.alerted ? '❗ ' : '');
            const displayLabel = `${prefix}${ent.label}`;
            const textWidth = showText ? (ctx.measureText(displayLabel).width + 10) : Math.max(28, w * 0.48);
            const labelTopY = Math.max(4, Math.floor(centerY - h * 0.50 - fontSize - 10));

            if (showText) {
                ctx.fillStyle = isTelegraph
                    ? 'rgba(153, 27, 27, 0.96)'
                    : (isBoss
                        ? (isBell ? 'rgba(69, 26, 3, 0.92)' : (isGym ? 'rgba(67, 20, 7, 0.92)' : 'rgba(15, 23, 62, 0.92)'))
                        : (ent.alerted ? 'rgba(127, 29, 29, 0.90)' : 'rgba(15, 23, 42, 0.85)'));
                ctx.fillRect(centerX - textWidth / 2, labelTopY, textWidth, fontSize + 6);
                if (isTelegraph) {
                    ctx.strokeStyle = '#fde047';
                    ctx.lineWidth = 2.0;
                    ctx.strokeRect(centerX - textWidth / 2, labelTopY, textWidth, fontSize + 6);
                } else if (isBoss) {
                    ctx.strokeStyle = gameState.bossEnraged ? '#f87171' : (isBell ? '#fbbf24' : (isGym ? '#fb923c' : '#60a5fa'));
                    ctx.lineWidth = 1.8;
                    ctx.strokeRect(centerX - textWidth / 2, labelTopY, textWidth, fontSize + 6);
                } else if (ent.alerted) {
                    ctx.strokeStyle = '#f87171';
                    ctx.lineWidth = 1.5;
                    ctx.strokeRect(centerX - textWidth / 2, labelTopY, textWidth, fontSize + 6);
                }

                ctx.fillStyle = isTelegraph
                    ? '#fef08a'
                    : (isBoss
                        ? (gameState.bossEnraged ? '#fde047' : (isBell ? '#fde68a' : (isGym ? '#fed7aa' : '#bae6fd')))
                        : (ent.alerted ? '#fecaca' : '#fca5a5'));
                ctx.fillText(displayLabel, centerX, labelTopY + fontSize + 1);
            }

            if (ent.hp < ent.maxHp) {
                const barW = Math.min(textWidth, Math.max(28, w * 0.48));
                const barX = centerX - barW / 2;
                const barY = showText
                    ? (labelTopY + fontSize + 8)
                    : Math.max(6, Math.floor(centerY - h * 0.50 - 8));
                const hpRatio = Math.max(0, ent.hp / ent.maxHp);

                ctx.fillStyle = 'rgba(15, 23, 42, 0.9)';
                ctx.fillRect(barX, barY, barW, 4);
                ctx.fillStyle = isBoss ? (gameState.bossEnraged ? '#ef4444' : (isBell ? '#f59e0b' : (isGym ? '#f97316' : '#3b82f6'))) : '#38bdf8';
                ctx.fillRect(barX, barY, barW * hpRatio, 4);
            }
        }
    }

    ctx.restore();
}

function drawCrosshair(w, h, disabled = false) {
    const cx = w / 2;
    const cy = h / 2;
    const p = gameState.player;
    const isBoiling = gameState.isBoilingLocked || gameState.overheat >= 100;
    const hasTargetLock = !disabled && !isBoiling && Boolean(findAimedEntity());
    const isCannonBlast = gameState.activeWeaponId === 'cannon' && p.shootAnim > 0.25 && !isBoiling;
    const recoil = p.shootAnim * (isCannonBlast ? 8.5 : 5);
    const ringR = 8 + recoil * 0.5;
    const inner = 5 + recoil;
    const outer = 15 + recoil;

    ctx.save();
    const traceCross = () => {
        ctx.beginPath();
        ctx.arc(cx, cy, ringR, 0, Math.PI * 2);
        ctx.moveTo(cx - outer, cy);
        ctx.lineTo(cx - inner, cy);
        ctx.moveTo(cx + inner, cy);
        ctx.lineTo(cx + outer, cy);
        ctx.moveTo(cx, cy - outer);
        ctx.lineTo(cx, cy - inner);
        ctx.moveTo(cx, cy + inner);
        ctx.lineTo(cx, cy + outer);

        if (hasTargetLock) {
            const b = 15 + recoil * 0.6;
            const l = 5;
            ctx.moveTo(cx - b, cy - b + l); ctx.lineTo(cx - b, cy - b); ctx.lineTo(cx - b + l, cy - b);
            ctx.moveTo(cx + b - l, cy - b); ctx.lineTo(cx + b, cy - b); ctx.lineTo(cx + b, cy - b + l);
            ctx.moveTo(cx - b, cy + b - l); ctx.lineTo(cx - b, cy + b); ctx.lineTo(cx - b + l, cy + b);
            ctx.moveTo(cx + b - l, cy + b); ctx.lineTo(cx + b, cy + b); ctx.lineTo(cx + b, cy + b - l);
        }

        if (isBoiling && !disabled) {
            ctx.moveTo(cx - 4, cy - 4); ctx.lineTo(cx + 4, cy + 4);
            ctx.moveTo(cx + 4, cy - 4); ctx.lineTo(cx - 4, cy + 4);
        }
    };

    ctx.strokeStyle = disabled ? 'rgba(15, 23, 42, 0.35)' : 'rgba(15, 23, 42, 0.88)';
    ctx.lineWidth = 4;
    traceCross();
    ctx.stroke();

    const lvl = getActiveLevel();
    const hasBasketball = Boolean(lvl.hasBasketballs && gameState.gymState && gameState.gymState.holdingBall);
    const pulseAlpha = isBoiling ? 0.65 + Math.sin(performance.now() * 0.015) * 0.35 : 1;
    ctx.strokeStyle = disabled
        ? '#94a3b8'
        : (isBoiling
            ? `rgba(239, 68, 68, ${pulseAlpha.toFixed(2)})`
            : (hasBasketball ? '#fb923c' : (hasTargetLock ? '#4ade80' : '#22d3ee')));
    ctx.lineWidth = hasTargetLock || hasBasketball ? 2.4 : 2;
    traceCross();
    ctx.stroke();

    if (!disabled && !isBoiling) {
        ctx.fillStyle = hasBasketball ? '#fed7aa' : (hasTargetLock ? '#bef264' : '#e0f2fe');
        ctx.beginPath();
        ctx.arc(cx, cy, 1.8, 0, Math.PI * 2);
        ctx.fill();
    }
    ctx.restore();
}
