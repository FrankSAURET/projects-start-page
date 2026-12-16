/** Colours of the tile behind a card's icon: the configured background, and what stays readable on it. */
export interface IconColors {
    background: string;
    /** For text icons and the default folder, which would otherwise use a theme colour. */
    foreground: string;
}

export const DEFAULT_ICON_BACKGROUND = '#ffffff';

/** Reads "#rgb" or "#rrggbb"; "auto" gives undefined (theme colours), anything unreadable the default. */
export function parseIconBackground(raw: unknown): IconColors | undefined {
    const text = String(raw ?? '').trim().toLowerCase();
    if (text === 'auto') {
        return undefined;
    }
    let background = /^#([0-9a-f]{3}|[0-9a-f]{6})$/.test(text) ? text : DEFAULT_ICON_BACKGROUND;
    if (background.length === 4) {
        background = '#' + [...background.slice(1)].map(digit => digit + digit).join('');
    }
    const [r, g, b] = [1, 3, 5].map(i => parseInt(background.slice(i, i + 2), 16));
    // Perceived brightness, 0-255 (ITU-R BT.601 weights)
    const brightness = 0.299 * r + 0.587 * g + 0.114 * b;
    return { background, foreground: brightness > 140 ? '#333333' : '#f3f3f3' };
}
