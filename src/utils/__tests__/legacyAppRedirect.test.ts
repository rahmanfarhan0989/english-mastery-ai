import { describe, expect, it } from 'vitest';
import { legacyAppRedirectTarget } from '../legacyAppRedirect';

describe('legacyAppRedirectTarget', () => {
  it('maps the old dashboard root to the combined home page', () => {
    expect(legacyAppRedirectTarget('')).toBe('/');
    expect(legacyAppRedirectTarget('/')).toBe('/');
  });

  it('maps former learning pages to root-level paths', () => {
    expect(legacyAppRedirectTarget('expert-roadmap')).toBe('/expert-roadmap');
    expect(legacyAppRedirectTarget('learn')).toBe('/learn');
    expect(legacyAppRedirectTarget('basic-training')).toBe('/basic-training');
    expect(legacyAppRedirectTarget('profile')).toBe('/profile');
  });

  it('maps colliding pages to their merged root homes', () => {
    expect(legacyAppRedirectTarget('ielts')).toBe('/ielts-drills');
    expect(legacyAppRedirectTarget('skills')).toBe('/skills');
  });

  it('preserves lesson and story ids', () => {
    expect(legacyAppRedirectTarget('lesson/foundation-7')).toBe('/lesson/foundation-7');
    expect(legacyAppRedirectTarget('stories/12')).toBe('/stories/12');
  });

  it('returns null for unknown legacy paths', () => {
    expect(legacyAppRedirectTarget('no-such-page')).toBeNull();
  });
});
