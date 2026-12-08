/**
 * Map a legacy learning-app path (the part after the old prefix) to its
 * current root-level path. Returns null for unknown legacy paths.
 */
const LEGACY_PATHS: Record<string, string> = {
  '': '/',
  learn: '/learn',
  practice: '/practice',
  'read-listen': '/read-listen',
  stories: '/stories',
  'basic-training': '/basic-training',
  'expert-roadmap': '/expert-roadmap',
  'my-learning': '/my-learning',
  ielts: '/ielts-drills',
  skills: '/skills',
  live: '/live',
  profile: '/profile',
};

export function legacyAppRedirectTarget(rest: string): string | null {
  const clean = rest.replace(/^\/+|\/+$/g, '');
  if (clean in LEGACY_PATHS) return LEGACY_PATHS[clean];
  const lesson = clean.match(/^lesson\/([^/]+)$/);
  if (lesson) return `/lesson/${lesson[1]}`;
  const story = clean.match(/^stories\/([^/]+)$/);
  if (story) return `/stories/${story[1]}`;
  return null;
}
