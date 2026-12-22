import { describe, expect, it } from 'vitest';
import { ui } from '../src/ui';

describe('Maven browser UI responses', () => {
	const bindings = {
		SERVER_NAME: 'Test Maven Server',
		REPOSITORIES: '',
		CF_VERSION_METADATA: { id: 'test' },
	} as unknown as Env;

	it.each([{}, { 'HX-Request': 'true' }])('returns a consistent document for requests %o', async (headers) => {
		const response = await ui.request('https://example.com/', { headers }, bindings);
		const html = await response.text();

		expect(response.headers.get('Cache-Control')).toBe('no-store');
		expect(html.match(/<main>/g)).toHaveLength(1);
		expect(html).toContain('hx-select="#content"');
		expect(html).toContain('<div id="content"');
	});
});