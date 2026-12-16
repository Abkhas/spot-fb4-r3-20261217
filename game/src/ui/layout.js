// The screen's grammar, in one place: 1024x640, a 58px header, a 120px footer and
// two panels 458x457 with a 22px gutter and 43px margins. Every drawing module
// reads these numbers so nothing drifts by a pixel.

export const SCREEN = { width: 1024, height: 640 };

export const LAYOUT = {
  header: 58,
  footer: 120,
  margin: 43,
  gutter: 22,
  panel: { width: 458, height: 457 },
  frame: { width: 5, gap: 3, ornament: 18 },
  rival: { width: 400, height: 60 },
  badge: { radius: 22, number: 8 },
};

/** The rival pill's top-left corner: floating over the panels' top edge. */
export function rivalOrigin() {
  return { x: 512 - LAYOUT.rival.width / 2, y: LAYOUT.header + 6 };
}

/** The two panels' top-left corners: under the header, left at the margin, right after the gutter. */
export function panelOrigins() {
  const { margin, gutter, panel, header } = LAYOUT;
  const top = header + 5;
  return [
    { x: margin, y: top },
    { x: margin + panel.width + gutter, y: top },
  ];
}

/** The footer's top edge and its BANK / CARRY halves. */
export function footerBox() {
  return { x: 0, y: SCREEN.height - LAYOUT.footer, width: SCREEN.width, height: LAYOUT.footer };
}

export function bankCarryBoxes() {
  const f = footerBox();
  const width = 190;
  const height = 44;
  const y = f.y + 8;
  return {
    bank: { x: SCREEN.width - 2 * width - 34, y, width, height },
    carry: { x: SCREEN.width - width - 24, y, width, height },
  };
}

/** Where a panel-space point lands on the screen for a given panel. */
export function toScreen(origin, x, y) {
  return { x: origin.x + x, y: origin.y + y };
}

/** The panel under a screen point, or -1. */
export function panelAt(sx, sy) {
  const origins = panelOrigins();
  for (let i = 0; i < origins.length; i += 1) {
    const o = origins[i];
    if (sx >= o.x && sx <= o.x + LAYOUT.panel.width && sy >= o.y && sy <= o.y + LAYOUT.panel.height) return i;
  }
  return -1;
}
