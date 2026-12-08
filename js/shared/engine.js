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

function getCurrentPitchOffset() {
    const p = gameState.player;
    const h = canvas.height;
    const isKnocked = gameState.knockdownTimer > 0;
    const dropT = isKnocked ? Math.min(1, gameState.knockdownTimer / 0.28) : 0;
    const swingBob = gameState.swingState.onSwing ? Math.sin(gameState.swingState.swingPhase) * 16 : 0;
    return Math.sin(p.walkBob) * 5 + swingBob - dropT * (h * 0.14);
}

function drawWorldSegment(x1, y1, x2, y2, z, strokeStyle, lineWidth = 1) {
    const w = canvas.width;
    const h = canvas.height;
    const p = gameState.player;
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
    const sy1 = horizonY + (0.5 - z) * (h / cy1);
    const sx2 = (w * 0.5) * (1 + cx2 / cy2);
    const sy2 = horizonY + (0.5 - z) * (h / cy2);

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
    const p = gameState.player;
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
        const sy = horizonY + (0.5 - z) * (h / pt.ty);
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

function drawDeskSlice(x, slice, w, h, pitchOffset, stripWidth) {
    const deskCfg = getActiveDeskConfig();
    const cfg = deskCfg[slice.tile];
    if (!cfg) return;

    const horizon = h * 0.5 + pitchOffset;
    const topBackY = horizon + (0.5 - cfg.height) * (h / slice.dExit);
    const topFrontY = horizon + (0.5 - cfg.height) * (h / slice.dEntry);
    const floorY = horizon + 0.5 * (h / slice.dEntry);
    const shade = Math.max(0.35, Math.min(1, 1.25 / (1 + slice.dEntry * 0.14)));

    // 1. Surface supérieure du bureau / pupitre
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

    // 2. Face avant / latérale texturée du meuble
    const rawFaceStart = topFrontY;
    const rawFaceEnd = floorY;
    const faceHeight = rawFaceEnd - rawFaceStart;
    const faceDrawStart = Math.max(0, Math.floor(rawFaceStart));
    const faceDrawEnd = Math.min(h, Math.ceil(rawFaceEnd));

    if (faceDrawEnd > faceDrawStart && faceHeight > 0.5) {
        const srcY = Math.max(0, Math.min(TEX_SIZE - 0.01, ((faceDrawStart - rawFaceStart) / faceHeight) * TEX_SIZE));
        const srcH = Math.max(0.01, Math.min(TEX_SIZE - srcY, ((faceDrawEnd - faceDrawStart) / faceHeight) * TEX_SIZE));
        ctx.drawImage(cfg.texture, slice.texX, srcY, 1, srcH, x, faceDrawStart, stripWidth, faceDrawEnd - faceDrawStart);

        const faceShade = shade * (slice.side === 1 ? 0.82 : 1.0);
        if (faceShade < 0.99) {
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
    const rem = Math.max(0, gameState.knockdownTimer);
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
    ctx.fillStyle = 'rgba(127, 29, 29, 0.78)';
    ctx.strokeStyle = '#fbbf24';
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.roundRect(w * 0.5 - 140, h * 0.25, 280, 26, 8);
    ctx.fill();
    ctx.stroke();
    ctx.fillStyle = '#fef08a';
    ctx.font = 'bold 12px monospace';
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.fillText(`💫 À TERRE ! (${rem.toFixed(1)}s) · Clic droit : Se relever`, w * 0.5, h * 0.25 + 13);
    ctx.restore();
}

function renderDoomScene() {
    const w = canvas.width;
    const h = canvas.height;
    const p = gameState.player;
    const lvl = getActiveLevel();
    const worldMap = getActiveMap();
    const wallTextures = getActiveWallTextures();
    ctx.imageSmoothingEnabled = false;

    const isKnocked = gameState.knockdownTimer > 0;
    const dropT = isKnocked ? Math.min(1, gameState.knockdownTimer / 0.28) : 0;
    const pitchOffset = getCurrentPitchOffset();
    const horizonY = h * 0.5 + pitchOffset;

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
    }

    // 1. Plafond / Ciel & Sol / Décors du niveau actif
    lvl.renderBackdrop(ctx, w, h, horizonY, heatTint, blueProx);
    lvl.renderFloorDecals(ctx, horizonY, heatTint, blueProx);

    // Buffer de profondeur (Z-Buffer) & tranches de mobilier mi-hauteur
    const zBuffer = new Float32Array(w);
    const stripWidth = 2;
    const columnDeskSlices = new Array(w);

    // 2. Raycasting texturé des murs + collecte des pupitres/bureaux mi-hauteur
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

            if (cell >= 20) {
                const dEntry = Math.max(0.08, side === 0 ? sideDistX - deltaDistX : sideDistY - deltaDistY);
                const dExit = Math.max(dEntry + 0.04, Math.min(sideDistX, sideDistY));

                let wallX = side === 0 ? p.y + dEntry * rayDirY : p.x + dEntry * rayDirX;
                wallX -= Math.floor(wallX);
                let texX = Math.max(0, Math.min(TEX_SIZE - 1, Math.floor(wallX * TEX_SIZE)));
                if ((side === 0 && rayDirX > 0) || (side === 1 && rayDirY < 0)) {
                    texX = TEX_SIZE - texX - 1;
                }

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

        zBuffer[x] = perpWallDist;
        if (x + 1 < w) zBuffer[x + 1] = perpWallDist;
        columnDeskSlices[x] = colDeskHits;

        if (hit > 0) {
            const lineHeight = h / perpWallDist;
            const rawStart = -lineHeight * 0.5 + horizonY;
            const rawEnd = lineHeight * 0.5 + horizonY;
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

        // 3. Dessin des pupitres / bureaux mi-hauteur de loin en près
        for (let i = colDeskHits.length - 1; i >= 0; i--) {
            drawDeskSlice(x, colDeskHits[i], w, h, pitchOffset, stripWidth);
        }
    }

    // 4. Rendu des Sprites 3D, Accessoires & Stations du niveau actif
    const visibleStations = getActiveStations().filter(stObj => lvl.isStationVisible(stObj));

    const renderables = [
        ...gameState.entities.filter(e => e.hp > 0),
        ...gameState.bossProjectiles,
        ...getActiveProps(),
        ...visibleStations
    ]
        .map(e => ({ ent: e, dist: (p.x - e.x) ** 2 + (p.y - e.y) ** 2 }))
        .sort((a, b) => b.dist - a.dist);

    const invDet = 1.0 / (p.planeX * p.dirY - p.dirX * p.planeY);

    renderables.forEach(({ ent }) => {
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
            const groundY = horizonY + 0.5 * (h / transformY);
            drawStartY = Math.floor(groundY - spriteHeight * 0.94);
        } else if (ent.type === 'prop') {
            const groundY = ent.onDesk
                ? horizonY + (0.5 - ent.deskHeight) * (h / transformY)
                : horizonY + 0.5 * (h / transformY);
            drawStartY = Math.floor(groundY - spriteHeight);
        } else {
            drawStartY = Math.floor(-spriteHeight / 2 + horizonY);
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

        // Ré-affiche par-dessus les pupitres situés devant ce sprite
        for (let sx = startCol; sx < endCol; sx += stripWidth) {
            if (transformY >= zBuffer[sx]) continue;
            const slices = columnDeskSlices[sx];
            if (!slices || slices.length === 0) continue;
            for (let i = slices.length - 1; i >= 0; i--) {
                const sl = slices[i];
                if (sl.dEntry < transformY) {
                    if (ent.onDesk && (sl.tile === ent.deskTile || (sl.mx === ent.deskX && sl.my === ent.deskY))) {
                        continue;
                    }
                    drawDeskSlice(sx, sl, w, h, pitchOffset, stripWidth);
                }
            }
        }

        // Étiquettes & barres de vie non rognées horizontalement par la largeur du sprite
        const centerZCol = Math.max(0, Math.min(w - 1, spriteScreenX));
        if (transformY < zBuffer[centerZCol]) {
            if (ent.emoji && ent.interactDist && transformY < 5.0) {
                drawStationLabel3D(ctx, ent, drawStartX, drawStartY, spriteWidth, spriteHeight);
            } else if (ent.type !== 'prop') {
                drawEntityLabel3D(ctx, ent, drawStartX, drawStartY, spriteWidth, spriteHeight, transformY);
            }
        }
    });

    // Fin du repère caméra (chute / inclinaison en cas de mise à terre)
    ctx.restore();

    // 5 & 6. Premier plan : Outil externe actif ou Fusil à eau
    if (!isKnocked) {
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

    if (!lvl.isPlayerLockedInStation() && !isKnocked) {
        drawCrosshair(w, h, !lvl.canShoot());
    }

    // 7. Rendu de la Mini-carte 2D
    drawMiniMap();
}

function drawMiniMap() {
    const mw = miniMapCanvas.width;
    const mh = miniMapCanvas.height;
    const tile = mw / 16;
    const p = gameState.player;
    const lvl = getActiveLevel();
    const isBellAura = lvl.bossAuraType === 'bell';

    lvl.renderMiniMapBase(miniMapCtx, mw, mh, tile);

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
        const hitJitterX = isHit ? Math.sin(time * 65) * (w * 0.03) : 0;
        const hitJitterY = isHit ? -h * 0.03 : 0;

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
        const drawers = getActiveSpriteDrawers();
        const fallbackKey = isBoss ? (getActiveLevel().id === 2 ? 'school_bell' : 'boss') : 'erased_drawing';
        const drawer = drawers[ent.spriteId] || drawers[fallbackKey];
        if (drawer) {
            drawer(ctx, phase, isHit, w);
        }
        ctx.restore();

        // Éclaboussure d'eau lors d'un tir réussi
        if (isHit) {
            drawWaterSplashEffect(ctx, centerX, centerY + bobY, w, ent.hitFlash);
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
    } else if ((ent.type === 'worry_gaze' || ent.type === 'worry_rumor' || ent.type === 'bell_wave') && typeof drawLevel2Projectile === 'function') {
        drawLevel2Projectile(ctx, ent, centerX, centerY, w, h);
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
        const isBell = getActiveLevel().bossAuraType === 'bell';
        const isTelegraph = (ent.telegraphTimer || 0) > 0 || (ent.bellSlamTelegraph || 0) > 0;
        if (depth < 10.5) {
            const fontSize = Math.max(10, Math.min(18, Math.floor(w * 0.145)));
            ctx.font = `bold ${fontSize}px monospace`;
            ctx.textAlign = 'center';

            const prefix = isTelegraph ? '⚡💥 ' : (ent.alerted ? '❗ ' : '');
            const displayLabel = `${prefix}${ent.label}`;
            const textWidth = ctx.measureText(displayLabel).width + 10;
            const labelTopY = Math.max(4, Math.floor(centerY - h * 0.50 - fontSize - 10));

            ctx.fillStyle = isTelegraph
                ? 'rgba(153, 27, 27, 0.96)'
                : (isBoss
                    ? (isBell ? 'rgba(69, 26, 3, 0.92)' : 'rgba(15, 23, 62, 0.92)')
                    : (ent.alerted ? 'rgba(127, 29, 29, 0.90)' : 'rgba(15, 23, 42, 0.85)'));
            ctx.fillRect(centerX - textWidth / 2, labelTopY, textWidth, fontSize + 6);
            if (isTelegraph) {
                ctx.strokeStyle = '#fde047';
                ctx.lineWidth = 2.0;
                ctx.strokeRect(centerX - textWidth / 2, labelTopY, textWidth, fontSize + 6);
            } else if (isBoss) {
                ctx.strokeStyle = gameState.bossEnraged ? '#f87171' : (isBell ? '#fbbf24' : '#60a5fa');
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
                    ? (gameState.bossEnraged ? '#fde047' : (isBell ? '#fde68a' : '#bae6fd'))
                    : (ent.alerted ? '#fecaca' : '#fca5a5'));
            ctx.fillText(displayLabel, centerX, labelTopY + fontSize + 1);

            if (ent.hp < ent.maxHp) {
                const barW = Math.min(textWidth, Math.max(28, w * 0.48));
                const barX = centerX - barW / 2;
                const barY = labelTopY + fontSize + 8;
                const hpRatio = Math.max(0, ent.hp / ent.maxHp);

                ctx.fillStyle = 'rgba(15, 23, 42, 0.9)';
                ctx.fillRect(barX, barY, barW, 4);
                ctx.fillStyle = isBoss ? (gameState.bossEnraged ? '#ef4444' : (isBell ? '#f59e0b' : '#3b82f6')) : '#38bdf8';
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
    const recoil = p.shootAnim * 5;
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

    const pulseAlpha = isBoiling ? 0.65 + Math.sin(performance.now() * 0.015) * 0.35 : 1;
    ctx.strokeStyle = disabled
        ? '#94a3b8'
        : (isBoiling
            ? `rgba(239, 68, 68, ${pulseAlpha.toFixed(2)})`
            : (hasTargetLock ? '#4ade80' : '#22d3ee'));
    ctx.lineWidth = hasTargetLock ? 2.4 : 2;
    traceCross();
    ctx.stroke();

    if (!disabled && !isBoiling) {
        ctx.fillStyle = hasTargetLock ? '#bef264' : '#e0f2fe';
        ctx.beginPath();
        ctx.arc(cx, cy, 1.8, 0, Math.PI * 2);
        ctx.fill();
    }
    ctx.restore();
}
