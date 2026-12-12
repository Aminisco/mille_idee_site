import { ComponentFixture, TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';

import { Confidentialite } from './confidentialite';

describe('Confidentialite', () => {
  let fixture: ComponentFixture<Confidentialite>;
  const el = () => fixture.nativeElement as HTMLElement;
  const text = () => el().textContent!.replace(/\s+/g, ' ');

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [Confidentialite],
      providers: [provideRouter([])]
    })
    .compileComponents();

    fixture = TestBed.createComponent(Confidentialite);
    fixture.detectChanges();
  });

  it('names the controller with its seat, company number and contact address', () => {
    expect(text()).toContain('Rue Timmermans 78, 1190 Forest');
    expect(text()).toContain('BCE 1006.798.137');
    expect(text()).toContain('milleidees1190@gmail.com');
  });

  it('names every third party that handles visitor data, and where they are based', () => {
    expect(text()).toContain('EmailJS');
    expect(text()).toContain('Netlify');
    expect(text()).toContain('Mollie');
    expect(text()).toContain('États-Unis');
  });

  it('gives the legal basis and the retention of each processing', () => {
    expect(text()).toContain('12 mois');
    expect(text()).toContain('7 à 10 ans');
    expect(text()).toMatch(/base légale/i);
  });

  it('opens the Mollie policy and the data protection authority in a new tab', () => {
    const external = Array.from(el().querySelectorAll<HTMLAnchorElement>('a[target="_blank"]'));
    const hrefs = external.map(a => a.getAttribute('href'));
    expect(hrefs).toContain('https://www.mollie.com/fr/privacy');
    expect(hrefs).toContain('https://www.autoriteprotectiondonnees.be/');
    for (const a of external) {
      expect(a.getAttribute('rel')?.split(' ')).withContext(a.href).toContain('noopener');
    }
    expect(text()).toContain('Autorité de protection des données');
  });

  it('has a single h1', () => {
    expect(el().querySelectorAll('h1').length).toBe(1);
  });
});
