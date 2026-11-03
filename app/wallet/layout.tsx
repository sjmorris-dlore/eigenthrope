import type { Metadata } from 'next'

// A page about one visitor's own wallet and artifacts: nothing for search results. (The page is a client component, so the tag lives here.)
export const metadata: Metadata = {
  title: 'Your wallet | Eigenthrope',
  robots: { index: false, follow: false },
}

export default function WalletLayout({ children }: { children: React.ReactNode }) {
  return children
}
