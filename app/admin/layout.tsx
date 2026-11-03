import type { Metadata } from 'next'

// The admin area is behind a login and is not linked from the site; keep it out of search results as well.
export const metadata: Metadata = {
  title: 'Eigenthrope admin',
  robots: { index: false, follow: false },
}

export default function AdminLayout({ children }: { children: React.ReactNode }) {
  return children
}
