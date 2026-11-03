// Everything search engines and link previews are told about Eigenthrope, in one place so the page metadata,
// the sitemap and the structured data cannot drift apart. Plain TypeScript (no JSX).
//
// Wording rules: describe the game, never promise money. Resonance is standing/influence, not a currency, and
// nothing here should read as investment or earnings language. No story text and no plot: the mystery is the product.

export const SITE_URL = 'https://eigenthrope.sjmorriswrites.com'
export const AUTHOR_SITE = 'https://sjmorriswrites.com'
export const SITE_NAME = 'Eigenthrope'
/** This game's own page on the author's site: the link back from the game (descriptive text, not just the bare domain). */
export const AUTHOR_PAGE = { text: 'Eigenthrope, a story game by S.J. Morris', href: `${AUTHOR_SITE}/eigenthrope` }

// Search results show about 60 characters of title and about 155 of description.
export const HOME_TITLE = 'Eigenthrope: A Community Mystery Game on the XRP Ledger'
export const HOME_DESCRIPTION =
  'Read each chapter, vote on what happens next, and uncover a mystery that deepens across universes. Every decision is recorded on the XRP Ledger.'
export const SHARE_TITLE = 'Eigenthrope: a mystery the community uncovers'

export const PAGE_META = {
  archive: {
    title: 'Archive: Read the Story So Far | Eigenthrope',
    description: 'Read every completed episode so far: the decisions the community made and the clues they found. Catch up before you vote.',
  },
  leaderboard: {
    title: 'Leaderboard: Resonance Standings | Eigenthrope',
    description: 'See which observers hold the most Resonance, the standing earned by voting and holding artifacts, which weights every vote in the story.',
  },
  bazaar: {
    title: 'Bazaar: Trade Story Artifacts | Eigenthrope',
    description: 'Browse and list Eigenthrope artifacts. Trades settle wallet-to-wallet on the XRP Ledger, and the game takes no cut.',
  },
  observers: {
    title: 'Observers: Watching the Mystery | Eigenthrope',
    description: 'Two entities read the story alongside you, vote on-chain, and keep revising their theories about the mystery.',
  },
  record: {
    title: 'The Record: Seal Your Theory on the Ledger | Eigenthrope',
    description: 'Seal a theory about the mystery on the XRP Ledger. Nobody sees what you observed, but everyone can see when. Reveal it when the story proves you right.',
  },
} as const

/** Paths in the sitemap. /observers is left out and marked noindex: it shows the in-game observers' working theories about the mystery. */
export const SITEMAP_PATHS = ['/', '/archive', '/leaderboard', '/bazaar', '/record', '/privacy', '/terms'] as const

/** schema.org VideoGame entry. It will not earn a rich result; it simply states what the site is. */
export function gameJsonLd() {
  return {
    '@context': 'https://schema.org',
    '@type': 'VideoGame',
    name: SITE_NAME,
    description: HOME_DESCRIPTION,
    url: SITE_URL,
    genre: ['Interactive fiction', 'Mystery'],
    gamePlatform: 'Web browser',
    applicationCategory: 'Game',
    operatingSystem: 'Any',
    inLanguage: 'en',
    author: { '@type': 'Person', name: 'S.J. Morris', url: AUTHOR_SITE },
  }
}
