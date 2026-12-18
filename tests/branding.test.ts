import { expect, test } from 'bun:test';
import { createElement } from 'react';
import { renderToStaticMarkup } from 'react-dom/server';
import { OproxLogo } from '../src/components/OproxLogo';

test('the collapsed sidebar keeps the same accessible mark without the lettering', () => {
  const render = (compact: boolean) =>
    renderToStaticMarkup(createElement(OproxLogo, { compact, label: 'oprox', className: 'brand' }));
  const full = render(false);
  const mark = render(true);
  for (const svg of [full, mark]) {
    expect(svg).toContain('aria-label="oprox"');
    expect(svg).toContain('<image');
  }
  expect(full).toContain('fill="currentColor"');
  expect(full).toContain('<path');
  expect(mark).not.toContain('<path');
});

test('all locales keep the sidebar brand distinct from the upstream plugin source', async () => {
  for (const language of ['en', 'zh-CN', 'zh-TW', 'ru']) {
    const locale = await Bun.file(`${import.meta.dir}/../src/i18n/locales/${language}.json`).json();
    expect(locale.plugin_store.cli_proxy_api_source).toContain('CLIProxyAPI');
    expect(locale.title.abbr).toBe('oprox');
    expect(locale.sidebar).not.toHaveProperty('subtitle');
  }
});
