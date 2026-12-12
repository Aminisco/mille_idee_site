import { routes } from './app.routes';
import { DONATION_CONFIG } from './config/donation';
import { isHttpsUrl, isPlaceholder } from './config/values';

describe('routes', () => {
  const indexable = routes.filter(r => r.component && !r.data?.['noindex']);

  it('gives every indexable route a title and a description of 160 characters max', () => {
    expect(indexable.length).toBeGreaterThan(0);
    for (const r of indexable) {
      expect(typeof r.title).withContext(`title of "${r.path}"`).toBe('string');
      const description = r.data?.['description'] as string | undefined;
      expect(description).withContext(`description of "${r.path}"`).toBeTruthy();
      expect(description!.length).withContext(`description length of "${r.path}"`).toBeLessThanOrEqual(160);
    }
  });

  it('lists every indexable route in the sitemap', async () => {
    const response = await fetch('/sitemap.xml');
    expect(response.ok).withContext('sitemap.xml must be served by Karma').toBeTrue();
    const xml = await response.text();
    for (const r of indexable) {
      const url = r.path ? `https://mille-idees.be/${r.path}` : 'https://mille-idees.be/';
      expect(xml).withContext(`sitemap entry for "${r.path}"`).toContain(`<loc>${url}</loc>`);
    }
  });

  it('leaves out of the sitemap every noindex route', async () => {
    const xml = await (await fetch('/sitemap.xml')).text();
    const hidden = routes.filter(r => r.component && r.path && r.path !== '**' && r.data?.['noindex']);
    expect(hidden.length).toBeGreaterThan(0);
    for (const r of hidden) {
      expect(xml).withContext(`sitemap entry for "${r.path}"`).not.toContain(`/${r.path}</loc>`);
    }
  });

  it('keeps the shop route reachable by its URL but out of search engines', () => {
    const boutique = routes.find(r => r.path === 'boutique');
    expect(boutique?.component).withContext('route boutique').toBeDefined();
    expect(boutique?.data?.['noindex']).toBeTrue();
  });

  it('serves the privacy page as an indexable route', () => {
    const privacy = routes.find(r => r.path === 'confidentialite');
    expect(privacy?.component).withContext('route confidentialite').toBeDefined();
    expect(privacy?.data?.['noindex']).toBeFalsy();
  });

  it('mentions Bancontact in the /don description only when the payment link is set', () => {
    const description = routes.find(r => r.path === 'don')?.data?.['description'] as string | undefined;
    expect(description).toBeTruthy();
    const paymentReady = !isPlaceholder(DONATION_CONFIG.paymentLink) && isHttpsUrl(DONATION_CONFIG.paymentLink);
    expect(/bancontact/i.test(description!)).withContext(`paymentReady=${paymentReady}`).toBe(paymentReady);
  });
});
