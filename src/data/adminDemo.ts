/**
 * The sign-in on this site is a DEMONSTRATION. The site has no server, so nothing here is real security: the check
 * happens in the browser and can be skipped. Never put a real password in this file, because everything shipped to
 * the browser can be read by anyone.
 */
export const DEMO_ACCOUNTS = {
  pengunjung: { label: 'Pengunjung', name: 'Pengunjung Contoh', user: 'pengunjung', password: 'contoh-saja' },
  admin: { label: 'Admin', name: 'Admin Contoh', user: 'admin', password: 'contoh-saja' },
} as const;

export type Role = keyof typeof DEMO_ACCOUNTS;

export const DRAFT_KEY = 'ruangnusantara.admin-demo.drafts';
