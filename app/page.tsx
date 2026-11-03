import Link from 'next/link'
import App from '@/app/components/App'
import ChapterTimer from '@/app/components/ChapterTimer'
import DiscordTicker from '@/app/components/DiscordTicker'
import { AUTHOR_PAGE, gameJsonLd } from '@/lib/seo'

// Every page names ITSELF as canonical. (The root layout must not: pages inherit it, and they all claimed the home page.)
export const metadata = { alternates: { canonical: '/' } }

export default function Home() {
  return (
    <div className="flex flex-1 flex-col items-center bg-zinc-50 px-4 py-10 sm:px-8 dark:bg-black">
      <main className="flex w-full max-w-5xl flex-col items-center gap-12">
        <div className="flex w-full flex-col items-center gap-4 text-center">
          <h1 className="text-5xl font-bold tracking-tight text-zinc-900 dark:text-zinc-50">
            EIGENTHROPE
          </h1>
          <p className="text-lg text-zinc-500 dark:text-zinc-400">
            A mystery the community uncovers.
          </p>
          <ChapterTimer />
        </div>

        <App />

        <div className="flex flex-wrap justify-center gap-4 text-sm text-zinc-400">
          <span>Universe 1</span>
          <span>·</span>
          <span>1960s</span>
          <span>·</span>
          <span>XRP Ledger</span>
          <span>·</span>
          <a href={AUTHOR_PAGE.href} target="_blank" rel="noopener noreferrer" className="hover:text-zinc-600 dark:hover:text-zinc-300">{AUTHOR_PAGE.text}</a>
          <span>·</span>
          <Link href="/terms" className="hover:text-zinc-600 dark:hover:text-zinc-300">Terms</Link>
          <span>·</span>
          <Link href="/privacy" className="hover:text-zinc-600 dark:hover:text-zinc-300">Privacy</Link>
        </div>
      </main>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(gameJsonLd()) }} />
      <DiscordTicker />
    </div>
  )
}
