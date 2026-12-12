import { PROJECTS, findProject, formatProjectDate, projectDateLabel } from './projects';

describe('projects data', () => {
  it('formats month-only and full dates', () => {
    expect(formatProjectDate('2026-06-01')).toBe('Juin 2026');
    expect(formatProjectDate('2025-12-24')).toBe('24 décembre 2025');
  });

  it('has 10 entries: 9 projects and 1 workshop', () => {
    expect(PROJECTS.length).toBe(10);
    expect(PROJECTS.filter(p => p.type === 'projet').length).toBe(9);
    expect(PROJECTS.filter(p => p.type === 'atelier').map(p => p.slug)).toEqual(['atelier-ecriture-canada']);
  });

  it('labels a project by its period when it has one, by its formatted date otherwise', () => {
    const canada = findProject('atelier-ecriture-canada');
    expect(canada.period).toBe('2025-2026');
    expect(projectDateLabel(canada)).toBe('2025-2026');
    // La date de l'atelier Canada ne sert qu'au tri : avant mai 2026 (foot), le plus ancien des nouveaux
    expect(canada.date < '2026-05-01').toBeTrue();
    expect(projectDateLabel(findProject('foot'))).toBe('Mai 2026');
    expect(projectDateLabel(findProject('basket'))).toBe('Juillet 2026');
  });

  it('uses the first sentence of the description as the Canada summary', () => {
    const canada = findProject('atelier-ecriture-canada');
    expect(canada.description.startsWith(canada.summary)).toBeTrue();
    expect(canada.summary.endsWith('prendre part.')).toBeTrue();
  });

  it('contains no placeholder text', () => {
    for (const p of PROJECTS) {
      expect(JSON.stringify(p)).withContext(p.slug).not.toMatch(/TODO/i);
    }
  });

  it('keeps slugs unique', () => {
    expect(new Set(PROJECTS.map(p => p.slug)).size).toBe(PROJECTS.length);
  });

  it('throws on an unknown slug', () => {
    expect(findProject('boxe').title).toBe('Atelier boxe anglaise');
    expect(() => findProject('inconnu')).toThrowError(/inconnu/);
  });

  it('points every photo and drawing to a file that is actually served', async () => {
    const paths = PROJECTS.flatMap(p => [p.doodle, ...(p.photo ? [p.photo.src] : [])]);
    const statuses = await Promise.all(paths.map(async path => [path, (await fetch('/' + path)).status] as const));
    expect(statuses.filter(([, status]) => status !== 200)).toEqual([]);
  });
});
