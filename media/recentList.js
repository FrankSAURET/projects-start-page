// Pure list logic for recent projects: search, sort, paging. No DOM, so it runs in the
// webview (as window.StartPageList) and in Node tests (via require).
(function (root) {
    'use strict';

    const DEFAULT_GRID = { columns: 3, rows: 4 };
    const DEFAULT_PER_PAGE = DEFAULT_GRID.columns * DEFAULT_GRID.rows;

    const collator = new Intl.Collator(undefined, { numeric: true, sensitivity: 'base' });

    const COMPARERS = {
        'recent': (a, b) => a.recency - b.recency,
        'name-asc': (a, b) => collator.compare(a.name, b.name) || a.recency - b.recency,
        'name-desc': (a, b) => collator.compare(b.name, a.name) || a.recency - b.recency,
        'location': (a, b) => collator.compare(a.location, b.location) || collator.compare(a.name, b.name)
    };

    /** Every word of the query must appear in the name, location, remote label or note. */
    function matches(project, query) {
        const words = query.toLowerCase().split(/\s+/).filter(Boolean);
        if (words.length === 0) {
            return true;
        }
        const haystack = [project.name, project.location, project.remote, project.note]
            .filter(Boolean).join('\n').toLowerCase();
        return words.every(word => haystack.includes(word));
    }

    /**
     * Filters (search, hideMissing, pinnedOnly), then sorts with pinned projects first;
     * never mutates the input.
     */
    function arrange(projects, options) {
        const { query = '', sort, hideMissing = false, pinnedOnly = false } = options || {};
        const compare = COMPARERS[sort] || COMPARERS.recent;
        return projects
            .filter(p => !(hideMissing && p.missing) && !(pinnedOnly && !p.pinned) && matches(p, query))
            .sort((a, b) => (Number(b.pinned) - Number(a.pinned)) ||
                (a.pinned ? ((a.pinOrder ?? Infinity) - (b.pinOrder ?? Infinity)) || compare(a, b) : compare(a, b)));
    }

    /** Reorder against all pins, including those hidden by search, filters or paging. */
    function movePin(projects, sort, uri, direction) {
        const uris = pinnedUris(projects, sort);
        const index = uris.indexOf(uri);
        const next = index + direction;
        if (index < 0 || ![-1, 1].includes(direction) || next < 0 || next >= uris.length) {
            return undefined;
        }
        return movePinTo(projects, sort, uri, next + 1);
    }

    function pinnedUris(projects, sort) {
        return arrange(projects, { sort }).filter(project => project.pinned).map(project => project.uri);
    }

    /**
     * Put a pin at a 1-based position among all pins; those in between shift by one.
     * Positions outside the list mean its first or last place. Undefined when nothing moves.
     */
    function movePinTo(projects, sort, uri, position) {
        const uris = pinnedUris(projects, sort);
        const index = uris.indexOf(uri);
        if (index < 0 || !Number.isInteger(position)) {
            return undefined;
        }
        const next = Math.min(Math.max(position, 1), uris.length) - 1;
        if (next === index) {
            return undefined;
        }
        uris.splice(next, 0, ...uris.splice(index, 1));
        return uris;
    }

    function pageCount(total, perPage = DEFAULT_PER_PAGE) {
        return Math.max(1, Math.ceil(total / perPage));
    }

    function clampPage(page, total, perPage = DEFAULT_PER_PAGE) {
        return Math.min(Math.max(0, page | 0), pageCount(total, perPage) - 1);
    }

    function pageOf(list, page, perPage = DEFAULT_PER_PAGE) {
        const start = clampPage(page, list.length, perPage) * perPage;
        return list.slice(start, start + perPage);
    }

    /**
     * "4x3" -> 4 columns, 3 rows. "3xauto" -> 3 columns, rows fitted to the space later
     * (rows holds the default until then). Anything unreadable falls back to 3x4.
     */
    function parseGridSize(value) {
        const match = /^\s*(\d+)\s*x\s*(\d+|auto)\s*$/i.exec(String(value || ''));
        const columns = match ? Number(match[1]) : 0;
        const auto = !!match && match[2].toLowerCase() === 'auto';
        const rows = auto ? DEFAULT_GRID.rows : match ? Number(match[2]) : 0;
        return columns >= 1 && columns <= 8 && rows >= 1 && rows <= 12
            ? { columns, rows, auto }
            : { ...DEFAULT_GRID, auto: false };
    }

    /** How many rows of at least minRowHeight fit in height, with gap between rows; 1 to 12. */
    function rowsThatFit(height, minRowHeight, gap) {
        const rows = Math.floor((height + gap) / (minRowHeight + gap));
        return Math.min(12, Math.max(1, rows || 1));
    }

    /** The page that still shows the first card of the old page after the page size changes. */
    function pageAfterResize(page, oldPerPage, newPerPage) {
        return Math.floor((page * oldPerPage) / newPerPage);
    }

    const api = { DEFAULT_PER_PAGE, matches, arrange, pinnedUris, movePin, movePinTo, pageCount, clampPage, pageOf, parseGridSize, rowsThatFit, pageAfterResize };
    if (typeof module !== 'undefined' && module.exports) {
        module.exports = api;
    } else {
        root.StartPageList = api;
    }
})(typeof window !== 'undefined' ? window : globalThis);
