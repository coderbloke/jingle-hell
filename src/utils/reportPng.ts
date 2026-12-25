import { BADGES, ENDINGS, MECHANICS_MODES, SPICE_LEVELS, t } from '../data/i18n';
import { PERSONAS } from '../data/personas';
import type { Lang, RunState } from '../types/game';

export function buildShareSummaryText(run: RunState, lang: Lang): string {
  const persona = PERSONAS[run.personaId];
  const ending = ENDINGS[run.endingId || 'burnout_nap'] || ENDINGS.burnout_nap;
  const mode = MECHANICS_MODES[run.mechanicsMode];
  const spice = SPICE_LEVELS[run.spiceLevel];
  const badgeNames = run.earnedBadges
    .map((b) => (BADGES[b] ? `${BADGES[b].emoji} ${t(BADGES[b].name, lang)}` : ''))
    .filter(Boolean)
    .join(', ');

  if (lang === 'hu') {
    return [
      `🎄 Káosz és Kakaó — Ünnepi Túlélési Jelentés`,
      `🏆 Befejezés: ${ending.badgeEmoji} ${ending.title.hu} (${run.victory ? 'TÚLÉLTE!' : `${run.act}. Felvonás`})`,
      `🎭 Karakter: ${persona.name.hu} | ${mode.name.hu} • ${spice.name.hu}`,
      `📊 Pontszám: ${run.score} | Épelméjűség: ${run.sanity}/${run.maxSanity} | Büdzsé: ${run.budget}`,
      `🧭 Iránytű: ${run.warmthCompass > 0 ? `+${run.warmthCompass} Melegség` : `${run.warmthCompass} Cinizmus`}`,
      badgeNames ? `🏅 Jelvények: ${badgeNames}` : '',
    ]
      .filter(Boolean)
      .join('\n');
  }

  return [
    `🎄 Jingle Hell & Warm Cocoa — Holiday Survival Report`,
    `🏆 Ending: ${ending.badgeEmoji} ${ending.title.en} (${run.victory ? 'SURVIVED!' : `Act ${run.act}`})`,
    `🎭 Persona: ${persona.name.en} | ${mode.name.en} • ${spice.name.en}`,
    `📊 Score: ${run.score} | Sanity: ${run.sanity}/${run.maxSanity} | Budget: ${run.budget}`,
    `🧭 Compass: ${run.warmthCompass > 0 ? `+${run.warmthCompass} Warmth` : `${run.warmthCompass} Cynicism`}`,
    badgeNames ? `🏅 Badges: ${badgeNames}` : '',
  ]
    .filter(Boolean)
    .join('\n');
}

export async function downloadHolidayReportPng(run: RunState, lang: Lang): Promise<void> {
  const canvas = document.createElement('canvas');
  canvas.width = 1080;
  canvas.height = 680;
  const ctx = canvas.getContext('2d');
  if (!ctx) return;

  const persona = PERSONAS[run.personaId];
  const ending = ENDINGS[run.endingId || 'burnout_nap'] || ENDINGS.burnout_nap;
  const mode = MECHANICS_MODES[run.mechanicsMode];
  const spice = SPICE_LEVELS[run.spiceLevel];

  // Background gradient
  const grad = ctx.createLinearGradient(0, 0, 1080, 680);
  grad.addColorStop(0, '#0f172a');
  grad.addColorStop(0.55, '#1e1b4b');
  grad.addColorStop(1, '#3b1525');
  ctx.fillStyle = grad;
  ctx.fillRect(0, 0, 1080, 680);

  // Subtle snow dots
  ctx.fillStyle = 'rgba(255,255,255,0.22)';
  for (let i = 0; i < 65; i++) {
    const x = (i * 97 + 41) % 1080;
    const y = (i * 61 + 29) % 680;
    ctx.beginPath();
    ctx.arc(x, y, 1.5 + (i % 3), 0, Math.PI * 2);
    ctx.fill();
  }

  // Ornate storybook border
  ctx.strokeStyle = '#fbbf24';
  ctx.lineWidth = 4;
  ctx.strokeRect(24, 24, 1032, 632);
  ctx.strokeStyle = 'rgba(251, 191, 36, 0.35)';
  ctx.lineWidth = 1.5;
  ctx.strokeRect(36, 36, 1008, 608);

  // Title banner
  ctx.fillStyle = '#fde68a';
  ctx.font = 'bold 22px Georgia, serif';
  ctx.fillText(
    lang === 'hu'
      ? 'KÁOSZ ÉS KAKAÓ • ÜNNEPI TÚLÉLÉSI JELENTÉS'
      : 'JINGLE HELL & WARM COCOA • HOLIDAY SURVIVAL REPORT',
    64,
    84
  );

  // Portrait circle / frame
  try {
    const img = await new Promise<HTMLImageElement>((resolve, reject) => {
      const el = new Image();
      el.crossOrigin = 'anonymous';
      el.onload = () => resolve(el);
      el.onerror = reject;
      el.src = persona.portrait;
    });
    ctx.save();
    ctx.beginPath();
    ctx.roundRect(64, 114, 220, 220, 20);
    ctx.clip();
    ctx.drawImage(img, 64, 114, 220, 220);
    ctx.restore();
    ctx.strokeStyle = '#fbbf24';
    ctx.lineWidth = 3;
    ctx.beginPath();
    ctx.roundRect(64, 114, 220, 220, 20);
    ctx.stroke();
  } catch {
    ctx.fillStyle = '#1e293b';
    ctx.fillRect(64, 114, 220, 220);
  }

  // Ending Title
  ctx.fillStyle = '#ffffff';
  ctx.font = 'bold 46px Georgia, serif';
  ctx.fillText(`${ending.badgeEmoji} ${t(ending.title, lang)}`, 314, 168);

  ctx.fillStyle = '#fcd34d';
  ctx.font = '600 22px sans-serif';
  ctx.fillText(
    `${t(persona.name, lang)}  •  ${t(mode.name, lang)}  •  ${t(spice.name, lang)}`,
    314,
    208
  );

  // Tagline wrap
  ctx.fillStyle = '#e2e8f0';
  ctx.font = 'italic 20px Georgia, serif';
  const tagWords = t(ending.tagline, lang).split(' ');
  let line = '';
  let y = 250;
  for (const w of tagWords) {
    const test = line ? `${line} ${w}` : w;
    if (ctx.measureText(test).width > 680) {
      ctx.fillText(line, 314, y);
      line = w;
      y += 28;
    } else {
      line = test;
    }
  }
  if (line) ctx.fillText(line, 314, y);

  // Stat boxes
  const stats = [
    { label: lang === 'hu' ? 'PONTSZÁM' : 'SCORE', val: `${run.score}` },
    { label: lang === 'hu' ? 'ÉPELMÉJŰSÉG' : 'SANITY', val: `${run.sanity}/${run.maxSanity}` },
    { label: lang === 'hu' ? 'BÜDZSÉ' : 'BUDGET', val: `${run.budget}` },
    {
      label: lang === 'hu' ? 'IRÁNYTŰ' : 'COMPASS',
      val: run.warmthCompass > 0 ? `+${run.warmthCompass} 🔥` : `${run.warmthCompass} ❄️`,
    },
  ];

  stats.forEach((s, idx) => {
    const bx = 64 + idx * 242;
    const by = 372;
    ctx.fillStyle = 'rgba(15, 23, 42, 0.78)';
    ctx.beginPath();
    ctx.roundRect(bx, by, 224, 96, 14);
    ctx.fill();
    ctx.strokeStyle = 'rgba(251, 191, 36, 0.35)';
    ctx.lineWidth = 1.5;
    ctx.stroke();

    ctx.fillStyle = '#94a3b8';
    ctx.font = 'bold 14px sans-serif';
    ctx.fillText(s.label, bx + 20, by + 32);

    ctx.fillStyle = '#fef3c7';
    ctx.font = 'bold 30px sans-serif';
    ctx.fillText(s.val, bx + 20, by + 72);
  });

  // Badges strip
  ctx.fillStyle = '#fde68a';
  ctx.font = 'bold 18px sans-serif';
  ctx.fillText(
    lang === 'hu' ? 'MEGSZERZETT ÜNNEPI JELVÉNYEK:' : 'EARNED SILLY HOLIDAY BADGES:',
    64,
    514
  );

  const badgesText =
    run.earnedBadges.length > 0
      ? run.earnedBadges
          .map((id) => (BADGES[id] ? `${BADGES[id].emoji} ${t(BADGES[id].name, lang)}` : ''))
          .filter(Boolean)
          .join('   •   ')
      : lang === 'hu'
        ? '☕ Túlélő Lelkület'
        : '☕ Pure Holiday Spirit';

  ctx.fillStyle = '#f8fafc';
  ctx.font = '600 18px sans-serif';
  ctx.fillText(badgesText.slice(0, 96), 64, 550);

  // Footer
  ctx.fillStyle = 'rgba(253, 230, 138, 0.65)';
  ctx.font = '15px sans-serif';
  ctx.fillText(
    lang === 'hu'
      ? 'Káosz és Kakaó: Karácsonyi Túlélő • Boldog Új Évet!'
      : 'Jingle Hell & Warm Cocoa • Happy Holidays & New Year!',
    64,
    616
  );

  const link = document.createElement('a');
  link.download = `jingle-hell-report-${run.endingId || 'run'}.png`;
  link.href = canvas.toDataURL('image/png');
  link.click();
}
