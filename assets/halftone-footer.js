// Halftone Wordmark Interactive Footer Engine (Bar Luna Llena)
(function (global) {
    function hwfHex(hex) {
        const m = /^#?([0-9a-f]{3}|[0-9a-f]{6})$/i.exec((hex || '').trim());
        if (!m) return null;
        const h = m[1].length === 3 ? m[1].split('').map(c => c + c).join('') : m[1];
        return [parseInt(h.slice(0, 2), 16), parseInt(h.slice(2, 4), 16), parseInt(h.slice(4, 6), 16)];
    }

    function hwfRadius(coverage, gap) {
        const c = coverage < 0 ? 0 : coverage > 1 ? 1 : coverage;
        return Math.sqrt(c) * gap * 0.56;
    }

    function hwfStep(x, y, vx, vy, hx, hy, px, py, r) {
        const dx = x - px;
        const dy = y - py;
        const d2 = dx * dx + dy * dy;
        if (r > 0 && d2 < r * r) {
            const d = Math.sqrt(d2) + 0.001;
            const f = (1 - d / r) * 2.6;
            vx += (dx / d) * f;
            vy += (dy / d) * f;
        }
        vx = (vx + (hx - x) * 0.05) * 0.84;
        vy = (vy + (hy - y) * 0.05) * 0.84;
        return [x + vx, y + vy, vx, vy];
    }

    function hwfWarmth(x, y, hx, hy, span) {
        const d = Math.hypot(x - hx, y - hy);
        return span > 0 ? Math.min(1, d / span) : 0;
    }

    function hwfFitSize(measured, width) {
        return measured > 0 ? (width / measured) * 100 : 0;
    }

    function createHalftoneInstance(rootId, canvasId, customConfig = {}) {
        const root = document.getElementById(rootId);
        const canvas = document.getElementById(canvasId);
        if (!root || !canvas) return null;
        const ctx = canvas.getContext('2d');
        if (!ctx) return null;

        const isSmall = window.innerWidth < 768;
        const config = Object.assign({
            textPart: 'Luna llena ',
            moonPart: '🌛',
            fontFamily: '"Plus Jakarta Sans", "Outfit", "Inter", -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif',
            fontWeight: 800,
            dotGap: isSmall ? 5 : 6,
            radius: isSmall ? 65 : 85,
            crop: 0.16,
            grain: 0.35,
            colors: {
                background: '#060C1C',
                ink: '#F3EFE6',
                moon: '#FFCD2D',
                warm: '#FF851B'
            }
        }, customConfig);

        const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
        const snowParam = new URLSearchParams(window.location.search).get('snow');
        const currentMonth = new Date().getMonth(); // 0=Ene, 1=Feb, 10=Nov, 11=Dic
        const snowSeason = snowParam === '1' ? true : snowParam === '0' ? false : (currentMonth >= 10 || currentMonth <= 1);
        let w = 0, h = 0, dpr = 1;
        let px = -1e5, py = -1e5;
        let raf = 0;
        let visible = true;
        let awake = true;
        let ring = { x: 0, y: 0, t: -1 };
        let dots = new Float32Array(0);
        let count = 0;
        let grainTile = null;
        let moonEyeAnchor = null;
        let flakes = [];
        let snowTop = 0;
        let snowDrift = [];
        const ink = hwfHex(config.colors.ink) || [243, 239, 230];
        const moonColor = hwfHex(config.colors.moon) || [255, 205, 45];
        const warm = hwfHex(config.colors.warm) || [255, 133, 27];

        const layout = () => {
            const rect = root.getBoundingClientRect();
            if (rect.width <= 10 || rect.height <= 10) return;
            w = Math.max(1, Math.round(rect.width));
            h = Math.max(1, Math.round(rect.height));
            dpr = Math.min(window.devicePixelRatio || 1, 2);
            canvas.width = Math.round(w * dpr);
            canvas.height = Math.round(h * dpr);

            const mask = document.createElement('canvas');
            mask.width = w;
            mask.height = h;
            const m = mask.getContext('2d', { willReadFrequently: true });
            if (!m) return;

            const emojiFallback = ', "Apple Color Emoji", "Segoe UI Emoji", "Noto Color Emoji", sans-serif';
            const face = config.fontWeight + ' 100px ' + config.fontFamily + emojiFallback;
            m.font = face;

            const wText100 = m.measureText(config.textPart).width;
            const wMoon100 = m.measureText(config.moonPart).width;
            const totalW100 = wText100 + wMoon100;
            const isCompact = w < 768;
            const widthRatio = isCompact ? 0.96 : 0.94;
            const scaleY = config.verticalStretch ? (isCompact ? config.verticalStretch : 1.06) : 1;
            const fit = hwfFitSize(totalW100, w * widthRatio);

            m.font = config.fontWeight + ' ' + fit + 'px ' + config.fontFamily + emojiFallback;
            const wText = m.measureText(config.textPart).width;
            const wMoon = m.measureText(config.moonPart).width;
            const totalW = wText + wMoon;
            const box = m.measureText(config.textPart + config.moonPart);
            const cap = (box.actualBoundingBoxAscent || fit * 0.72) * scaleY;
            const c = Math.max(0, Math.min(0.6, config.crop));
            const startX = (w - totalW) / 2;
            const moonStartX = startX + wText;
            const posY = config.centerVertically ? Math.round((h + cap) / 2) : (h + cap * c);

            m.clearRect(0, 0, w, h);
            m.fillStyle = '#000000';
            m.textBaseline = 'alphabetic';
            if (scaleY !== 1) {
                m.save();
                m.translate(0, posY);
                m.scale(1, scaleY);
                m.fillText(config.textPart, startX, 0);
                m.fillText(config.moonPart, moonStartX, 0);
                m.restore();
            } else {
                m.fillText(config.textPart, startX, posY);
                m.fillText(config.moonPart, moonStartX, posY);
            }

            const img = m.getImageData(0, 0, w, h).data;
            const activeDotGap = (typeof config.mobileDotGap === 'number' && isCompact) ? config.mobileDotGap : config.dotGap;
            const gap = Math.max(3, activeDotGap);
            const cols = Math.ceil(w / gap);
            const rows = Math.ceil(h / gap);
            const tmp = [];

            moonEyeAnchor = null;
            if (config.moonEye) {
                const moonXMin = Math.max(0, Math.floor(moonStartX - gap * 0.35));
                let moonMinY = h, moonMaxY = 0;
                for (let y = 0; y < h; y++) {
                    const rowOff = y * w;
                    for (let x = moonXMin; x < w; x++) {
                        if (img[(rowOff + x) * 4 + 3] > 128) {
                            if (y < moonMinY) moonMinY = y;
                            if (y > moonMaxY) moonMaxY = y;
                            break;
                        }
                    }
                }
                if (moonMaxY > moonMinY) {
                    const moonH = moonMaxY - moonMinY;
                    const targetY = Math.min(h - 1, Math.max(0, Math.round(moonMinY + moonH * 0.37)));
                    const targetOff = targetY * w;
                    let rowMinX = w, rowMaxX = 0;
                    for (let x = moonXMin; x < w; x++) {
                        if (img[(targetOff + x) * 4 + 3] > 128) {
                            if (x < rowMinX) rowMinX = x;
                            if (x > rowMaxX) rowMaxX = x;
                        }
                    }
                    if (rowMaxX > rowMinX) {
                        const rowW = rowMaxX - rowMinX;
                        moonEyeAnchor = {
                            x: rowMinX + rowW * 0.34,
                            y: targetY,
                            rx: Math.max(5.5, rowW * 0.14),
                            ry: Math.max(3.8, moonH * 0.045),
                            dotIdx: -1
                        };
                    }
                }
            }

            let bestEyeDist = Infinity;
            for (let gy = 0; gy < rows; gy++) {
                for (let gx = 0; gx < cols; gx++) {
                    let sum = 0;
                    for (let sy = 0; sy < 3; sy++) {
                        for (let sx = 0; sx < 3; sx++) {
                            const x = Math.min(w - 1, Math.floor(gx * gap + ((sx + 0.5) * gap) / 3));
                            const y = Math.min(h - 1, Math.floor(gy * gap + ((sy + 0.5) * gap) / 3));
                            sum += img[(y * w + x) * 4 + 3];
                        }
                    }
                    const cov = sum / (9 * 255);
                    if (cov < 0.06) continue;
                    const hx = gx * gap + gap / 2;
                    const hy = gy * gap + gap / 2;

                    const isMoon = hx >= (moonStartX - gap * 0.35);
                    const baseColor = isMoon ? moonColor : ink;
                    const dotRadius = hwfRadius(cov, gap);

                    if (isMoon && moonEyeAnchor) {
                        const d2 = (hx - moonEyeAnchor.x) * (hx - moonEyeAnchor.x) + (hy - moonEyeAnchor.y) * (hy - moonEyeAnchor.y);
                        if (d2 < bestEyeDist) {
                            bestEyeDist = d2;
                            moonEyeAnchor.dotIdx = tmp.length / 10;
                        }
                    }

                    tmp.push(hx, hy, 0, 0, hx, hy, dotRadius, baseColor[0], baseColor[1], baseColor[2]);
                }
            }
            dots = new Float32Array(tmp);
            count = tmp.length / 10;

            const wordmarkTopY = Math.max(0, Math.round(posY - cap));
            snowTop = Math.max(0, wordmarkTopY - 56);

            if (!reduced && snowSeason) {
                const flakeCount = w < 640 ? 22 : 38;
                const bandH = Math.max(80, h - snowTop);
                flakes = Array.from({ length: flakeCount }, () => ({
                    x: Math.random() * w,
                    y: snowTop + Math.random() * bandH,
                    r: 4.5 + Math.random() * 4.8,
                    vy: 0.3 + Math.random() * 0.42,
                    phase: Math.random() * Math.PI * 2,
                    angle: Math.random() * Math.PI * 2,
                    spin: (Math.random() - 0.5) * 0.014,
                    alpha: 0.42 + Math.random() * 0.46,
                }));

                const step = 6;
                snowDrift = [];
                for (let x = 0; x <= w + step; x += step) {
                    const wave =
                        Math.sin(x * 0.016) * 2.1 +
                        Math.sin(x * 0.043 + 1.4) * 1.25 +
                        Math.sin(x * 0.095 + 2.7) * 0.6;
                    snowDrift.push([x, h - Math.max(4, 7 + wave)]);
                }
            } else {
                flakes = [];
                snowDrift = [];
            }

            grainTile = document.createElement('canvas');
            grainTile.width = 256;
            grainTile.height = 256;
            const g = grainTile.getContext('2d');
            if (g) {
                const id = g.createImageData(256, 256);
                for (let i = 0; i < id.data.length; i += 4) {
                    const v = Math.random() * 255;
                    id.data[i] = id.data[i + 1] = id.data[i + 2] = v;
                    id.data[i + 3] = Math.random() < 0.5 ? 0 : 255;
                }
                g.putImageData(id, 0, 0);
            }
            awake = true;
        };

        const draw = (now) => {
            if (w <= 0 || h <= 0) return;
            ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
            ctx.fillStyle = config.colors.background;
            ctx.fillRect(0, 0, w, h);

            const r = !reduced ? Math.max(0, config.radius) : 0;
            const ringAge = ring.t < 0 ? 1e9 : now - ring.t;
            const ringR = ringAge * 0.9;
            let moving = false;
            for (let i = 0; i < count; i++) {
                const j = i * 10;
                let x = dots[j];
                let y = dots[j + 1];
                let vx = dots[j + 2];
                let vy = dots[j + 3];
                const hx = dots[j + 4];
                const hy = dots[j + 5];
                const dotR = dots[j + 6];
                const baseR = dots[j + 7];
                const baseG = dots[j + 8];
                const baseB = dots[j + 9];

                if (!reduced) {
                    if (ringAge < 900) {
                        const dx = hx - ring.x;
                        const dy = hy - ring.y;
                        const d = Math.sqrt(dx * dx + dy * dy) + 0.001;
                        const band = 1 - Math.min(1, Math.abs(d - ringR) / 26);
                        if (band > 0) {
                            const f = band * 3.2 * (1 - ringAge / 900);
                            vx += (dx / d) * f;
                            vy += (dy / d) * f;
                        }
                    }
                    const s = hwfStep(x, y, vx, vy, hx, hy, px, py, r);
                    x = s[0];
                    y = s[1];
                    vx = s[2];
                    vy = s[3];
                    if (Math.abs(vx) + Math.abs(vy) > 0.02 || Math.abs(x - hx) + Math.abs(y - hy) > 0.05) moving = true;
                    else {
                        x = hx;
                        y = hy;
                        vx = 0;
                        vy = 0;
                    }
                    dots[j] = x;
                    dots[j + 1] = y;
                    dots[j + 2] = vx;
                    dots[j + 3] = vy;
                }

                const k = hwfWarmth(x, y, hx, hy, 28);
                ctx.fillStyle = k > 0.02
                    ? 'rgb(' +
                    Math.round(baseR + (warm[0] - baseR) * k) + ',' +
                    Math.round(baseG + (warm[1] - baseG) * k) + ',' +
                    Math.round(baseB + (warm[2] - baseB) * k) + ')'
                    : 'rgb(' + baseR + ',' + baseG + ',' + baseB + ')';

                ctx.beginPath();
                ctx.arc(x, y, dotR, 0, 6.2832);
                ctx.fill();
            }

            if (moonEyeAnchor && moonEyeAnchor.dotIdx >= 0) {
                const ej = moonEyeAnchor.dotIdx * 10;
                const dx = dots[ej] - dots[ej + 4];
                const dy = dots[ej + 1] - dots[ej + 5];
                const ex = moonEyeAnchor.x + dx;
                const ey = moonEyeAnchor.y + dy;
                const rx = moonEyeAnchor.rx;
                const ry = moonEyeAnchor.ry;

                ctx.save();
                ctx.beginPath();
                ctx.moveTo(ex - rx, ey - ry * 0.25);
                ctx.quadraticCurveTo(ex, ey + ry * 1.15, ex + rx, ey - ry * 0.25);
                ctx.strokeStyle = config.colors.background || '#060C1C';
                ctx.lineWidth = Math.max(2.2, ry * 0.52);
                ctx.lineCap = 'round';
                ctx.stroke();
                ctx.restore();
            }

            if (flakes.length > 0) {
                const t = now * 0.001;
                ctx.save();
                ctx.lineCap = 'round';
                ctx.lineJoin = 'round';
                for (let i = 0; i < flakes.length; i++) {
                    const f = flakes[i];
                    f.y += f.vy;
                    f.x += Math.sin(t + f.phase) * 0.24;
                    f.angle += f.spin;
                    if (f.y > h + f.r + 4) {
                        f.y = snowTop;
                        f.x = Math.random() * w;
                    } else if (f.x < -f.r - 4) {
                        f.x = w + f.r + 4;
                    } else if (f.x > w + f.r + 4) {
                        f.x = -f.r - 4;
                    }
                    const fadeIn = Math.min(1, Math.max(0, (f.y - snowTop) / 48));
                    const fadeOut = Math.min(1, Math.max(0, (h - f.y) / 28));
                    const a = (f.alpha * fadeIn * fadeOut).toFixed(3);
                    const s = f.r;
                    ctx.save();
                    ctx.translate(f.x, f.y);
                    ctx.rotate(f.angle);
                    ctx.strokeStyle = `rgba(253, 253, 252, ${a})`;
                    ctx.fillStyle = `rgba(253, 253, 252, ${a})`;
                    ctx.lineWidth = Math.max(1, s * 0.17);
                    ctx.beginPath();
                    for (let k = 0; k < 6; k++) {
                        const ang = (k * Math.PI) / 3;
                        const ca = Math.cos(ang);
                        const sa = Math.sin(ang);
                        ctx.moveTo(ca * s * 0.28, sa * s * 0.28);
                        ctx.lineTo(ca * s, sa * s);
                        const bx = ca * s * 0.64;
                        const by = sa * s * 0.64;
                        const bLen = s * 0.28;
                        ctx.moveTo(bx, by);
                        ctx.lineTo(bx + Math.cos(ang - 0.65) * bLen, by + Math.sin(ang - 0.65) * bLen);
                        ctx.moveTo(bx, by);
                        ctx.lineTo(bx + Math.cos(ang + 0.65) * bLen, by + Math.sin(ang + 0.65) * bLen);
                    }
                    for (let k = 0; k < 6; k++) {
                        const ang1 = (k * Math.PI) / 3;
                        const ang2 = ((k + 1) * Math.PI) / 3;
                        ctx.moveTo(Math.cos(ang1) * s * 0.34, Math.sin(ang1) * s * 0.34);
                        ctx.lineTo(Math.cos(ang2) * s * 0.34, Math.sin(ang2) * s * 0.34);
                    }
                    ctx.stroke();
                    ctx.beginPath();
                    ctx.arc(0, 0, Math.max(0.8, s * 0.12), 0, 6.2832);
                    ctx.fill();
                    ctx.restore();
                }
                ctx.restore();
            }

            if (snowDrift.length > 1) {
                const grad = ctx.createLinearGradient(0, h - 11, 0, h);
                grad.addColorStop(0, 'rgba(238, 245, 255, 0.96)');
                grad.addColorStop(1, 'rgba(196, 216, 242, 0.92)');
                ctx.save();
                ctx.fillStyle = grad;
                ctx.beginPath();
                ctx.moveTo(0, h);
                for (let i = 0; i < snowDrift.length; i++) {
                    ctx.lineTo(snowDrift[i][0], snowDrift[i][1]);
                }
                ctx.lineTo(w, h);
                ctx.closePath();
                ctx.fill();
                ctx.restore();
            }

            if (grainTile && config.grain > 0) {
                ctx.globalAlpha = Math.min(1, config.grain) * 0.09;
                ctx.globalCompositeOperation = 'overlay';
                const pattern = ctx.createPattern(grainTile, 'repeat');
                if (pattern) {
                    ctx.fillStyle = pattern;
                    ctx.fillRect(0, 0, w, h);
                }
                ctx.globalAlpha = 1;
                ctx.globalCompositeOperation = 'source-over';
            }

            awake = moving || ringAge < 900 || px > -1e4 || flakes.length > 0;
        };

        const loop = (now) => {
            raf = 0;
            if (!visible) return;
            draw(now);
            if (awake) raf = requestAnimationFrame(loop);
        };

        const wake = () => {
            awake = true;
            if (!raf && visible) raf = requestAnimationFrame(loop);
        };

        const toLocal = (e) => {
            const b = canvas.getBoundingClientRect();
            return [e.clientX - b.left, e.clientY - b.top];
        };

        const onMove = (e) => {
            const p = toLocal(e);
            px = p[0];
            py = p[1];
            wake();
        };

        const onLeave = () => {
            px = -1e5;
            py = -1e5;
            wake();
        };

        const onDown = (e) => {
            if (reduced) return;
            const p = toLocal(e);
            ring = { x: p[0], y: p[1], t: performance.now() };
            wake();
        };

        let initialized = false;
        const ensureInit = () => {
            if (!initialized) {
                initialized = true;
                layout();
                draw(performance.now());
            }
        };

        root.addEventListener('pointermove', onMove);
        root.addEventListener('pointerleave', onLeave);
        root.addEventListener('pointerdown', onDown);

        const ro = new ResizeObserver(() => {
            if (initialized) {
                layout();
                wake();
            }
        });
        ro.observe(root);

        const io = new IntersectionObserver((entries) => {
            visible = entries[0] ? entries[0].isIntersecting : false;
            if (visible) {
                ensureInit();
                wake();
            }
        });
        io.observe(root);

        return {
            layout: () => { ensureInit(); layout(); draw(performance.now()); },
            wake,
            canvas,
            root
        };
    }

    global.createHalftoneInstance = createHalftoneInstance;
})(window);
