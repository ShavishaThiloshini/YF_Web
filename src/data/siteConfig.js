/**
 * Editable site configuration (maps to logical `SiteConfig` in 05_DATABASE_SCHEMA.md).
 *
 * IMPORTANT: Final celebration date/time/timezone and welcome/footer copy
 * are marked as unconfirmed inputs in 01_PRD.md §8 and 04_UI_UX_DESIGN_BRIEF.md §11.
 * Replace these sample values once approved.
 */
export const siteConfig = {
  organizationName: "St. Andrew's Church — Batticaloa",
  fellowshipName: 'Youth Fellowship',
  siteTitle: 'Year-End Celebration',
  welcome: {
    eyebrow: 'Year-End Celebration',
    title: 'Welcome, Youth Fellowship!',
    message:
      'Let us celebrate the memories, friendships, and blessings of this year together as we look ahead to a bright New Year.',
  },
  footer: {
    greeting: 'Happy New Year!',
    message:
      'May the coming year bring joy, faith, hope, and unforgettable fellowship moments together.',
    festiveNote: "St. Andrew's Church — Batticaloa Youth Fellowship",
  },
};
