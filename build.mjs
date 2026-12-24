// Generates assets/bento-dark.svg and assets/bento-light.svg. Edit a text or a figure here, then: node build.mjs
import { writeFileSync } from 'node:fs';

const SANS = `-apple-system,BlinkMacSystemFont,'Segoe UI',Helvetica,Arial,sans-serif`;
const MONO = `ui-monospace,SFMono-Regular,Menlo,Consolas,monospace`;

const THEMES = {
  dark: { tile:'#121724', ts:'#232B3F', tx:'#EEF1F8', mu:'#8C96AD', ac:'#6C93FF', chip:'#1D2538', track:'#252E44',
          inFill:'#0F1528' },
  light:{ tile:'#F6F8FA', ts:'#D8DEE4', tx:'#1F2328', mu:'#59636E', ac:'#2F5BEA', chip:'#E6EAEF', track:'#D8DEE4',
          inFill:'#0F1528' },
};

const R = 18, CR = 11;

function chips(list, x, y, maxW) {
  let cx = x, cy = y, out = '';
  for (const t of list) {
    const w = Math.round(t.length * 6.7 + 16);
    if (cx + w > x + maxW) { cx = x; cy += 30; }
    out += `<g transform="translate(${cx},${cy})"><rect class="chip" width="${w}" height="22" rx="${CR}"/><text class="chiptx" x="${w / 2}" y="15" text-anchor="middle">${t}</text></g>`;
    cx += w + 6;
  }
  return out;
}
const tile = (x, y, w, h, cls, inner) =>
  `<g transform="translate(${x},${y})" class="${cls}"><rect class="tbg" width="${w}" height="${h}" rx="${R}"/>${inner}</g>`;

function deadlines() { // Cyber Resilience Act reporting deadlines
  let o = '<path class="gl" d="M24 140 H258"/>';
  [[24, '24 h', 'start'], [141, '72 h', 'middle'], [258, '14 d', 'end']].forEach(([x, l, a]) => {
    o += `<circle class="gd" cx="${x}" cy="140" r="4"/><text class="tiny" x="${x}" y="161" text-anchor="${a}">${l}</text>`;
  });
  return o;
}

function bento(t) {
  const css = `
text{font-family:${SANS};fill:${t.tx}}
.tbg{fill:${t.tile};stroke:${t.ts}}
.in .tbg{fill:${t.inFill}}
.in text{fill:#FFFFFF}.in .lab,.in .sub{fill:#A9B4CC}
.lab{font-family:${MONO};font-size:11px;letter-spacing:1.2px;fill:${t.mu}}
.big{font-weight:700;font-size:34px;letter-spacing:-.5px}
.sub{font-size:13px;fill:${t.mu}}
.lead{font-size:15px;font-weight:600}
.h2{font-size:19px;font-weight:700}
.h3{font-size:17px;font-weight:700}
.tiny{font-family:${MONO};font-size:10px;fill:${t.mu}}
.chip{fill:${t.chip}}
.chiptx{font-family:${MONO};font-size:11px}
.seg{fill:${t.ac}}.segbg{fill:${t.track}}
.gl{fill:none;stroke:${t.ac};stroke-width:2;stroke-linecap:round}
.gd{fill:${t.tile};stroke:${t.ac};stroke-width:2}
`;
  const intro =
    `<g clip-path="url(#c)"><ellipse cx="500" cy="10" rx="300" ry="190" fill="url(#g1)" opacity=".6"/><ellipse cx="120" cy="250" rx="220" ry="110" fill="url(#g2)" opacity=".6"/></g>` +
    `<text class="lab" x="28" y="42">AYOUB TOUGANI</text>` +
    `<text class="big" x="28" y="110">Software Engineer.</text>` +
    `<text class="big" x="28" y="150">Web, AI, product.</text>` +
    `<text class="sub" x="28" y="182">From user needs to production software</text>`;
  const ex =
    `<text class="lab" x="24" y="42">RIGHT NOW</text>` +
    `<text class="h3" x="24" y="80">Exploring AI agents</text>` +
    `<text class="h3" x="24" y="102">and developer tooling.</text>` +
    chips(['AI agents', 'LLM', 'MCP', 'Claude Code'], 24, 134, 248);
  const sa =
    `<text class="lab" x="24" y="34">DIGITAL HEALTH · MEDTECH</text>` +
    `<text class="h3" x="24" y="68">Healthcare software,</text>` +
    `<text class="h3" x="24" y="90">where mistakes are costly.</text>` +
    chips(['Medical devices', 'MDR', 'ISO 13485', 'GDPR'], 24, 112, 238);
  const pb =
    `<text class="lab" x="24" y="34">PROBENTA · COMPLIANCE SAAS</text>` +
    `<text class="h3" x="24" y="68">Reporting vulnerabilities</text>` +
    `<text class="h3" x="24" y="90">to authorities on time.</text>` +
    `<text class="sub" x="24" y="114">Cyber Resilience Act</text>` + deadlines();
  const st =
    `<text class="lab" x="24" y="34">STACK</text>` +
    chips(['TypeScript', 'React', 'Next.js', 'NestJS', 'Laravel', 'GraphQL', 'PostgreSQL', 'Docker'], 24, 54, 238);

  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="-1 -1 882 402" role="img" aria-labelledby="t"><title id="t">Ayoub Tougani, software engineer. Web, AI, product.</title><style>${css}</style>` +
    `<defs><clipPath id="c"><rect width="572" height="208" rx="${R}"/></clipPath>` +
    `<radialGradient id="g1"><stop offset="0" stop-color="#3D6BFF" stop-opacity=".9"/><stop offset="1" stop-color="#3D6BFF" stop-opacity="0"/></radialGradient>` +
    `<radialGradient id="g2"><stop offset="0" stop-color="#4FD6C0" stop-opacity=".45"/><stop offset="1" stop-color="#4FD6C0" stop-opacity="0"/></radialGradient></defs>` +
    tile(0, 0, 572, 208, 'in', intro) + tile(584, 0, 296, 208, '', ex) +
    tile(0, 220, 286, 180, '', sa) + tile(298, 220, 284, 180, '', pb) + tile(594, 220, 286, 180, '', st) +
    `</svg>\n`;
}

for (const [name, t] of Object.entries(THEMES)) writeFileSync(new URL(`assets/bento-${name}.svg`, import.meta.url), bento(t));
