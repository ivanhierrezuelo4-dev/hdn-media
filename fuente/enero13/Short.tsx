import React from 'react';
import {AbsoluteFill, Audio, Easing, random, staticFile, useCurrentFrame} from 'remotion';
import {CAP, UI, bump, ip, mix, mod, sp, wob, zoomAt} from '../kit';
import {CORAL, CREAM, MINT, MONO, NIGHT, Nodo} from './Nodo';
import {PROPS} from './props';
import './utileria';
import {SETS} from './look/escenarios';
import {WEAR} from './look/accesorios';
import {FACES, HandP, mixFace, Nodo3} from './Nodo3';
import {Grain, Vignette, acting, anticipateKeys, shakeAt} from './pro';

// Interruptores del módulo nuevo: PRO = animación pro (actuación, grano, sacudida, iris, karaoke) · PRO3 = Nodo 3.0.
export const PRO = true, PRO3 = true;

// Intérprete de la plantilla: un Short es un JSON (shorts/<id>.json + tiempos de scripts/make.py).
// Tiempos ("at"): número = frame local de la escena · "c1" = caption 1 · "vo" = fin de la voz · "end" = fin · admite "c1+6", "end-20".
type At = number | string | undefined;
type Key = {at?: At} & Record<string, any>;
export type Scene = {
	bg?: string; set?: string; bgTo?: [string, At]; enter?: 'pop' | 'whip' | 'ink' | 'iris' | 'cut';
	cam?: Key[]; nodo?: Key[]; props?: (Key & {t: string; set?: Key[]})[];
	start: number; dur: number; voEnd: number; cues: {text: string; f: number; w0?: number; n?: number}[];
	words?: number[][]; habla?: boolean; sfx?: any[]; // words: [desde, hasta] en fotogramas de la escena · habla: Nodo mueve la boca con la voz
};
// look: identidad del video (paleta + escenario + accesorio de Nodo); cada escena puede pisarlo con bg / set / nodo.wear
export type Look = {bg?: string; set?: string; wear?: string[]};
export type ShortData = {id: string; title: string[]; handle?: string; look?: Look; fps: number; total: number; scenes: Scene[]};

const at = (sc: Scene, a: At, def = 0): number => {
	if (typeof a === 'number') return a;
	if (a == null) return def;
	const m = /^(c(\d+)|end|vo)([+-]\d+)?$/.exec(a);
	if (!m) throw new Error(`"at" inválido: ${a}`);
	return (m[2] ? sc.cues[+m[2]].f : m[1] === 'vo' ? sc.voEnd : sc.dur) + (+m[3] || 0);
};

// Fotogramas clave: los números viajan con resorte (overshoot), lo demás cambia de golpe.
const anim = (sc: Scene, keys: Key[], f: number) => {
	const o: Record<string, any> = {...keys[0]};
	let last = at(sc, keys[0].at);
	for (const k of keys.slice(1)) {
		const t = at(sc, k.at);
		if (f < t) break;
		const w = sp(f, t, k.damp ?? 12, k.stiff ?? 160);
		for (const [n, v] of Object.entries(k)) {
			if (n === 'at' || n === 'damp' || n === 'stiff') continue;
			o[n] = typeof v === 'number' && typeof o[n] === 'number' ? mix(o[n], v, w)
				: Array.isArray(v) && Array.isArray(o[n]) ? v.map((x, j) => mix(o[n][j], x, Math.min(1, w))) : v;
		}
		last = t;
	}
	return {o, last};
};

// [cielo arriba, cielo medio, horizonte, mar, línea]. Una emoción = un color de toda la escena.
const BG: Record<string, string[]> = {
	night: ['#080A22', '#1B1F4B', '#2A2F78', '#0E1030', MINT],
	alarm: ['#16081F', '#431534', '#8C2F41', '#1A0820', CORAL],
	think: ['#0A0D33', '#20277A', '#3B45B5', '#0C0F3A', MINT],
	warm: ['#06202E', '#0E4A54', '#1F8A7C', '#062028', MINT],
	dead: ['#0B0C13', '#20222C', '#343748', '#0A0B12', '#8A8FA8'],
	cold: ['#0A2238', '#1D5884', '#7CC3E6', '#0B2C48', '#E8FAFF'],
	violet: ['#12062A', '#3A1670', '#7B3FD6', '#150A30', '#C9A6FF'],
	sky: ['#0F3D78', '#3C86D6', '#9ED2F2', '#0B2C48', '#FFFFFF'],
	// paletas de tema (una por video da color propio al perfil; ver CATALOGO.md)
	arena: ['#2A1206', '#7A3A12', '#E08A3A', '#2A1408', '#FFD39A'],
	selva: ['#04140E', '#0E3B2A', '#2E8A5A', '#06180F', '#9EF0C0'],
	rosa: ['#1A0618', '#4A1240', '#C2457A', '#1A0717', '#FFB3D1'],
	oro: ['#140E04', '#4A3410', '#C79A3A', '#171006', '#FFE3A0'],
	lava: ['#1A0404', '#5A0E0A', '#E0482A', '#1C0606', '#FFB070'],
};
const SEA = 1235;
const wave = (y0: number, amp: number, len: number, ph: number) => {
	let d = '';
	for (let x = 0; x <= 1080; x += 40) d += `${x ? 'L' : 'M'}${x} ${(y0 + amp * Math.sin((x / len) * Math.PI * 2 + ph)).toFixed(1)}`;
	return d;
};

const Bg: React.FC<{name: string; set?: string; frame: number}> = ({name, set, frame}) => {
	const c = BG[name] ?? BG.night;
	const top = wave(SEA, 9, 430, frame / 22);
	return (
		<g>
			<linearGradient id={`sky-${name}`} gradientUnits="userSpaceOnUse" x1={0} y1={-200} x2={0} y2={SEA}>
				<stop offset={0} stopColor={c[0]} /><stop offset={0.6} stopColor={c[1]} /><stop offset={1} stopColor={c[2]} />
			</linearGradient>
			<rect x={-200} y={-300} width={1480} height={2500} fill={`url(#sky-${name})`} />
			{Array.from({length: 34}, (_, i) => {
				const x = random(`sx${i}`) * 1080, y = random(`sy${i}`) * (SEA - 80), o = 0.12 + random(`so${i}`) * 0.3 + wob(frame, 40 + i * 3, 0.1, i);
				return i % 7 ? <circle key={i} cx={x} cy={y} r={2 + random(`sr${i}`) * 3.5} fill={CREAM} opacity={o} />
					: <path key={i} d={`M${x - 10} ${y}H${x + 10}M${x} ${y - 10}V${y + 10}`} stroke={c[4]} strokeWidth={3.5} strokeLinecap="round" opacity={o + 0.2} />;
			})}
			{set && SETS[set]?.(c, frame)}
			{/* el mar de tinta de donde nace todo */}
			<path d={`${top}L1280 2200L-200 2200Z`} fill={c[3]} />
			<path d={top} fill="none" stroke={c[4]} strokeWidth={5} opacity={0.8} />
			{[[90, 12, 520, 1, 0.28], [220, 15, 640, 2.4, 0.18], [390, 17, 760, 4, 0.1]].map(([dy, a, l, ph, o]) => (
				<path key={dy} d={wave(SEA + dy, a, l, ph - frame / 30)} fill="none" stroke={c[4]} strokeWidth={4} strokeDasharray="170 90 60 130" opacity={o} />
			))}
			{['{ }', '</>', '01', '=>', '//'].map((g, i) => (
				<text key={g} x={70 + i * 210} y={1640 + random(`gy${i}`) * 200 + wob(frame, 60, 8, i)} fontFamily={MONO} fontSize={50 + random(`gs${i}`) * 30} fill={c[4]} opacity={0.13}>{g}</text>
			))}
		</g>
	);
};

// expr vieja -> cara de Nodo 3.0 (también acepta los nombres nuevos: feliz, curioso, triste, enojado, sorpresa, picaro, decidido)
const EXPR: Record<string, string> = {calma: 'calma', idea: 'curioso', alarma: 'sorpresa', panico: 'sorpresa', derrota: 'triste', triunfo: 'feliz'};
const faceOf = (e?: string) => FACES[EXPR[e ?? 'calma'] ?? e ?? 'calma'] ?? FACES.calma;

export const Nodo3View: React.FC<{sc: Scene; i: number; f: number; frame: number; wear: string[]; rim: string}> = ({sc, i, f, frame, wear, rim}) => {
	const keys = sc.nodo!;
	const xs: {at: number; v: number}[] = [], ys: {at: number; v: number}[] = [];
	let px = keys[0].x ?? 540, py = keys[0].y ?? 1255;
	for (const k of keys) {
		px = k.x ?? px; py = k.y ?? py;
		xs.push({at: at(sc, k.at), v: px}); ys.push({at: at(sc, k.at), v: py});
	}
	const posX = (g: number) => anim(sc, keys, g).o.x + anticipateKeys(g, xs);
	const posY = (g: number) => anim(sc, keys, g).o.y + anticipateKeys(g, ys, 0.08);
	const o = anim(sc, keys, f).o;
	const a = acting({frame: f, fps: 30, posX, posY, groundY: ys[0].v, seed: i * 37, still: !!o.still});
	// cara: mezcla con resorte desde la expresión anterior
	let prev = keys[0].expr, cur = prev, t0 = -99;
	for (const k of keys.slice(1)) {
		const t = at(sc, k.at);
		if (f < t) break;
		if (k.expr && k.expr !== cur) { prev = cur; cur = k.expr; t0 = t; }
	}
	const face = mixFace(faceOf(prev), faceOf(cur), Math.min(1, sp(f, t0, 14, 180)));
	// manos flotantes: point/aim del JSON = mano que señala; la otra descansa
	const pt = o.point ?? 0, side = Math.sign(pt) || 1, reach = Math.abs(pt), aim = o.aim ?? 0;
	const r = 120 + 110 * reach, ar = (aim * Math.PI) / 180, bob = wob(frame, 40, 6);
	const rest: HandP = {x: -side * 128, y: -62 + bob, r: -side * 14, pose: cur === 'triunfo' || cur === 'feliz' ? 'thumb' : 'open', s: 0.8};
	const point: HandP | undefined = reach > 0.05 ? {x: side * r * Math.cos(ar), y: -140 + r * Math.sin(ar) + bob * 0.5, r: side * (90 + aim), pose: 'point', s: 0.9} : undefined;
	const hands = side > 0 ? {r: point ?? {...rest, x: 128, r: 14}, l: rest} : {l: point ?? rest, r: {...rest, x: 128, r: 14}};
	// boca: solo en escenas donde habla Nodo ("habla": true), sílaba a sílaba con los tiempos de la voz
	const w = sc.habla ? (sc.words ?? []).findIndex(([a0, b0]) => f >= a0 && f < b0) : -1;
	const talk = w < 0 ? 0 : 0.35 + 0.65 * Math.abs(Math.sin((f - sc.words![w][0]) * 0.85));
	const W = (layer: string) => wear.map((x) => WEAR[x]).filter((x) => x && x.layer === layer).map((x, j) => <React.Fragment key={j}>{x.draw(frame)}</React.Fragment>);
	return (
		<Nodo3 id={`n${i}f${frame}`} f={frame} x={o.x + a.swayX} y={o.y} s={(o.s ?? 1) * a.breathe} sq={a.sy} lean={a.lean + (o.tilt ?? 0)}
			airK={Math.min(1, (1 - a.shadowK) / 0.6)} face={face} look={[(o.look?.[0] ?? 0) + a.lookX, o.look?.[1] ?? 0]} blink={a.blink}
			antDyn={a.antenna} antVib={o.expr === 'panico' ? 6 : 0} talk={talk} vowel={(['a', 'e', 'o', 'a', 'i', 'u'] as const)[Math.max(0, w) % 6]}
			hands={hands} rim={rim} hat={<g transform="translate(0 38) scale(0.92)">{W('head')}{W('front')}</g>} faceWear={<g transform="translate(-6 34)">{W('face')}</g>} />
	);
};

const SceneView: React.FC<{d: ShortData; i: number; f: number}> = ({d, i, f}) => {
	const sc = d.scenes[i], frame = sc.start + f;
	const cam = anim(sc, sc.cam ?? [{}], f).o;
	const z = (cam.z ?? 1) * (1 + 0.045 * (f / sc.dur)); // push-in lento: ningún plano queda quieto
	const look = d.look ?? {}, bg = sc.bg ?? look.bg ?? 'night', set = sc.set ?? look.set;
	if (set && set !== 'none' && !SETS[set]) throw new Error(`escenario desconocido: ${set}`);
	for (const w of look.wear ?? []) if (!WEAR[w]) throw new Error(`accesorio desconocido: ${w}`);
	const n = sc.nodo && anim(sc, sc.nodo, f);
	const vx = n ? n.o.x - anim(sc, sc.nodo!, f - 1).o.x : 0;
	const draw = (front: boolean) => (sc.props ?? []).map((p, j) => {
		const t0 = at(sc, p.at), a = f - t0;
		if (!!p.front !== front || a < 0) return null;
		const C = PROPS[p.t];
		if (!C) throw new Error(`prop desconocido: ${p.t}`);
		const {o, last} = anim(sc, [p, ...(p.set ?? [])], f);
		const k = p.pop === false ? 1 : sp(f, t0, 11, 170) * (p.out == null ? 1 : 1 - ip(f, at(sc, p.out), at(sc, p.out) + 5, 0, 1));
		const float = p.pop === false ? 0 : wob(frame, 53, 7, j);
		return (
			<g key={j} transform={`translate(${o.x ?? 0} ${(o.y ?? 0) + float}) rotate(${(o.rot ?? 0) + (p.pop === false ? 0 : wob(frame, 71, 1.2, j))}) scale(${(o.s ?? 1) * k * (1 + bump(f, last, 1.6, 4) * 0.07)})`}>
				<C p={o} f={f} a={f - last} />
			</g>
		);
	});
	const hits = PRO ? (sc.sfx ?? []).filter((x) => x[0] === 'impact' || x[0] === 'crack').map((x) => at(sc, x[1])) : [];
	const sh = shakeAt(f, hits, 0.8);
	const zb = PRO ? 1 + (z - 1) * 0.5 : z; // parallax: el fondo se acerca a la mitad de velocidad
	const bgFade = PRO ? 10 : 5;
	return (
		<g transform={`translate(${wob(frame, 37, 2) + sh.x} ${wob(frame, 29, 2, 1) + sh.y}) rotate(${sh.r} 540 960)`}>
			<g transform={zoomAt(zb, cam.cx ?? 540, cam.cy ?? 860)}>
				<Bg name={bg} set={set} frame={frame} />
				{sc.bgTo && f >= at(sc, sc.bgTo[1]) && <g opacity={ip(f, at(sc, sc.bgTo[1]), at(sc, sc.bgTo[1]) + bgFade, 0, 1)}><Bg name={sc.bgTo[0]} set={set} frame={frame} /></g>}
			</g>
			<g transform={zoomAt(z, cam.cx ?? 540, cam.cy ?? 860)}>
				{draw(false)}
				{n && (PRO3 ? <Nodo3View sc={sc} i={i} f={f} frame={frame} wear={look.wear ?? []} rim={(BG[bg] ?? BG.night)[4]} />
					: <Nodo f={frame} wear={look.wear} {...(n.o as any)} k={f - n.last} vx={vx} />)}
				{draw(true)}
			</g>
		</g>
	);
};

const locate = (d: ShortData, frame: number) => {
	let i = d.scenes.findIndex((s) => frame < s.start + s.dur);
	if (i < 0) i = d.scenes.length - 1;
	return {i, sc: d.scenes[i], f: frame - d.scenes[i].start};
};

// Escena actual + cómo entra. Solo durante la transición se dibuja también la anterior.
const Stage: React.FC<{d: ShortData; frame: number}> = ({d, frame}) => {
	const {i, sc, f} = locate(d, frame);
	const enter = i === 0 ? 'cut' : sc.enter ?? 'pop';
	const cur = <SceneView d={d} i={i} f={f} />;
	const prev = () => <SceneView d={d} i={i - 1} f={d.scenes[i - 1].dur - 1} />;
	if (enter === 'whip' && f < 6) {
		const p = Easing.inOut(Easing.cubic)(f / 6), sk = -10 * Math.sin(p * Math.PI);
		return <g transform={`skewX(${sk})`}><g transform={`translate(${-1080 * p} 0)`}>{prev()}</g><g transform={`translate(${1080 * (1 - p)} 0)`}>{cur}</g></g>;
	}
	if (enter === 'ink' && f < 11) {
		const r = ip(f, 0, 11, 40, 1750, Easing.in(Easing.quad));
		return (
			<g>
				{prev()}
				<clipPath id="inkc"><circle cx={540} cy={SEA} r={r} /></clipPath>
				<g clipPath="url(#inkc)">{cur}</g>
				<circle cx={540} cy={SEA} r={r} fill="none" stroke={MINT} strokeWidth={14} opacity={0.8} />
			</g>
		);
	}
	if (enter === 'iris' && f < 12) {
		const k0 = sc.nodo?.[0] ?? {x: 540, y: 1255};
		return (
			<g>
				{prev()}
				<clipPath id="irisc"><circle cx={k0.x ?? 540} cy={(k0.y ?? 1255) - 150} r={ip(f, 0, 12, 0, 2300, Easing.in(Easing.quad))} /></clipPath>
				<g clipPath="url(#irisc)">{cur}</g>
			</g>
		);
	}
	return enter === 'pop' ? <g transform={zoomAt(1 + 0.06 * (1 - sp(f, 0, 14, 220)), 540, 960)}>{cur}</g> : cur;
};

const Title: React.FC<{d: ShortData; frame: number}> = ({d, frame}) => {
	const w = d.title.join("").length * 30 + 110, fit = Math.min(1, 1020 / w);
	return (
		<g transform={`translate(540 ${212 + 30 * (1 - sp(frame, -6, 12, 150))}) rotate(${wob(frame, 110, 0.5)}) scale(${fit})`}>
			<rect x={-w / 2 + 8} y={-56} width={w} height={128} rx={36} fill={NIGHT} opacity={0.55} />
			<rect x={-w / 2} y={-66} width={w} height={128} rx={36} fill={CREAM} stroke={NIGHT} strokeWidth={9} />
			<text y={20} fontSize={56} fontFamily={UI} fontWeight={700} textAnchor="middle" fill={NIGHT}>
				{d.title.map((t, j) => <tspan key={j} fill={j % 2 ? '#E0482A' : NIGHT}>{t}</tspan>)}
			</text>
			<text y={116} fontSize={34} fontFamily={MONO} textAnchor="middle" fill={MINT} opacity={0.85}>
				{d.handle ?? ''}
			</text>
		</g>
	);
};

const Caption: React.FC<{d: ShortData; frame: number}> = ({d, frame}) => {
	const {sc, f} = locate(d, frame);
	const idx = sc.cues.map((q) => f >= q.f).lastIndexOf(true);
	const cue = sc.cues[idx];
	if (!cue?.text) return null;
	const size = Math.min(128, 1760 / cue.text.replace(/\*/g, '').length);
	const fill = /\d/.test(cue.text) ? (sc.bg === 'alarm' ? CORAL : MINT) : CREAM;
	// karaoke: la palabra que suena en amarillo; el dato clave (cifra o *palabra) en coral
	const cw = cue.text.split(' ');
	const said = PRO && sc.words && cue.n ? sc.words.slice(cue.w0, (cue.w0 ?? 0) + cue.n).filter(([a0]) => f >= a0).length - 1 : -1;
	const on = said < 0 ? -1 : Math.min(cw.length - 1, Math.floor(((said + 0.5) * cw.length) / cue.n!));
	const star = cw.findIndex((x) => x.startsWith('*'));
	const keyAt = star >= 0 ? star : cw.findIndex((x) => /\d/.test(x));
	const spans = cw.map((x, j) => <tspan key={j} fill={j === keyAt ? '#FF7A59' : j === on ? '#FFD25A' : fill}>{x.replace(/\*/g, '') + (j < cw.length - 1 ? ' ' : '')}</tspan>);
	const plain = cue.text.replace(/\*/g, '');
	return (
		<g transform={`translate(540 ${1440 + wob(frame, 40, 3)}) rotate(${(idx % 2 ? 1.5 : -1.5) + wob(frame, 55, 0.5)}) scale(${0.72 + 0.28 * sp(f, cue.f, 9, 220)})`}>
			<text y={size * 0.36 + 9} fontSize={size} fontFamily={CAP} textAnchor="middle" fill={NIGHT} stroke={NIGHT} strokeWidth={24} strokeLinejoin="round" opacity={0.85}>{plain}</text>
			<text y={size * 0.36} fontSize={size} fontFamily={CAP} textAnchor="middle" fill={fill} stroke={NIGHT} strokeWidth={20} strokeLinejoin="round" paintOrder="stroke">{PRO ? spans : plain}</text>
		</g>
	);
};

export const Short: React.FC<{d: ShortData; fixed?: number}> = ({d, fixed}) => {
	const now = useCurrentFrame(), frame = fixed ?? now; // fixed: fotograma clavado (imagen de contacto)
	return (
		<AbsoluteFill style={{background: NIGHT}}>
			<svg viewBox="0 0 1080 1920" width={1080} height={1920}>
				<Stage d={d} frame={frame} />
			</svg>
			{PRO && <><Vignette strength={0.3} /><Grain opacity={0.05} /></>}
			<svg viewBox="0 0 1080 1920" width={1080} height={1920} style={{position: 'absolute', left: 0, top: 0}}>
				<Title d={d} frame={frame} />
				<Caption d={d} frame={frame} />
			</svg>
			{fixed == null && <Audio src={staticFile(`${d.id}.wav`)} />}
		</AbsoluteFill>
	);
};

// Imagen de contacto para QA: 2 fotogramas por escena en una sola imagen (4 columnas).
export const contactFrames = (d: ShortData) => d.scenes.flatMap((s) => [s.start + Math.min(s.dur - 1, (s.cues[0]?.f ?? 0) + 10), s.start + s.dur - 3]);
export const Contact: React.FC<{d: ShortData}> = ({d}) => (
	<AbsoluteFill style={{background: '#000', flexDirection: 'row', flexWrap: 'wrap', alignContent: 'flex-start'}}>
		{contactFrames(d).map((fr) => (
			<div key={fr} style={{width: 270, height: 480, position: 'relative', overflow: 'hidden'}}>
				<div style={{width: 1080, height: 1920, transform: 'scale(0.25)', transformOrigin: '0 0', position: 'absolute'}}>
					<Short d={d} fixed={fr} />
				</div>
				<div style={{position: 'absolute', right: 4, bottom: 2, color: '#fff', font: '14px monospace', textShadow: '0 0 4px #000'}}>{(fr / d.fps).toFixed(1)}s</div>
			</div>
		))}
	</AbsoluteFill>
);
