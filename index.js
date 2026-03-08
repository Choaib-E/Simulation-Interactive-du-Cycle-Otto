    // ═══════════════════════════════════════════════
    //  TRANSLATIONS
    // ═══════════════════════════════════════════════
    const i18n = {
        fr: {
            header_label: "Thermodynamique — Moteur à Combustion Interne",
            subtitle:     "Simulation Interactive & Analyse des Performances",
            pv_title:     "📊 Diagramme P-V",
            btn_start:    "▶ Démarrer",
            btn_stop:     "⏹ Arrêter",
            params_title: "⚙️ Paramètres du Cycle",
            param_r:      "Taux de compression (r)",
            param_t1:     "Température initiale T₁",
            param_p1:     "Pression initiale P₁",
            param_gamma:  "Coefficient γ (gamma)",
            param_q:      "Chaleur apportée Q",
            phases_title: "🔄 Phases du Cycle",
            ph1_name: "Compression Adiabatique",
            ph1_desc: "Le piston comprime le mélange air-essence. Température et pression augmentent sans échange de chaleur (Q = 0).",
            ph2_name: "Combustion Isochore",
            ph2_desc: "L'étincelle déclenche la combustion instantanée. La pression augmente fortement à volume constant.",
            ph3_name: "Détente Adiabatique",
            ph3_desc: "Les gaz chauds se détendent en poussant le piston. Température et pression diminuent.",
            ph4_name: "Échappement Isochore",
            ph4_desc: "Les gaz brûlés sont évacués. La pression chute à volume constant pour revenir à l'état initial.",
            perf_title: "📈 Performances",
            res_eff:    "Rendement thermique",
            res_work:   "Travail net W",
            res_tmax:   "Température max",
            res_pmax:   "Pression max",
            theory_title: "📚 Théorie du Cycle Otto",
            th1_title: "Principe de Fonctionnement",
            th1_text:  "Le cycle Otto est le cycle thermodynamique théorique des moteurs à essence. Il se compose de quatre transformations : deux adiabatiques et deux isochores (à volume constant).",
            th2_title: "Rendement Théorique",
            th2_text:  "Le rendement dépend uniquement du taux de compression et du coefficient γ :",
            th2_text2: "Plus le taux de compression est élevé, meilleur est le rendement.",
            th3_title: "Applications Industrielles",
            th3_text:  "Utilisé dans les moteurs à allumage commandé (essence), motos, automobiles et avions légers. Les taux de compression varient de 8:1 à 12:1 en pratique.",
            dev_title:        "// Développeur du Projet",
            dev_name_label:   "Nom",
            dev_email_label:  "Email",
            dev_phone_label:  "Téléphone",
            copyright: "© 2026 — Cycle Otto Simulation — Tous droits réservés",
            // animation labels
            phase_names:   ['', 'Compression  1→2', 'Combustion  2→3', 'Détente  3→4', 'Échappement  4→1'],
            phase_details: ['', 'Adiabatique — Q = 0', 'Isochore — volume constant', 'Adiabatique — travail sur le piston', 'Isochore — évacuation des gaz'],
            // canvas
            canvas_v: "Volume (m³)",
            canvas_p: "Pression (kPa)",
            // theme
            theme_label: "Thème",
        },
        en: {
            header_label: "Thermodynamics — Internal Combustion Engine",
            subtitle:     "Interactive Simulation & Performance Analysis",
            pv_title:     "📊 P-V Diagram",
            btn_start:    "▶ Start",
            btn_stop:     "⏹ Stop",
            params_title: "⚙️ Cycle Parameters",
            param_r:      "Compression ratio (r)",
            param_t1:     "Initial temperature T₁",
            param_p1:     "Initial pressure P₁",
            param_gamma:  "Heat capacity ratio γ",
            param_q:      "Heat input Q",
            phases_title: "🔄 Cycle Phases",
            ph1_name: "Adiabatic Compression",
            ph1_desc: "The piston compresses the air-fuel mixture. Temperature and pressure increase with no heat exchange (Q = 0).",
            ph2_name: "Isochoric Combustion",
            ph2_desc: "The spark triggers instantaneous combustion. Pressure rises sharply at constant volume.",
            ph3_name: "Adiabatic Expansion",
            ph3_desc: "Hot gases expand, pushing the piston down. Temperature and pressure decrease.",
            ph4_name: "Isochoric Exhaust",
            ph4_desc: "Burned gases are expelled. Pressure drops at constant volume, returning to the initial state.",
            perf_title: "📈 Performance",
            res_eff:    "Thermal efficiency",
            res_work:   "Net work W",
            res_tmax:   "Max temperature",
            res_pmax:   "Max pressure",
            theory_title: "📚 Otto Cycle Theory",
            th1_title: "Operating Principle",
            th1_text:  "The Otto cycle is the theoretical thermodynamic cycle of gasoline engines. It consists of four processes: two adiabatic and two isochoric (constant volume).",
            th2_title: "Theoretical Efficiency",
            th2_text:  "Efficiency depends solely on the compression ratio and γ:",
            th2_text2: "Higher compression ratio means better efficiency.",
            th3_title: "Industrial Applications",
            th3_text:  "Used in spark-ignition engines (gasoline), motorcycles, cars and light aircraft. Compression ratios typically range from 8:1 to 12:1.",
            dev_title:        "// Project Developer",
            dev_name_label:   "Name",
            dev_email_label:  "Email",
            dev_phone_label:  "Phone",
            copyright: "© 2026 — Otto Cycle Simulation — All rights reserved",
            // animation labels
            phase_names:   ['', 'Compression  1→2', 'Combustion  2→3', 'Expansion  3→4', 'Exhaust  4→1'],
            phase_details: ['', 'Adiabatic — Q = 0', 'Isochoric — constant volume', 'Adiabatic — work on piston', 'Isochoric — exhaust gases'],
            // canvas
            canvas_v: "Volume (m³)",
            canvas_p: "Pressure (kPa)",
            // theme
            theme_label: "Theme",
        }
    };

    let lang  = 'fr';
    let theme = 'dark';

    function applyLang() {
        const t = i18n[lang];
        document.querySelectorAll('[data-i18n]').forEach(el => {
            const key = el.getAttribute('data-i18n');
            if (t[key] !== undefined) el.textContent = t[key];
        });
        document.getElementById('langLabel').textContent  = lang === 'fr' ? 'EN' : 'FR';
        document.getElementById('themeLabel').textContent = t.theme_label;
        document.documentElement.lang = lang;
    }

    // ═══════════════════════════════════════════════
    //  PHYSICS
    // ═══════════════════════════════════════════════
    const R_gas = 0.287, m = 0.001;
    let compressionRatio = 8, T1 = 300, P1 = 100, gamma = 1.4, Q_in = 500;
    let isAnimating = false, animationProgress = 0, currentPhaseNum = 1;
    let rafId = null, points = {};

    // ═══════════════════════════════════════════════
    //  CANVAS
    // ═══════════════════════════════════════════════
    const canvas = document.getElementById('pvCanvas');
    const ctx    = canvas.getContext('2d');

    function resizeCanvas() {
        const dpr  = window.devicePixelRatio || 1;
        const rect = canvas.getBoundingClientRect();
        canvas.width  = rect.width  * dpr;
        canvas.height = rect.height * dpr;
        ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
        if (points.p1) drawDiagram();
    }

    resizeCanvas();
    window.addEventListener('resize', resizeCanvas);

    // ═══════════════════════════════════════════════
    //  SLIDERS
    // ═══════════════════════════════════════════════
    function bindSlider(id, setter, decimals, displayId) {
        document.getElementById(id).addEventListener('input', function () {
            const val = parseFloat(this.value);
            setter(val);
            document.getElementById(displayId).textContent = decimals > 0 ? val.toFixed(decimals) : val;
            calculateCycle();
        });
    }

    bindSlider('compressionRatio', v => compressionRatio = v, 1, 'crValue');
    bindSlider('initialTemp',      v => T1    = v,            0, 't1Value');
    bindSlider('initialPressure',  v => P1    = v,            0, 'p1Value');
    bindSlider('gamma',            v => gamma = v,            2, 'gammaValue');
    bindSlider('heatInput',        v => Q_in  = v,            0, 'qValue');

    // ═══════════════════════════════════════════════
    //  BUTTONS
    // ═══════════════════════════════════════════════
    document.getElementById('animateBtn').addEventListener('click', () => {
        isAnimating = true;
        currentPhaseNum   = 1;
        animationProgress = 0;
        if (rafId) cancelAnimationFrame(rafId);
        animate();
    });

    document.getElementById('stopBtn').addEventListener('click', () => {
        isAnimating = false;
        if (rafId) cancelAnimationFrame(rafId);
    });

    // ── Theme toggle ──
    document.getElementById('themeToggle').addEventListener('click', function () {
        theme = theme === 'dark' ? 'light' : 'dark';
        document.documentElement.setAttribute('data-theme', theme);
        const icon = theme === 'dark' ? '🌓' : '☀️';
        this.innerHTML = icon + ' <span id="themeLabel">' + i18n[lang].theme_label + '</span>';
        drawDiagram();
    });

    // ── Language toggle ──
    document.getElementById('langToggle').addEventListener('click', function () {
        lang = lang === 'fr' ? 'en' : 'fr';
        applyLang();
        // refresh animation text if running
        if (isAnimating) {
            const t = i18n[lang];
            document.getElementById('currentPhase').textContent = t.phase_names[currentPhaseNum]  || '';
            document.getElementById('phaseDetail').textContent  = t.phase_details[currentPhaseNum] || '';
        }
    });

    // ═══════════════════════════════════════════════
    //  THERMODYNAMICS
    // ═══════════════════════════════════════════════
    function calculateCycle() {
        const V1 = (m * R_gas * T1) / P1;
        const V2 = V1 / compressionRatio;
        const T2 = T1 * Math.pow(compressionRatio, gamma - 1);
        const P2 = P1 * Math.pow(compressionRatio, gamma);
        const Cv = R_gas / (gamma - 1);
        const T3 = T2 + (Q_in / (m * Cv));
        const P3 = P2 * (T3 / T2);
        const T4 = T3 / Math.pow(compressionRatio, gamma - 1);
        const P4 = P3 / Math.pow(compressionRatio, gamma);

        points = {
            p1: { V: V1, P: P1, T: T1 },
            p2: { V: V2, P: P2, T: T2 },
            p3: { V: V2, P: P3, T: T3 },
            p4: { V: V1, P: P4, T: T4 }
        };

        const W_net = Q_in - (m * Cv * (T4 - T1));
        const eff   = (1 - Math.pow(1 / compressionRatio, gamma - 1)) * 100;

        document.getElementById('efficiency').textContent  = eff.toFixed(1);
        document.getElementById('work').textContent        = W_net.toFixed(1);
        document.getElementById('maxTemp').textContent     = Math.round(T3);
        document.getElementById('maxPressure').textContent = Math.round(P3);

        drawDiagram();
    }

    // ═══════════════════════════════════════════════
    //  DRAWING
    // ═══════════════════════════════════════════════
    function getC() {
        return theme === 'dark'
            ? { grid: 'rgba(0,229,255,0.06)', axis: 'rgba(0,229,255,0.65)', txt: 'rgba(205,214,244,0.7)', tick: 'rgba(205,214,244,0.45)' }
            : { grid: 'rgba(0,100,148,0.09)', axis: 'rgba(0,100,148,0.65)', txt: 'rgba(30,33,64,0.7)',    tick: 'rgba(30,33,64,0.45)' };
    }

    function drawDiagram() {
        if (!points.p1) return;
        const rect = canvas.getBoundingClientRect();
        const W = rect.width, H = rect.height;
        ctx.clearRect(0, 0, W, H);

        const ml = 65, mr = 22, mt = 24, mb = 52;
        const cw = W - ml - mr, ch = H - mt - mb;
        const C  = getC();

        const rawPmin = Math.min(points.p1.P, points.p4.P);
        const rawPmax = points.p3.P;
        const Prange  = rawPmax - rawPmin;
        const Pmin    = rawPmin - Prange * 0.22;
        const Pmax    = rawPmax + Prange * 0.1;
        const Vmin    = points.p2.V * 0.75;
        const Vmax    = points.p1.V * 1.12;

        const sx = V => ml + ((V - Vmin) / (Vmax - Vmin)) * cw;
        const sy = P => H - mb - ((P - Pmin) / (Pmax - Pmin)) * ch;

        // Grid
        ctx.strokeStyle = C.grid; ctx.lineWidth = 1;
        for (let i = 0; i <= 8; i++) {
            ctx.beginPath(); ctx.moveTo(ml + i * cw / 8, mt); ctx.lineTo(ml + i * cw / 8, H - mb); ctx.stroke();
            ctx.beginPath(); ctx.moveTo(ml, mt + i * ch / 8); ctx.lineTo(W - mr, mt + i * ch / 8); ctx.stroke();
        }

        // Axes
        ctx.strokeStyle = C.axis; ctx.lineWidth = 1.5;
        ctx.beginPath(); ctx.moveTo(ml, mt); ctx.lineTo(ml, H - mb); ctx.lineTo(W - mr, H - mb); ctx.stroke();

        // Arrowheads
        ctx.fillStyle = C.axis;
        ctx.beginPath(); ctx.moveTo(ml, mt - 1); ctx.lineTo(ml - 5, mt + 10); ctx.lineTo(ml + 5, mt + 10); ctx.closePath(); ctx.fill();
        ctx.beginPath(); ctx.moveTo(W - mr + 2, H - mb); ctx.lineTo(W - mr - 9, H - mb - 5); ctx.lineTo(W - mr - 9, H - mb + 5); ctx.closePath(); ctx.fill();

        // Axis labels
        const t = i18n[lang];
        ctx.fillStyle = C.txt; ctx.font = '500 12px Space Grotesk'; ctx.textAlign = 'center';
        ctx.fillText(t.canvas_v, ml + cw / 2, H - 12);
        ctx.save(); ctx.translate(14, mt + ch / 2); ctx.rotate(-Math.PI / 2);
        ctx.fillText(t.canvas_p, 0, 0); ctx.restore();

        // Tick labels
        ctx.font = '400 10px JetBrains Mono'; ctx.fillStyle = C.tick; ctx.textAlign = 'right';
        for (let i = 1; i <= 4; i++) {
            const pv = Pmin + i * (Pmax - Pmin) / 4;
            ctx.fillText(Math.round(pv), ml - 6, sy(pv) + 3);
        }

        // Cycle segments
        const ph   = currentPhaseNum;
        const prog = animationProgress;
        const p12 = isAnimating ? (ph === 1 ? Math.min((prog % 0.25) * 4, 1) : (ph > 1 ? 1 : 0)) : 1;
        const p23 = isAnimating ? (ph === 2 ? Math.min((prog % 0.25) * 4, 1) : (ph > 2 ? 1 : 0)) : 1;
        const p34 = isAnimating ? (ph === 3 ? Math.min((prog % 0.25) * 4, 1) : (ph > 3 ? 1 : 0)) : 1;
        const p41 = isAnimating ? (ph === 4 ? Math.min((prog % 0.25) * 4, 1) : (ph > 4 ? 1 : 0)) : 1;

        if (p12 > 0) drawAdiabatic(points.p1, points.p2, sx, sy, '#00e5ff', p12);
        if (p23 > 0) drawIsochore (points.p2, points.p3, sx, sy, '#ff1744', p23);
        if (p34 > 0) drawAdiabatic(points.p3, points.p4, sx, sy, '#ffd600', p34);
        if (p41 > 0) drawIsochore (points.p4, points.p1, sx, sy, '#00e676', p41);

        drawPoint(sx(points.p1.V), sy(points.p1.P), '1', '#00e5ff');
        drawPoint(sx(points.p2.V), sy(points.p2.P), '2', '#ff1744');
        drawPoint(sx(points.p3.V), sy(points.p3.P), '3', '#ffd600');
        drawPoint(sx(points.p4.V), sy(points.p4.P), '4', '#00e676');
    }

    function drawAdiabatic(p1, p2, sx, sy, color, progress) {
        const steps = 80, n = Math.round(steps * Math.min(progress, 1));
        if (n < 1) return;
        ctx.beginPath(); ctx.strokeStyle = color; ctx.lineWidth = 2.5;
        ctx.shadowBlur = 14; ctx.shadowColor = color;
        for (let i = 0; i <= n; i++) {
            const t = i / steps;
            const V = p1.V + t * (p2.V - p1.V);
            const P = p1.P * Math.pow(p1.V / V, gamma);
            i === 0 ? ctx.moveTo(sx(V), sy(P)) : ctx.lineTo(sx(V), sy(P));
        }
        ctx.stroke(); ctx.shadowBlur = 0;
    }

    function drawIsochore(p1, p2, sx, sy, color, progress) {
        const x = sx(p1.V), y1 = sy(p1.P), y2 = sy(p2.P);
        ctx.beginPath(); ctx.strokeStyle = color; ctx.lineWidth = 2.5;
        ctx.shadowBlur = 14; ctx.shadowColor = color;
        ctx.moveTo(x, y1); ctx.lineTo(x, y1 + (y2 - y1) * Math.min(progress, 1));
        ctx.stroke(); ctx.shadowBlur = 0;
    }

    function drawPoint(x, y, label, color) {
        ctx.shadowBlur = 18; ctx.shadowColor = color;
        ctx.fillStyle = color;
        ctx.beginPath(); ctx.arc(x, y, 6, 0, Math.PI * 2); ctx.fill();
        ctx.shadowBlur = 0;
        ctx.fillStyle = theme === 'dark' ? '#fff' : '#1e2140';
        ctx.font = 'bold 13px Bebas Neue'; ctx.textAlign = 'center';
        ctx.fillText(label, x, y - 13);
    }

    // ═══════════════════════════════════════════════
    //  ANIMATION LOOP
    // ═══════════════════════════════════════════════
    function animate() {
        if (!isAnimating) return;

        animationProgress += 0.0025;
        if (animationProgress >= 0.25 && currentPhaseNum === 1) currentPhaseNum = 2;
        if (animationProgress >= 0.50 && currentPhaseNum === 2) currentPhaseNum = 3;
        if (animationProgress >= 0.75 && currentPhaseNum === 3) currentPhaseNum = 4;
        if (animationProgress >= 1.00) { animationProgress = 0; currentPhaseNum = 1; }

        const t = i18n[lang];
        document.getElementById('currentPhase').textContent = t.phase_names[currentPhaseNum]  || '';
        document.getElementById('phaseDetail').textContent  = t.phase_details[currentPhaseNum] || '';

        drawDiagram();
        rafId = requestAnimationFrame(animate);
    }

    // ═══════════════════════════════════════════════
    //  INIT
    // ═══════════════════════════════════════════════
    applyLang();
    calculateCycle();
    setTimeout(() => { isAnimating = true; animate(); }, 500);