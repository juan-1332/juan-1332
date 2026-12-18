// Genera todos los assets SVG estáticos del perfil de @juan-1332
// Estilo editorial modular con paleta Cyber-Cyan alineada al portafolio de Juan Pablo.
// Uso: node scripts/build-assets.mjs
import { mkdir, writeFile } from "node:fs/promises";

const BASE = new URL("../assets/", import.meta.url);
const HEADERS = new URL("../assets/headers/", import.meta.url);
const PROJECTS = new URL("../assets/projects/", import.meta.url);

await mkdir(HEADERS, { recursive: true });
await mkdir(PROJECTS, { recursive: true });

// Fetch avatar de GitHub para incrustar en hero.svg
const avatarRes = await fetch("https://avatars.githubusercontent.com/u/308921432?v=4&s=240");
const avatarB64 = Buffer.from(await avatarRes.arrayBuffer()).toString("base64");
const avatarType = avatarRes.headers.get("content-type") || "image/png";

const FONT = "'Segoe UI', 'Helvetica Neue', Helvetica, Arial, sans-serif";
const MONO = "'Cascadia Code', Consolas, 'SFMono-Regular', Menlo, monospace";

const esc = (s) =>
  String(s).replace(/[&<>"]/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));

// 1. HERO SVG (1200x400)
function buildHero() {
  const stars = [
    [545, 222, 1.8, 1.8], [240, 312, 1.6, 2.5], [129, 128, 1.1, 2.1], [756, 235, 1.8, 3.8],
    [734, 74, 1.1, 3.3], [61, 340, 1.2, 3.1], [706, 88, 1.1, 2.5], [788, 184, 1.4, 1.6],
    [1101, 47, 1.4, 1.2], [355, 42, 1.1, 1.6], [468, 369, 1.1, 0.8], [81, 154, 1.8, 1.7],
    [250, 264, 1.4, 0.4], [1138, 295, 1.2, 0.5], [33, 187, 1.7, 0.7], [539, 86, 1.1, 1.7],
    [952, 128, 1.2, 0.8], [1011, 252, 1.1, 0.2], [532, 24, 1.4, 3.3], [106, 93, 1.1, 0.1],
    [742, 63, 1.7, 3.3], [468, 247, 1.4, 3.6], [309, 86, 1.1, 2.7], [580, 45, 1.1, 0.4],
    [1137, 104, 1.8, 1.0], [712, 124, 1.1, 3.7], [836, 308, 1.4, 1.4], [1065, 337, 1.7, 3.7],
    [600, 21, 1.8, 1.5], [865, 159, 1.7, 1.8], [1088, 110, 1.1, 1.5], [387, 66, 1.7, 1.4],
  ]
    .map(
      ([cx, cy, r, d]) =>
        `<circle class="tw" cx="${cx}" cy="${cy}" r="${r}" fill="#e0f2fe" style="animation-delay:${d}s"/>`
    )
    .join("");

  return `<svg xmlns="http://www.w3.org/2000/svg" xmlns:xlink="http://www.w3.org/1999/xlink" width="1200" height="400" viewBox="0 0 1200 400">
<defs>
 <linearGradient id="bg" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#060c1a"/><stop offset=".55" stop-color="#0b1528"/><stop offset="1" stop-color="#091a2e"/></linearGradient>
 <linearGradient id="ring" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#00f2fe"/><stop offset=".5" stop-color="#4facfe"/><stop offset="1" stop-color="#00ff87"/></linearGradient>
 <linearGradient id="name" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#f8fafc"/><stop offset=".6" stop-color="#bae6fd"/><stop offset="1" stop-color="#00f2fe"/></linearGradient>
 <linearGradient id="shine" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#fff" stop-opacity="0"/><stop offset=".5" stop-color="#fff" stop-opacity=".85"/><stop offset="1" stop-color="#fff" stop-opacity="0"/></linearGradient>
 <filter id="blur" x="-50%" y="-50%" width="200%" height="200%"><feGaussianBlur stdDeviation="45"/></filter>
 <filter id="soft"><feGaussianBlur stdDeviation="7"/></filter>
 <pattern id="dots" width="26" height="26" patternUnits="userSpaceOnUse"><circle cx="2" cy="2" r="1.1" fill="#38bdf8" fill-opacity=".14"/></pattern>
 <clipPath id="frame"><rect x="2" y="2" width="1196" height="396" rx="36"/></clipPath>
 <clipPath id="av"><circle cx="176" cy="200" r="88"/></clipPath>
 <clipPath id="nm"><text x="316" y="198" class="nm">Juan Pablo Castro</text></clipPath>
 <style>
  .handle{font:700 18px ${FONT};fill:#00f2fe;letter-spacing:4px}
  .nm{font:900 54px ${FONT}}
  .sub{font:500 20px ${FONT};fill:#bae6fd}
  .pill{font:700 14px ${FONT};fill:#e0f2fe}
  .code{font:500 13.5px ${MONO};fill:#e2e8f0}
  .fn{font:600 12px ${MONO};fill:#38bdf8;opacity:.85}
  .st{font:700 13.5px ${FONT};fill:#e0f2fe}
  @keyframes a1{0%,100%{transform:translate(0,0)}50%{transform:translate(140px,50px)}}
  @keyframes a2{0%,100%{transform:translate(0,0)}50%{transform:translate(-180px,-40px)}}
  @keyframes a3{0%,100%{transform:translate(0,0)}50%{transform:translate(-80px,60px)}}
  .a1{animation:a1 14s ease-in-out infinite}.a2{animation:a2 18s ease-in-out infinite}.a3{animation:a3 16s ease-in-out infinite}
  @keyframes tw{0%,100%{opacity:.15}50%{opacity:1}}
  .tw{animation:tw 3.4s ease-in-out infinite}
  @keyframes spin{to{transform:rotate(360deg)}}
  @keyframes spinr{to{transform:rotate(-360deg)}}
  .o1{transform-origin:176px 200px;animation:spin 20s linear infinite}
  .o2{transform-origin:176px 200px;animation:spinr 28s linear infinite}
  @keyframes sh{0%{transform:translateX(-260px)}55%,100%{transform:translateX(860px)}}
  .sh{animation:sh 5.2s ease-in-out infinite}
  @keyframes glow{0%,100%{opacity:.5}50%{opacity:.95}}
  .glow{animation:glow 3.2s ease-in-out infinite}
  @keyframes pg{0%{transform:scale(.6);opacity:.9}100%{transform:scale(1.9);opacity:0}}
  .ping{transform-origin:926px 318px;animation:pg 2.2s ease-out infinite}
  @keyframes bl{0%,49%{opacity:1}50%,100%{opacity:0}}
  .blink{animation:bl 1.1s step-end infinite}
 </style>
</defs>
<g clip-path="url(#frame)">
 <rect width="1200" height="400" fill="url(#bg)"/>
 <g filter="url(#blur)" opacity=".65">
  <circle class="a1" cx="170" cy="65" r="150" fill="#0284c7"/>
  <circle class="a2" cx="980" cy="330" r="165" fill="#0891b2"/>
  <circle class="a3" cx="640" cy="40" r="120" fill="#1d4ed8" opacity=".65"/>
 </g>
 <rect width="1200" height="400" fill="url(#dots)"/>
 ${stars}
</g>
<rect x="2" y="2" width="1196" height="396" rx="36" fill="none" stroke="url(#ring)" stroke-opacity=".75" stroke-width="2"/>
<rect x="34" y="34" width="1132" height="332" rx="28" fill="#070d1c" fill-opacity=".42" stroke="#38bdf8" stroke-opacity=".3"/>

<!-- Avatar con órbitas -->
<circle cx="176" cy="200" r="100" fill="#00f2fe" opacity=".28" filter="url(#soft)" class="glow"/>
<circle cx="176" cy="200" r="112" fill="none" stroke="#38bdf8" stroke-opacity=".35" stroke-width="1.5" stroke-dasharray="10 12" class="o1"/>
<circle cx="176" cy="200" r="124" fill="none" stroke="#00ff87" stroke-opacity=".25" stroke-width="1.2" stroke-dasharray="4 16" class="o2"/>
<circle cx="176" cy="200" r="94" fill="url(#ring)"/>
<image x="88" y="112" width="176" height="176" clip-path="url(#av)" xlink:href="data:${avatarType};base64,${avatarB64}" href="data:${avatarType};base64,${avatarB64}"/>

<!-- Identidad -->
<text x="318" y="128" class="handle">@JUAN-1332</text>
<text x="316" y="198" class="nm" fill="url(#name)">Juan Pablo Castro</text>
<g clip-path="url(#nm)"><rect class="sh" x="280" y="130" width="150" height="90" fill="url(#shine)" transform="skewX(-18)"/></g>
<text x="318" y="236" class="sub">Técnico en Sistemas · Desarrollador en Formación</text>

<!-- Pills -->
<rect x="318" y="266" width="178" height="36" rx="18" fill="#0f172a" stroke="#38bdf8" stroke-opacity=".5"/>
<text x="407" y="289" text-anchor="middle" class="pill">Pinchote, Santander</text>
<rect x="506" y="266" width="198" height="36" rx="18" fill="#0f172a" stroke="#00f2fe" stroke-opacity=".5"/>
<text x="605" y="289" text-anchor="middle" class="pill">Campuslands · Pragma</text>
<rect x="714" y="266" width="150" height="36" rx="18" fill="#0f172a" stroke="#00ff87" stroke-opacity=".5"/>
<text x="789" y="289" text-anchor="middle" class="pill">Overworks Co.</text>

<!-- Tarjeta de código derecha -->
<rect x="892" y="76" width="244" height="206" rx="18" fill="#0b1224" fill-opacity=".88" stroke="#38bdf8" stroke-opacity=".4"/>
<circle cx="914" cy="98" r="5" fill="#fb7185"/><circle cx="930" cy="98" r="5" fill="#fbbf24"/><circle cx="946" cy="98" r="5" fill="#00ff87"/>
<text x="1118" y="102" text-anchor="end" class="fn">juan.py</text>
<line x1="892" y1="116" x2="1136" y2="116" stroke="#1e3a5f"/>
<text x="910" y="144" class="code"><tspan fill="#c084fc">class</tspan> <tspan fill="#00f2fe">JuanDev</tspan>:</text>
<text x="910" y="168" class="code">  rol = <tspan fill="#00ff87">"SysTech &amp; Dev"</tspan></text>
<text x="910" y="192" class="code">  core = [<tspan fill="#7dd3fc">"Py"</tspan>, <tspan fill="#7dd3fc">"JS"</tspan>]</text>
<text x="910" y="216" class="code">  auto = [<tspan fill="#fde047">"n8n"</tspan>, <tspan fill="#fde047">"IA"</tspan>]</text>
<text x="910" y="240" class="code">  db   = <tspan fill="#00ff87">"Supabase"</tspan></text>
<text x="910" y="264" class="code">  uis  = <tspan fill="#38bdf8">True</tspan><tspan class="blink" fill="#00f2fe">_</tspan></text>

<!-- Estado -->
<rect x="892" y="298" width="244" height="40" rx="20" fill="#0f172a" stroke="#00ff87" stroke-opacity=".55"/>
<circle cx="926" cy="318" r="6" fill="#00ff87" opacity=".4" class="ping"/>
<circle cx="926" cy="318" r="5" fill="#00ff87"/>
<text x="944" y="323" class="st">Listo para nuevos retos</text>
</svg>`;
}

// 2. SECTION HEADERS (1200x96)
function buildHeader(num, title, subtitle, tag) {
  return `<svg xmlns="http://www.w3.org/2000/svg" width="1200" height="96" viewBox="0 0 1200 96">
<defs>
 <linearGradient id="bg" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#0d1d35"/><stop offset=".7" stop-color="#080f1f"/><stop offset="1" stop-color="#0c1b30"/></linearGradient>
 <linearGradient id="n" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#00f2fe"/><stop offset="1" stop-color="#4facfe"/></linearGradient>
 <linearGradient id="sw" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#e0f2fe" stop-opacity="0"/><stop offset=".5" stop-color="#00f2fe" stop-opacity=".16"/><stop offset="1" stop-color="#e0f2fe" stop-opacity="0"/></linearGradient>
 <clipPath id="c"><rect x="1.5" y="1.5" width="1197" height="93" rx="22"/></clipPath>
 <style>
  .n{font:900 52px ${FONT};fill:none;stroke:url(#n);stroke-width:1.6;letter-spacing:2px}
  .t{font:800 30px ${FONT};fill:#f1f5f9}
  .s{font:500 16px ${FONT};fill:#94a3b8}
  .g{font:600 14px ${MONO};fill:#38bdf8;opacity:.8}
  @keyframes sw{0%{transform:translateX(-400px)}60%,100%{transform:translateX(1300px)}}
  .sw{animation:sw 6s ease-in-out infinite}
  @keyframes in{from{opacity:0;transform:translateX(-12px)}to{opacity:1;transform:none}}
  .in{animation:in .8s ease-out both}
 </style>
</defs>
<rect x="1.5" y="1.5" width="1197" height="93" rx="22" fill="url(#bg)" stroke="#38bdf8" stroke-opacity=".45" stroke-width="1.5"/>
<g clip-path="url(#c)"><rect class="sw" x="0" y="0" width="300" height="96" fill="url(#sw)" transform="skewX(-20)"/></g>
<text x="36" y="67" class="n">${esc(num)}</text>
<rect x="128" y="24" width="3" height="48" rx="1.5" fill="url(#n)"/>
<g class="in"><text x="152" y="48" class="t">${esc(title)}</text>
<text x="152" y="74" class="s">${esc(subtitle)}</text></g>
<text x="1164" y="54" text-anchor="end" class="g">${esc(tag)}</text>
</svg>`;
}

// 3. TERMINAL SVG (600x450)
function buildTerminal() {
  return `<svg xmlns="http://www.w3.org/2000/svg" width="600" height="450" viewBox="0 0 600 450">
<defs>
 <linearGradient id="bd" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#00f2fe"/><stop offset="1" stop-color="#4facfe"/></linearGradient>
 <style>
  .p{font:700 15px ${MONO};fill:#00f2fe} .p2{font:700 15px ${MONO};fill:#4facfe}
  .cmd{font:600 15px ${MONO};fill:#f1f5f9} .out{font:400 15px ${MONO};fill:#cbd5e1;white-space:pre}
  .ti{font:600 13px ${MONO};fill:#94a3b8}
  @keyframes bl{0%,49%{opacity:1}50%,100%{opacity:0}} .blink{animation:bl 1s step-end infinite}
 </style>
</defs>
<rect x="1.5" y="1.5" width="597" height="447" rx="20" fill="#080d1a" stroke="url(#bd)" stroke-width="1.5"/>
<path d="M1.5 44V21.5a20 20 0 0 1 20-20h557a20 20 0 0 1 20 20V44z" fill="#0f172a"/>
<circle cx="26" cy="23" r="6" fill="#fb7185"/><circle cx="46" cy="23" r="6" fill="#fbbf24"/><circle cx="66" cy="23" r="6" fill="#00ff87"/>
<text x="300" y="28" text-anchor="middle" class="ti">juan@campuslands: ~</text>

<text x="28" y="88" class="p">➜</text><text x="50" y="88" class="p2">~</text><text x="72" y="88" class="cmd">whoami</text>
<text x="28" y="114" class="out"><tspan fill="#f8fafc" font-weight="700">Juan Pablo Castro</tspan> — SysTech &amp; Dev</text>

<text x="28" y="148" class="p">➜</text><text x="50" y="148" class="p2">~</text><text x="72" y="148" class="cmd">cat ubicacion.txt</text>
<text x="28" y="174" class="out">Pinchote, Santander · Campuslands · Pragma</text>

<text x="28" y="208" class="p">➜</text><text x="50" y="208" class="p2">~</text><text x="72" y="208" class="cmd">ls stack-fuerte/</text>
<text x="28" y="234" class="out"><tspan fill="#38bdf8">python</tspan>  <tspan fill="#fde047">javascript</tspan>  <tspan fill="#fb7185">n8n</tspan>  <tspan fill="#00ff87">supabase</tspan>  <tspan fill="#94a3b8">git</tspan></text>

<text x="28" y="268" class="p">➜</text><text x="50" y="268" class="p2">~</text><text x="72" y="268" class="cmd">cat mejorando.txt</text>
<text x="28" y="294" class="out"><tspan fill="#61dafb">react</tspan>  <tspan fill="#f8fafc">next.js</tspan>  <tspan fill="#38bdf8">docker</tspan>  <tspan fill="#4ade80">nginx</tspan>  <tspan fill="#cbd5e1">vercel</tspan></text>

<text x="28" y="328" class="p">➜</text><text x="50" y="328" class="p2">~</text><text x="72" y="328" class="cmd">cat lema.txt</text>
<text x="28" y="354" class="out" fill="#00f2fe">"Si lo puedes soñar, lo puedes lograr."</text>

<text x="28" y="388" class="p">➜</text><text x="50" y="388" class="p2">~</text><text x="72" y="388" class="cmd">./estado.sh</text>
<text x="28" y="414" class="out"><tspan fill="#00ff87">✓</tspan> Construyendo web y automatizaciones reales</text>
<rect x="478" y="400" width="9" height="17" fill="#00f2fe" class="blink"/>
</svg>`;
}

// 4. SERVICES SVG (1200x230, 4 cards)
function buildServices() {
  const cards = [
    {
      num: "01", color: "#00f2fe", title: "Desarrollo Web",
      lines: ["Sitios y apps responsivas con", "JavaScript, HTML5, CSS3,", "React, Next.js y Vercel."],
      icon: `<rect x="-13" y="-11" width="26" height="22" rx="4"/><path d="M-13 -4h26"/><path d="M-5 2l-3 3 3 3M5 2l3 3-3 3"/>`,
    },
    {
      num: "02", color: "#4facfe", title: "Automatización e IA",
      lines: ["Flujos inteligentes con n8n,", "WhatsApp + Evolution API", "para negocios locales."],
      icon: `<circle cx="-9" cy="-8" r="4"/><circle cx="9" cy="8" r="4"/><path d="M-9 -4v4a4 4 0 0 0 4 4h10"/>`,
    },
    {
      num: "03", color: "#00ff87", title: "Datos & Lógica",
      lines: ["Python estructurado y bases", "de datos en la nube con", "Supabase y persistencia real."],
      icon: `<ellipse cx="0" cy="-8" rx="11" ry="4"/><path d="M-11 -8v16c0 2.2 4.9 4 11 4s11-1.8 11-4V-8M-11 0c0 2.2 4.9 4 11 4s11-1.8 11-4"/>`,
    },
    {
      num: "04", color: "#a78bfa", title: "Sistemas & Infra",
      lines: ["Base sólida en sistemas SENA,", "Git/GitHub, Docker, Nginx", "y metodologías ágiles Scrum."],
      icon: `<path d="M-6 -9l-8 9 8 9M6 -9l8 9-8 9"/>`,
    },
  ];

  const items = cards
    .map((c, idx) => {
      const x = 1.5 + idx * 303;
      const ix = 28 + idx * 303;
      return `<g class="up" style="animation-delay:${(idx * 0.12).toFixed(2)}s">
 <rect x="${x}" y="1.5" width="291" height="227" rx="22" fill="url(#bg)" stroke="${c.color}" stroke-opacity=".48" stroke-width="1.5"/>
 <rect x="${ix}" y="0" width="60" height="4" rx="2" fill="${c.color}"/>
 <g transform="translate(${ix},28)">
  <rect width="52" height="52" rx="16" fill="#070d1c" fill-opacity=".7" stroke="${c.color}" stroke-opacity=".8"/>
  <g transform="translate(26,26)" fill="none" stroke="${c.color}" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round">${c.icon}</g>
 </g>
 <text x="${ix + 234}" y="62" text-anchor="end" class="k" fill="${c.color}">${c.num}</text>
 <text x="${ix}" y="118" class="t">${esc(c.title)}</text>
 <text y="150" class="d">${c.lines.map((l, li) => `<tspan x="${ix}" dy="${li === 0 ? 0 : 23}">${esc(l)}</tspan>`).join("")}</text>
</g>`;
    })
    .join("");

  return `<svg xmlns="http://www.w3.org/2000/svg" width="1200" height="230" viewBox="0 0 1200 230">
<defs><linearGradient id="bg" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#0d1d35"/><stop offset=".6" stop-color="#080f1f"/><stop offset="1" stop-color="#0b182c"/></linearGradient>
 <style>
  .t{font:800 21px ${FONT};fill:#f1f5f9}
  .d{font:400 15px ${FONT};fill:#94a3b8}
  .k{font:900 28px ${FONT};opacity:.24}
  @keyframes up{from{opacity:0;transform:translateY(10px)}to{opacity:1;transform:none}}
  .up{animation:up .8s ease-out both}
 </style>
</defs>
${items}
</svg>`;
}

// 5. PROJECT CARDS (600x280)
function buildProjectCard({ title, badge, accent, desc, tags, icon }) {
  let tx = 40;
  const tagEls = tags
    .map((tg) => {
      const w = Math.max(66, tg.length * 9.2 + 26);
      const cx = tx + w / 2;
      const el = `<rect x="${tx}" y="214" width="${w.toFixed(0)}" height="30" rx="15" fill="#0f172a" fill-opacity=".85" stroke="${accent}" stroke-opacity=".55"/><text x="${cx.toFixed(0)}" y="234" text-anchor="middle" class="tag">${esc(tg)}</text>`;
      tx += w + 10;
      return el;
    })
    .join("");

  const bw = Math.max(92, badge.length * 8.5 + 24);
  const bx = 560 - bw;

  return `<svg xmlns="http://www.w3.org/2000/svg" width="600" height="280" viewBox="0 0 600 280">
<defs>
 <linearGradient id="bg" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#0d1d35"/><stop offset=".6" stop-color="#080f1f"/><stop offset="1" stop-color="#0c1b30"/></linearGradient>
 <radialGradient id="gl" cx=".95" cy="0" r=".7"><stop offset="0" stop-color="${accent}" stop-opacity=".35"/><stop offset="1" stop-color="${accent}" stop-opacity="0"/></radialGradient>
 <linearGradient id="bar" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="${accent}"/><stop offset="1" stop-color="#4facfe"/></linearGradient>
 <style>
  .t{font:800 26px ${FONT};fill:#f8fafc}
  .d{font:400 16.5px ${FONT};fill:#94a3b8}
  .tag{font:700 13.5px ${FONT};fill:#e0f2fe}
  .b{font:800 11.5px ${FONT};fill:#080d1a;letter-spacing:1px}
  .ar{font:800 26px ${FONT};fill:${accent}}
  @keyframes pulse{0%,100%{opacity:.5}50%{opacity:1}}
  .glow{animation:pulse 5s ease-in-out infinite}
  @keyframes slide{0%,100%{transform:translateX(0)}50%{transform:translateX(6px)}}
  .mv{animation:slide 2.2s ease-in-out infinite}
 </style>
</defs>
<rect x="1.5" y="1.5" width="597" height="277" rx="26" fill="url(#bg)" stroke="${accent}" stroke-opacity=".55" stroke-width="1.5"/>
<rect x="1.5" y="1.5" width="597" height="277" rx="26" fill="url(#gl)" class="glow"/>
<rect x="40" y="0" width="90" height="4" rx="2" fill="url(#bar)"/>
<g transform="translate(40,38)">
 <rect width="52" height="52" rx="14" fill="#070d1c" fill-opacity=".75" stroke="${accent}" stroke-opacity=".85"/>
 <g transform="translate(26,26)" fill="none" stroke="${accent}" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round">${icon}</g>
</g>
<text x="108" y="73" class="t">${esc(title)}</text>
<rect x="${bx.toFixed(0)}" y="44" width="${bw.toFixed(0)}" height="24" rx="12" fill="${accent}"/>
<text x="${(bx + bw / 2).toFixed(0)}" y="60" text-anchor="middle" class="b">${esc(badge)}</text>
<text y="130" class="d">${desc.map((l, i) => `<tspan x="40" dy="${i === 0 ? 0 : 25}">${esc(l)}</tspan>`).join("")}</text>
${tagEls}
<text x="556" y="238" text-anchor="end" class="ar mv">→</text>
</svg>`;
}

// 6. LOGROS & FORMACIÓN TIMELINE (1200x490)
function buildLogros() {
  const items = [
    {
      y: 88, ry: 20, color: "#00f2fe", delay: "0.00s", pdelay: "0.0s",
      title: "Desarrollador de Software en Formación",
      org: "Campuslands · Contrato de aprendizaje en Pragma S.A.",
      badge: "EN CURSO",
      desc: "Formación intensiva en programación, desarrollo web, automatización y trabajo ágil en equipo bajo Scrum.",
      tags: ["Campuslands", "Pragma S.A.", "Scrum", "Python & JS"],
      icon: `<path d="M-13 -4l13 -7 13 7-13 7z"/><path d="M-8 0v7c3 3 13 3 16 0V0"/>`,
    },
    {
      y: 244, ry: 176, color: "#00ff87", delay: "0.18s", pdelay: "0.7s",
      title: "Ingeniería en Sistemas — UIS",
      org: "Universidad Industrial de Santander · Admitido",
      badge: "ADMITIDO",
      desc: "Admitido en Ingeniería en Sistemas en la UIS para fortalecer bases en ingeniería de software y arquitectura.",
      tags: ["UIS", "Ingeniería en Sistemas", "Santander"],
      icon: `<path d="M-8 -12h16v8a8 8 0 0 1-16 0z"/><path d="M-8 -9h-5a5 5 0 0 0 5 7M8 -9h5a5 5 0 0 1-5 7M0 4v5M-6 12h12"/>`,
    },
    {
      y: 400, ry: 332, color: "#4facfe", delay: "0.36s", pdelay: "1.4s",
      title: "Técnico en Sistemas (SENA) & Cofundador Overworks",
      org: "SENA · Emprendimiento de soluciones digitales locales",
      badge: "TÉCNICO · COFUNDADOR",
      desc: "Base técnica en infraestructura teleinformática + creación de sitios web y automatizaciones (WhatsApp + IA/n8n).",
      tags: ["SENA", "Overworks", "n8n & WhatsApp IA", "Negocios locales"],
      icon: `<path d="M0 -13l12 6.5v13L0 13l-12-6.5v-13z"/><path d="M-12 -6.5L0 0l12-6.5M0 0v13"/>`,
    },
  ];

  const rendered = items
    .map((it) => {
      const bw = Math.max(96, it.badge.length * 8.4 + 26);
      const bx = 1170 - bw;
      let tx = 140;
      const tagsSvg = it.tags
        .map((tg) => {
          const w = Math.max(66, tg.length * 8.8 + 26);
          const el = `<rect x="${tx}" y="${it.ry + 102}" width="${w.toFixed(0)}" height="26" rx="13" fill="#0f172a" fill-opacity=".85" stroke="${it.color}" stroke-opacity=".55"/><text x="${(tx + w / 2).toFixed(0)}" y="${it.ry + 120}" text-anchor="middle" class="tag">${esc(tg)}</text>`;
          tx += w + 10;
          return el;
        })
        .join("");
      return `<g class="up" style="animation-delay:${it.delay}">
 <circle cx="60" cy="${it.y}" r="30" fill="#070d1c" stroke="${it.color}" stroke-width="2"/>
 <circle cx="60" cy="${it.y}" r="30" fill="none" stroke="${it.color}" stroke-opacity=".5" class="ping" style="transform-origin:60px ${it.y}px;animation-delay:${it.pdelay}"/>
 <g transform="translate(60,${it.y})" fill="none" stroke="${it.color}" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round">${it.icon}</g>
 <rect x="112" y="${it.ry}" width="1086" height="138" rx="22" fill="url(#bg)" stroke="${it.color}" stroke-opacity=".48" stroke-width="1.5"/>
 <text x="140" y="${it.ry + 40}" class="t">${esc(it.title)}</text>
 <text x="140" y="${it.ry + 66}" class="o" style="fill:${it.color}">${esc(it.org)}</text>
 <rect x="${bx.toFixed(0)}" y="${it.ry + 20}" width="${bw.toFixed(0)}" height="26" rx="13" fill="${it.color}"/>
 <text x="${(bx + bw / 2).toFixed(0)}" y="${it.ry + 37}" text-anchor="middle" class="dt">${esc(it.badge)}</text>
 <text x="140" y="${it.ry + 92}" class="d">${esc(it.desc)}</text>
 ${tagsSvg}
</g>`;
    })
    .join("");

  return `<svg xmlns="http://www.w3.org/2000/svg" width="1200" height="490" viewBox="0 0 1200 490">
<defs><linearGradient id="bg" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#0d1d35"/><stop offset=".6" stop-color="#080f1f"/><stop offset="1" stop-color="#0c1b30"/></linearGradient>
 <linearGradient id="ln" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#00f2fe"/><stop offset=".5" stop-color="#00ff87"/><stop offset="1" stop-color="#4facfe"/></linearGradient>
 <style>
  .t{font:800 23px ${FONT};fill:#f8fafc}
  .o{font:700 16px ${FONT}}
  .d{font:400 15px ${FONT};fill:#94a3b8}
  .dt{font:800 11.5px ${FONT};fill:#080d1a;letter-spacing:1px}
  .tag{font:700 13px ${FONT};fill:#e0f2fe}
  @keyframes up{from{opacity:0;transform:translateX(-10px)}to{opacity:1;transform:none}}
  .up{animation:up .8s ease-out both}
  @keyframes pg{0%{transform:scale(1);opacity:.8}100%{transform:scale(1.45);opacity:0}}
  .ping{animation:pg 2.4s ease-out infinite}
  @keyframes flow{from{stroke-dashoffset:40}to{stroke-dashoffset:0}}
  .flow{stroke-dasharray:6 14;animation:flow 1.2s linear infinite}
 </style>
</defs>
<path d="M60 88V400" stroke="url(#ln)" stroke-width="3" stroke-opacity=".35"/>
<path d="M60 88V400" stroke="url(#ln)" stroke-width="3" class="flow"/>
${rendered}
</svg>`;
}

// 7. LOGO MONOGRAM JP (200x200)
function buildLogo() {
  return `<svg xmlns="http://www.w3.org/2000/svg" width="200" height="200" viewBox="0 0 200 200">
<defs><linearGradient id="p" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#00f2fe"/><stop offset="1" stop-color="#4facfe"/></linearGradient></defs>
<g fill="none" stroke="url(#p)" stroke-width="10" stroke-linecap="square" stroke-linejoin="miter">
<rect x="14" y="14" width="172" height="172" rx="14" stroke-width="5"/>
<path d="M46 52 H88 V136 C88 150 76 154 64 154 H48"/>
<path d="M112 154 V52 H146 C160 52 164 64 164 78 C164 92 160 104 146 104 H112"/>
</g>
<g fill="url(#p)"><circle cx="14" cy="14" r="6"/><circle cx="186" cy="14" r="6"/><circle cx="14" cy="186" r="6"/><circle cx="186" cy="186" r="6"/></g>
</svg>`;
}

// 8. FOOTER WAVE (1200x140)
function buildFooter() {
  return `<svg xmlns="http://www.w3.org/2000/svg" width="1200" height="140" viewBox="0 0 1200 140">
<defs>
 <linearGradient id="w" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#0284c7"/><stop offset=".5" stop-color="#0d1d35"/><stop offset="1" stop-color="#00f2fe"/></linearGradient>
 <style>
  @keyframes a{0%,100%{transform:translateX(0)}50%{transform:translateX(-60px)}}
  @keyframes b{0%,100%{transform:translateX(-60px)}50%{transform:translateX(0)}}
  .a{animation:a 9s ease-in-out infinite}.b{animation:b 12s ease-in-out infinite}
  .t{font:700 15px ${FONT};fill:#e0f2fe;letter-spacing:4px}
 </style>
</defs>
<path class="b" d="M-60 60 C 140 20, 340 100, 540 60 S 940 20, 1140 60 S 1340 100, 1400 60 V140 H-60Z" fill="url(#w)" opacity=".35"/>
<path class="a" d="M-60 80 C 160 40, 360 120, 600 80 S 1000 40, 1260 85 V140 H-60Z" fill="url(#w)" opacity=".85"/>
<text x="600" y="122" text-anchor="middle" class="t">GRACIAS POR VISITAR · JUAN-1332</text>
</svg>`;
}

await writeFile(new URL("hero.svg", BASE), buildHero());
await writeFile(new URL("terminal.svg", BASE), buildTerminal());
await writeFile(new URL("services.svg", BASE), buildServices());
await writeFile(new URL("logros.svg", BASE), buildLogros());
await writeFile(new URL("logo.svg", BASE), buildLogo());
await writeFile(new URL("footer.svg", BASE), buildFooter());

const headersList = [
  ["sobre-mi.svg", "01", "Sobre mí", "Quién soy, qué me mueve y cómo trabajo", "// about.py"],
  ["stack.svg", "02", "Lo que hago", "Servicios, tecnologías fuertes y herramientas en mejora", "// stack.config"],
  ["proyectos.svg", "03", "Proyectos destacados", "Sitios web, automatizaciones y despliegues en producción", "// projects.json"],
  ["logros.svg", "04", "Logros y formación", "Recorrido académico, práctica profesional y emprendimiento", "// timeline.log"],
  ["estadisticas.svg", "05", "Estadísticas de GitHub", "Actividad, racha y lenguajes actualizados cada día", "// github.stats"],
  ["contacto.svg", "06", "Contacto", "Abierto a nuevos proyectos, retos y colaboraciones", "// contact.sh"],
];
for (const [file, num, title, sub, tag] of headersList) {
  await writeFile(new URL(file, HEADERS), buildHeader(num, title, sub, tag));
}

const projectCards = [
  {
    file: "verdemanzana.svg",
    title: "Verde Manzana",
    badge: "VERCEL LIVE",
    accent: "#00ff87",
    desc: ["Landing page para restaurante local en Pinchote:", "menú digital interactivo con búsqueda, filtros y", "reservas o pedidos directos por WhatsApp."],
    tags: ["HTML5", "CSS3", "JavaScript", "Vercel"],
    icon: `<path d="M0 -10c4-4 10-2 10 4 0 6-5 12-10 12S-10 0-10 -6c0-6 6-8 10-4z"/><path d="M0 -10c0-3 2-5 5-5"/>`,
  },
  {
    file: "streetbikers.svg",
    title: "Street Bikers",
    badge: "VERCEL LIVE",
    accent: "#00f2fe",
    desc: ["Sitio web comercial de moto detailing y accesorios:", "catálogo modular en JS, reels integrados y", "agendamiento directo por WhatsApp."],
    tags: ["HTML5", "CSS3", "JavaScript", "Vercel"],
    icon: `<circle cx="-10" cy="7" r="5"/><circle cx="10" cy="7" r="5"/><path d="M-10 7l5-10h7l4 6M-5 -3h6"/>`,
  },
  {
    file: "santabarbara.svg",
    title: "Vacas Santa Bárbara",
    badge: "SUPABASE",
    accent: "#38bdf8",
    desc: ["Aplicación web para control y registro ganadero", "en tiempo real, con persistencia en la nube y", "gestión práctica desde el navegador."],
    tags: ["JavaScript", "Supabase", "HTML5", "CSS3"],
    icon: `<ellipse cx="0" cy="-7" rx="11" ry="4"/><path d="M-11 -7v14c0 2.2 4.9 4 11 4s11-1.8 11-4V-7"/>`,
  },
  {
    file: "portafolio.svg",
    title: "Portafolio Web",
    badge: "LIVE",
    accent: "#a78bfa",
    desc: ["Portafolio interactivo con estética cyber-dark,", "terminal en código, filtros de proyectos y", "recorrido técnico en sistemas y software."],
    tags: ["HTML5", "Tailwind CSS", "JavaScript"],
    icon: `<rect x="-13" y="-10" width="26" height="20" rx="3"/><path d="M-13 -4h26M-5 2l-3 3 3 3M5 2l3 3-3 3"/>`,
  },
];

for (const p of projectCards) {
  await writeFile(new URL(p.file, PROJECTS), buildProjectCard(p));
}

console.log("ok: todos los assets SVG generados en assets/");
