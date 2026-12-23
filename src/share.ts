// The picture that leaves the app: the dish with its slide label, 1080 by 1920.

export interface CardText {
  name: string;
  variant: string;
  doing: string;
  numbers: string;
  /** The specimen's colour, for the frame of the label. */
  pigment: string;
}

export const ADDRESS = 'living-math.tsortanidis.app';
export const CARD = { width: 1080, height: 1920 };

/** A rectangle with its corners cut, like a slide label. */
function label(ctx: CanvasRenderingContext2D, x: number, y: number, w: number, h: number, cut: number): void {
  ctx.beginPath();
  ctx.moveTo(x + cut, y); ctx.lineTo(x + w - cut, y); ctx.lineTo(x + w, y + cut); ctx.lineTo(x + w, y + h - cut);
  ctx.lineTo(x + w - cut, y + h); ctx.lineTo(x + cut, y + h); ctx.lineTo(x, y + h - cut); ctx.lineTo(x, y + cut);
  ctx.closePath();
}

/** Break text into lines no wider than `width`. */
function lines(ctx: CanvasRenderingContext2D, text: string, width: number): string[] {
  const out: string[] = [];
  let line = '';
  for (const word of text.split(' ')) {
    const longer = line ? `${line} ${word}` : word;
    if (line && ctx.measureText(longer).width > width) { out.push(line); line = word; } else line = longer;
  }
  return [...out, line];
}

/** Paint the card: the picture edge to edge, the label low on the left, the address under it. */
export async function paintCard(canvas: HTMLCanvasElement, pixels: Uint8ClampedArray, text: CardText): Promise<void> {
  const { width, height } = CARD, ctx = canvas.getContext('2d')!;
  canvas.width = width; canvas.height = height;
  ctx.putImageData(new ImageData(pixels as Uint8ClampedArray<ArrayBuffer>, width, height), 0, 0);
  const serif = "'Alegreya Variable', Georgia, serif", sans = "'Alegreya Sans', sans-serif", figures = `'Alegreya Sans Figures', ${sans}`;
  // Every face the card uses, with the card's own words so the Greek letters arrive too.
  const words = Object.values(text).join(' ') + ADDRESS;
  await Promise.all([`italic 600 78px ${serif}`, `italic 400 40px ${serif}`, `500 42px ${sans}`, `400 34px ${figures}`].map((font) => document.fonts.load(font, words)));

  // Darker water behind the label, so it reads on any creature.
  const shade = ctx.createLinearGradient(0, height - 720, 0, height);
  shade.addColorStop(0, 'rgba(3, 9, 13, 0)'); shade.addColorStop(1, 'rgba(3, 9, 13, 0.82)');
  ctx.fillStyle = shade; ctx.fillRect(0, height - 720, width, 720);

  const x = 64, inner = 760, pad = 40;
  ctx.font = `italic 600 78px ${serif}`;
  const name = lines(ctx, text.name, inner - 2 * pad);
  const rows = name.length * 80 + (text.variant ? 50 : 0) + 58 + 48;
  const h = rows + 2 * pad, y = height - 220 - h;
  ctx.save();
  ctx.translate(x, y + h / 2); ctx.rotate(-0.012); ctx.translate(-x, -(y + h / 2));
  label(ctx, x, y, inner, h, 22); ctx.fillStyle = '#e8ece6'; ctx.fill();
  label(ctx, x + 10, y + 10, inner - 20, h - 20, 15); ctx.strokeStyle = text.pigment; ctx.lineWidth = 3.5; ctx.stroke();
  ctx.fillStyle = '#13202a'; ctx.textBaseline = 'top';
  let ty = y + pad;
  for (const line of name) { ctx.fillText(line, x + pad, ty); ty += 80; }
  ctx.fillStyle = '#3d4a52';
  if (text.variant) { ctx.font = `italic 400 40px ${serif}`; ctx.fillText(text.variant, x + pad, ty); ty += 50; }
  ctx.font = `500 42px ${sans}`; ctx.fillText(text.doing, x + pad, ty + 8); ty += 58;
  ctx.font = `400 34px ${figures}`; ctx.fillText(text.numbers, x + pad, ty + 8);
  ctx.restore();

  ctx.font = `500 36px ${sans}`; ctx.fillStyle = 'rgba(232, 236, 230, 0.86)'; ctx.textBaseline = 'alphabetic';
  ctx.fillText(ADDRESS, x + 6, height - 132);
}

export const canShareFiles = (): boolean => {
  try {
    return 'share' in navigator && !!navigator.canShare?.({ files: [new File([new Uint8Array(1)], 'a.jpg', { type: 'image/jpeg' })] });
  } catch { return false; }
};

/** Hand the card to the phone's share sheet, or save it where there is none. Returns what happened. */
export async function sharePicture(canvas: HTMLCanvasElement, filename: string, title: string): Promise<'shared' | 'saved' | 'cancelled'> {
  const blob = await new Promise<Blob | null>((done) => canvas.toBlob(done, 'image/jpeg', 0.92));
  if (!blob) throw new Error('the picture could not be made');
  const file = new File([blob], filename, { type: 'image/jpeg' });
  if (canShareFiles()) {
    try { await navigator.share({ files: [file], title }); return 'shared'; } catch (error) {
      if ((error as DOMException).name === 'AbortError') return 'cancelled';
    }
  }
  const link = document.createElement('a');
  link.href = URL.createObjectURL(blob); link.download = filename;
  document.body.append(link); link.click(); link.remove();
  setTimeout(() => URL.revokeObjectURL(link.href), 10_000);
  return 'saved';
}

/** Share the link, or copy it where there is no share sheet. */
export async function shareLink(url: string, title: string): Promise<'shared' | 'copied' | 'cancelled' | 'shown'> {
  if ('share' in navigator && navigator.maxTouchPoints > 0) {
    try { await navigator.share({ url, title }); return 'shared'; } catch (error) {
      if ((error as DOMException).name === 'AbortError') return 'cancelled';
    }
  }
  try { await navigator.clipboard.writeText(url); return 'copied'; } catch { return 'shown'; }
}
