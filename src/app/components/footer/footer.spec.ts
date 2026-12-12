import { ComponentFixture, TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';

import { Footer } from './footer';

describe('Footer', () => {
  let component: Footer;
  let fixture: ComponentFixture<Footer>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [Footer],
      providers: [provideRouter([])]
    })
    .compileComponents();

    fixture = TestBed.createComponent(Footer);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });

  it('has a "Le site" column with the internal links in order', () => {
    const el = fixture.nativeElement as HTMLElement;
    const title = Array.from(el.querySelectorAll('h2')).find(h => h.textContent?.trim() === 'Le site')!;
    expect(title).toBeTruthy();
    const links = Array.from(title.parentElement!.querySelectorAll<HTMLAnchorElement>('a'));
    expect(links.map(a => a.textContent?.trim())).toEqual(
      ['Projets', 'Ateliers', "L'asbl", 'Faire un don', 'Contact']);
    expect(links.map(a => a.getAttribute('href'))).toEqual(
      ['/projets', '/projets#ateliers', '/asbl', '/don', '/contact']);
  });

  it('links to the privacy page from the copyright line', () => {
    const copyright = (fixture.nativeElement as HTMLElement).querySelector('.copyright')!;
    const link = copyright.querySelector<HTMLAnchorElement>('a');
    expect(link?.textContent?.trim()).toBe('Confidentialité');
    expect(link?.getAttribute('href')).toBe('/confidentialite');
  });

  it('does not link to the shop while it is closed', () => {
    const el = fixture.nativeElement as HTMLElement;
    const hrefs = Array.from(el.querySelectorAll<HTMLAnchorElement>('a')).map(a => a.getAttribute('href'));
    expect(hrefs.length).toBeGreaterThan(0);
    expect(hrefs.filter(h => h?.startsWith('/boutique'))).toEqual([]);
  });

  it('links the meeting address to Google Maps in a new tab, and says so to screen readers', () => {
    const el = fixture.nativeElement as HTMLElement;
    const sentence = Array.from(el.querySelectorAll('p')).find(p => p.textContent?.includes('Nous nous retrouvons au'))!;
    expect(sentence).withContext('phrase du lieu de rendez-vous').toBeTruthy();
    expect(sentence.textContent?.replace(/\s+/g, ' ')).toContain("1030 Schaerbeek (s'ouvre dans un nouvel onglet) les jours d'ateliers/projets.");
    const map = sentence.querySelector<HTMLAnchorElement>('a')!;
    expect(map.getAttribute('href')).toMatch(/^https:\/\/www\.google\.com\/maps\/search\/\?api=1&query=.*Eisenhower\+132/);
    expect(map.getAttribute('target')).toBe('_blank');
    expect(map.getAttribute('rel')?.split(' ')).toContain('noopener');
    expect(map.querySelector('.sr-only')?.textContent).toBe(" (s'ouvre dans un nouvel onglet)");
  });

  it('ends the address block with a "contactez-nous" link to /contact', () => {
    const el = fixture.nativeElement as HTMLElement;
    const sentence = Array.from(el.querySelectorAll('.footer-id p')).find(p => p.textContent?.includes('Pour en savoir plus'))!;
    expect(sentence?.textContent?.trim()).toBe('Pour en savoir plus, contactez-nous.');
    const link = sentence.querySelector('a')!;
    expect(link.textContent).toBe('contactez-nous');
    expect(link.getAttribute('href')).toBe('/contact');
    expect(link.getAttribute('target')).toBeNull();
  });
});
