import { ForecastResult } from '../types';

export interface ShareCardPayload {
  playerName: string;
  correctCount: number;
  totalQuestions: number;
  points: number;
  maxCombo: number;
  forecast: ForecastResult;
  gameUrl: string;
}

function roundRect(
  ctx: CanvasRenderingContext2D,
  x: number,
  y: number,
  w: number,
  h: number,
  r: number
) {
  ctx.beginPath();
  ctx.moveTo(x + r, y);
  ctx.arcTo(x + w, y, x + w, y + h, r);
  ctx.arcTo(x + w, y + h, x, y + h, r);
  ctx.arcTo(x, y + h, x, y, r);
  ctx.arcTo(x, y, x + w, y, r);
  ctx.closePath();
}

function drawWrappedText(
  ctx: CanvasRenderingContext2D,
  text: string,
  x: number,
  y: number,
  maxWidth: number,
  lineHeight: number,
  maxLines = 5
): number {
  const words = text.split(' ');
  let line = '';
  let currentY = y;
  let lineCount = 0;

  for (let i = 0; i < words.length; i++) {
    const testLine = line ? `${line} ${words[i]}` : words[i];
    if (ctx.measureText(testLine).width > maxWidth && line) {
      ctx.fillText(line, x, currentY);
      line = words[i];
      currentY += lineHeight;
      lineCount++;
      if (lineCount >= maxLines - 1) break;
    } else {
      line = testLine;
    }
  }
  if (line) {
    ctx.fillText(line, x, currentY);
    currentY += lineHeight;
  }
  return currentY;
}

function drawCanvasSanta2027(ctx: CanvasRenderingContext2D, cx: number, cy: number, scale = 1) {
  ctx.save();
  ctx.translate(cx, cy);
  ctx.scale(scale, scale);

  // Soft gold aura
  const aura = ctx.createRadialGradient(0, 0, 20, 0, 0, 145);
  aura.addColorStop(0, 'rgba(254, 243, 199, 0.38)');
  aura.addColorStop(1, 'rgba(254, 243, 199, 0)');
  ctx.fillStyle = aura;
  ctx.beginPath();
  ctx.arc(0, 0, 145, 0, Math.PI * 2);
  ctx.fill();

  // Shoulders
  ctx.fillStyle = '#D62839';
  ctx.beginPath();
  ctx.moveTo(-78, 118);
  ctx.bezierCurveTo(-78, 66, -42, 46, 0, 46);
  ctx.bezierCurveTo(42, 46, 78, 66, 78, 118);
  ctx.closePath();
  ctx.fill();

  // Center coat white strip
  roundRect(ctx, -12, 68, 24, 50, 12);
  ctx.fillStyle = '#FFFFFF';
  ctx.fill();

  ctx.fillStyle = '#F5B700';
  ctx.beginPath();
  ctx.arc(0, 84, 4.5, 0, Math.PI * 2);
  ctx.arc(0, 102, 4.5, 0, Math.PI * 2);
  ctx.fill();

  // Hat back
  ctx.fillStyle = '#D62839';
  ctx.beginPath();
  ctx.moveTo(-58, -34);
  ctx.bezierCurveTo(-50, -96, 8, -116, 56, -92);
  ctx.bezierCurveTo(78, -82, 92, -58, 96, -34);
  ctx.quadraticCurveTo(60, -48, -58, -34);
  ctx.closePath();
  ctx.fill();

  // Pom-pom
  ctx.fillStyle = '#FFFFFF';
  ctx.beginPath();
  ctx.arc(98, -32, 16, 0, Math.PI * 2);
  ctx.fill();
  ctx.fillStyle = '#F5B700';
  ctx.beginPath();
  ctx.arc(98, -32, 6, 0, Math.PI * 2);
  ctx.fill();

  // Ears
  ctx.fillStyle = '#FAD2B8';
  ctx.beginPath();
  ctx.arc(-58, 0, 12, 0, Math.PI * 2);
  ctx.arc(58, 0, 12, 0, Math.PI * 2);
  ctx.fill();

  // Face
  ctx.fillStyle = '#FFE0CC';
  ctx.beginPath();
  ctx.ellipse(0, -2, 56, 52, 0, 0, Math.PI * 2);
  ctx.fill();

  // Beard
  ctx.fillStyle = '#FFFFFF';
  ctx.beginPath();
  ctx.moveTo(-56, 4);
  ctx.bezierCurveTo(-62, 38, -50, 74, 0, 82);
  ctx.bezierCurveTo(50, 74, 62, 38, 56, 4);
  ctx.quadraticCurveTo(0, 20, -56, 4);
  ctx.closePath();
  ctx.fill();

  // Smile
  ctx.strokeStyle = '#9A3412';
  ctx.lineWidth = 4;
  ctx.lineCap = 'round';
  ctx.beginPath();
  ctx.arc(0, 22, 14, 0.2 * Math.PI, 0.8 * Math.PI);
  ctx.stroke();

  // Mustache
  ctx.fillStyle = '#FFFFFF';
  ctx.beginPath();
  ctx.moveTo(0, 14);
  ctx.bezierCurveTo(-20, 8, -38, 12, -44, 26);
  ctx.quadraticCurveTo(-18, 30, 0, 19);
  ctx.quadraticCurveTo(18, 30, 44, 26);
  ctx.bezierCurveTo(38, 12, 20, 8, 0, 14);
  ctx.fill();

  // Nose
  ctx.fillStyle = '#F29F8F';
  ctx.beginPath();
  ctx.arc(0, 8, 9, 0, Math.PI * 2);
  ctx.fill();

  // Hat brim
  roundRect(ctx, -64, -46, 128, 26, 13);
  ctx.fillStyle = '#FFFFFF';
  ctx.fill();

  roundRect(ctx, -60, -25, 120, 4, 2);
  ctx.fillStyle = '#F5B700';
  ctx.fill();

  // Futuristic Visor
  roundRect(ctx, -56, -21, 112, 31, 12);
  ctx.fillStyle = '#F5B700';
  ctx.fill();

  roundRect(ctx, -51, -17, 102, 23, 9);
  ctx.fillStyle = '#0F1D3A';
  ctx.fill();

  // Glowing visor eyes
  ctx.fillStyle = '#FDE68A';
  roundRect(ctx, -34, -9, 19, 7, 3.5);
  ctx.fill();
  roundRect(ctx, 15, -9, 19, 7, 3.5);
  ctx.fill();

  ctx.restore();
}

export async function generateShareCardBlob(payload: ShareCardPayload): Promise<Blob> {
  const width = 1080;
  const height = 1350;
  const canvas = document.createElement('canvas');
  canvas.width = width;
  canvas.height = height;
  const ctx = canvas.getContext('2d');
  if (!ctx) throw new Error('Canvas nije dostupan.');

  // Background gradient (midnight festive navy)
  const bg = ctx.createLinearGradient(0, 0, width, height);
  bg.addColorStop(0, '#0F1D3A');
  bg.addColorStop(0.52, '#162A52');
  bg.addColorStop(1, '#0A152C');
  ctx.fillStyle = bg;
  ctx.fillRect(0, 0, width, height);

  // Subtle decorative crimson & gold orbs
  const redOrb = ctx.createRadialGradient(130, 120, 10, 130, 120, 320);
  redOrb.addColorStop(0, 'rgba(214, 40, 57, 0.36)');
  redOrb.addColorStop(1, 'rgba(214, 40, 57, 0)');
  ctx.fillStyle = redOrb;
  ctx.fillRect(0, 0, width, height);

  const goldOrb = ctx.createRadialGradient(940, 220, 10, 940, 220, 340);
  goldOrb.addColorStop(0, 'rgba(245, 183, 0, 0.28)');
  goldOrb.addColorStop(1, 'rgba(245, 183, 0, 0)');
  ctx.fillStyle = goldOrb;
  ctx.fillRect(0, 0, width, height);

  // Decorative snowflakes
  ctx.fillStyle = 'rgba(255, 255, 255, 0.28)';
  const flakeCoords = [
    [95, 260, 5], [160, 120, 4], [240, 340, 6], [860, 110, 5],
    [960, 330, 7], [920, 450, 4], [120, 480, 6], [80, 1140, 5],
    [990, 1080, 6], [760, 1180, 4], [320, 1190, 5],
  ];
  for (const [fx, fy, fr] of flakeCoords) {
    ctx.beginPath();
    ctx.arc(fx, fy, fr, 0, Math.PI * 2);
    ctx.fill();
  }

  // Outer gold hairline frame
  ctx.strokeStyle = 'rgba(245, 183, 0, 0.45)';
  ctx.lineWidth = 3;
  roundRect(ctx, 40, 40, width - 80, height - 80, 44);
  ctx.stroke();

  // Top title
  ctx.textAlign = 'center';
  ctx.fillStyle = '#FDE68A';
  ctx.font = '700 28px "Plus Jakarta Sans", system-ui, sans-serif';
  ctx.fillText('NOVOGODIŠNJI KVIZ 2027.', width / 2, 116);

  ctx.fillStyle = '#FFFFFF';
  ctx.font = '800 54px "Outfit", system-ui, sans-serif';
  ctx.fillText('Djed Mraz iz budućnosti', width / 2, 178);

  // Santa illustration
  drawCanvasSanta2027(ctx, width / 2, 342, 1.15);

  // Player name & score panel
  roundRect(ctx, 84, 492, width - 168, 286, 36);
  ctx.fillStyle = '#FFFFFF';
  ctx.fill();

  ctx.fillStyle = '#64748B';
  ctx.font = '600 26px "Plus Jakarta Sans", system-ui, sans-serif';
  ctx.fillText('IGRAČ', width / 2, 548);

  ctx.fillStyle = '#0F1D3A';
  ctx.font = '800 50px "Outfit", system-ui, sans-serif';
  const safeName = payload.playerName.length > 22
    ? `${payload.playerName.slice(0, 21)}…`
    : payload.playerName;
  ctx.fillText(safeName || 'Gost', width / 2, 604);

  // Divider line
  ctx.strokeStyle = '#E2E8F0';
  ctx.lineWidth = 2;
  ctx.beginPath();
  ctx.moveTo(140, 634);
  ctx.lineTo(width - 140, 634);
  ctx.stroke();

  // 3 metrics across
  const accuracy = payload.totalQuestions > 0
    ? Math.round((payload.correctCount / payload.totalQuestions) * 100)
    : 0;

  const col1 = width / 2 - 260;
  const col2 = width / 2;
  const col3 = width / 2 + 260;

  ctx.fillStyle = '#D62839';
  ctx.font = '800 56px "Outfit", system-ui, sans-serif';
  ctx.fillText(`${payload.correctCount}/${payload.totalQuestions}`, col1, 712);
  ctx.fillStyle = '#475569';
  ctx.font = '600 22px "Plus Jakarta Sans", system-ui, sans-serif';
  ctx.fillText('TOČNIH', col1, 748);

  ctx.fillStyle = '#0F1D3A';
  ctx.font = '800 56px "Outfit", system-ui, sans-serif';
  ctx.fillText(`${payload.points}`, col2, 712);
  ctx.fillStyle = '#475569';
  ctx.font = '600 22px "Plus Jakarta Sans", system-ui, sans-serif';
  ctx.fillText('BODOVA', col2, 748);

  ctx.fillStyle = '#D99B00';
  ctx.font = '800 56px "Outfit", system-ui, sans-serif';
  ctx.fillText(`x${Math.max(1, payload.maxCombo)}`, col3, 712);
  ctx.fillStyle = '#475569';
  ctx.font = '600 22px "Plus Jakarta Sans", system-ui, sans-serif';
  ctx.fillText(`${accuracy}% TOČNOSTI`, col3, 748);

  // Forecast card
  roundRect(ctx, 84, 816, width - 168, 344, 36);
  ctx.fillStyle = 'rgba(254, 243, 199, 0.96)';
  ctx.fill();

  ctx.fillStyle = '#92400E';
  ctx.font = '700 24px "Plus Jakarta Sans", system-ui, sans-serif';
  ctx.fillText('PROGNOZA ZA 2027.', width / 2, 872);

  ctx.fillStyle = '#0F1D3A';
  ctx.font = '800 38px "Outfit", system-ui, sans-serif';
  ctx.fillText(payload.forecast.title, width / 2, 926);

  ctx.fillStyle = '#1E293B';
  ctx.font = '500 27px "Plus Jakarta Sans", system-ui, sans-serif';
  const afterMsg = drawWrappedText(
    ctx,
    payload.forecast.message,
    width / 2,
    982,
    width - 260,
    38,
    4
  );

  ctx.fillStyle = '#B45309';
  ctx.font = '700 23px "Plus Jakarta Sans", system-ui, sans-serif';
  ctx.fillText(`Sretni predmet: ${payload.forecast.luckyItem}`, width / 2, Math.min(1124, afterMsg + 14));

  // Footer URL
  ctx.fillStyle = '#FDE68A';
  ctx.font = '700 25px "Plus Jakarta Sans", system-ui, sans-serif';
  ctx.fillText('Pokušaj i ti oboriti moj rezultat!', width / 2, 1226);

  const cleanUrl = payload.gameUrl.length > 62 ? `${payload.gameUrl.slice(0, 61)}…` : payload.gameUrl;
  ctx.fillStyle = 'rgba(255, 255, 255, 0.78)';
  ctx.font = '500 21px "Plus Jakarta Sans", system-ui, sans-serif';
  ctx.fillText(cleanUrl, width / 2, 1266);

  return new Promise<Blob>((resolve, reject) => {
    canvas.toBlob((blob) => {
      if (blob) resolve(blob);
      else reject(new Error('Neuspjelo stvaranje slike.'));
    }, 'image/png');
  });
}

export async function shareOrDownloadResultCard(
  payload: ShareCardPayload
): Promise<{ status: 'shared' | 'downloaded'; message: string; blob: Blob }> {
  const blob = await generateShareCardBlob(payload);
  const fileName = `kviz-2027-${payload.playerName.replace(/[^a-zA-Z0-9čćžšđČĆŽŠĐ_-]+/g, '-').toLowerCase() || 'rezultat'}.png`;
  const file = new File([blob], fileName, { type: 'image/png' });
  const shareText = `Odigrao/la sam Novogodišnji kviz 2027. – Djed Mraz iz budućnosti! Rezultat: ${payload.correctCount}/${payload.totalQuestions} (${payload.points} bodova). Prognoza: ${payload.forecast.title}. Pokušaj i ti!`;

  // Mobile native Web Share with image file when supported
  if (
    typeof navigator !== 'undefined' &&
    typeof navigator.share === 'function' &&
    typeof navigator.canShare === 'function' &&
    navigator.canShare({ files: [file] })
  ) {
    try {
      await navigator.share({
        title: 'Novogodišnji kviz 2027.',
        text: shareText,
        url: payload.gameUrl,
        files: [file],
      });
      return { status: 'shared', message: 'Kartica rezultata je podijeljena!', blob };
    } catch (err) {
      // User canceled share sheet — fall through quietly without forcing error
      if (err instanceof Error && err.name === 'AbortError') {
        return { status: 'shared', message: 'Dijeljenje je otkazano.', blob };
      }
    }
  }

  // Desktop fallback: download PNG + copy link to clipboard
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = fileName;
  document.body.appendChild(a);
  a.click();
  document.body.removeChild(a);
  window.setTimeout(() => URL.revokeObjectURL(url), 1500);

  let copied = false;
  if (typeof navigator !== 'undefined' && navigator.clipboard?.writeText) {
    try {
      await navigator.clipboard.writeText(payload.gameUrl);
      copied = true;
    } catch {
      copied = false;
    }
  }

  return {
    status: 'downloaded',
    message: copied
      ? 'PNG kartica je preuzeta, a link igre kopiran u međuspremnik!'
      : 'PNG kartica je preuzeta! Link možeš kopirati iz adresne trake.',
    blob,
  };
}
