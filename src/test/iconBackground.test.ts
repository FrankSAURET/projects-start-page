import { test } from 'node:test';
import * as assert from 'node:assert/strict';
import * as fs from 'node:fs';
import * as path from 'node:path';
import { DEFAULT_ICON_BACKGROUND, parseIconBackground } from '../iconBackground';

test('icon background: short and long hex, with a readable foreground', () => {
    assert.deepEqual(parseIconBackground('#FFF'), { background: '#ffffff', foreground: '#333333' });
    assert.deepEqual(parseIconBackground(' #1e1e1e '), { background: '#1e1e1e', foreground: '#f3f3f3' });
});

test('icon background: auto keeps the theme colours, nonsense gives the default', () => {
    assert.equal(parseIconBackground('auto'), undefined);
    for (const bad of ['', 'white', '#12', '#12345', undefined, null]) {
        assert.equal(parseIconBackground(bad)?.background, DEFAULT_ICON_BACKGROUND, String(bad));
    }
});

test('icon background: the setting in package.json has the same default and accepts the same values', () => {
    const manifest = JSON.parse(fs.readFileSync(path.join(__dirname, '../../package.json'), 'utf8'));
    const setting = manifest.contributes.configuration.properties['projectsStartPage.iconBackground'];
    assert.equal(setting.default, DEFAULT_ICON_BACKGROUND);
    const pattern = new RegExp(setting.pattern);
    for (const good of [setting.default, 'auto', '#FFF', '#1e1e1e']) {
        assert.match(good, pattern);
    }
    for (const bad of ['', 'white', '#12', '#12345']) {
        assert.doesNotMatch(bad, pattern);
    }
});
