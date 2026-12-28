// Single source for release facts. Update on each release.
// The DMG version and URL point at the v1.0.1 release asset. dmgSize is 4.2 MB (4,233,933 bytes).
// released is still the v1.0.0 date. Set it to the v1.0.1 GitHub Release date on release day.
export const SITE = {
  url: 'https://geopeek.app',
  name: 'GeoPeek',
  version: '1.0.1',
  released: '2026-12-15',
  dmgName: 'GeoPeek-1.0.1.dmg',
  dmgUrl: 'https://github.com/serifsadi/geopeek/releases/download/v1.0.1/GeoPeek-1.0.1.dmg',
  dmgSize: '4.2 MB', // 4,233,933 bytes
  releasesUrl: 'https://github.com/serifsadi/geopeek/releases',
  releaseNotesUrl: 'https://github.com/serifsadi/geopeek/releases/tag/v1.0.1',
  macAppStoreUrl: 'https://apps.apple.com/app/id6839084436',
  repoUrl: 'https://github.com/serifsadi/geopeek',
  issuesUrl: 'https://github.com/serifsadi/geopeek/issues',
  newIssueUrl: 'https://github.com/serifsadi/geopeek/issues/new',
  licenseUrl: 'https://github.com/serifsadi/geopeek/blob/main/LICENSE',
  changelogUrl: 'https://github.com/serifsadi/geopeek/blob/main/CHANGELOG.md',
  brew: 'brew install --cask serifsadi/geopeek/geopeek',
  brewTrust: 'brew trust --cask serifsadi/geopeek/geopeek',
  minMacOS: '15.0',
  author: 'Şerif Şadi Şenkule',
  authorUrl: 'https://serifsadi.dev',
} as const;
