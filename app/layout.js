import './globals.css'
import Link from 'next/link'
import { Playfair_Display, Poppins } from 'next/font/google'

const titleFont = Playfair_Display({
  subsets: ['latin'],
  variable: '--font-title',
})
const bodyFont = Poppins({
  subsets: ['latin'],
  weight: ['300', '400', '500', '600'],
  variable: '--font-body',
})

export const metadata = {
  title: 'Aura Crochet | Créations en crochet du Cameroun',
  description:
    'Achetez des créations en crochet faites main par des artisanes camerounaises.',
}

export default function RootLayout({ children }) {
  return (
    <html lang="fr">
      <body className={`${titleFont.variable} ${bodyFont.variable}`}>
        <header className="sticky top-0 z-50 bg-white/90 backdrop-blur border-b border-pink-100">
          <div className="max-w-6xl mx-auto px-4 py-3 flex items-center justify-between">
            <Link href="/" className="text-2xl font-bold text-pink-600">
              🧶 Aura Crochet
            </Link>
            <nav className="flex items-center gap-3 text-sm font-medium">
              <Link href="/" className="hover:text-pink-600">
                Boutique
              </Link>
              <Link
                href="/connexion"
                className="bg-pink-600 text-white px-4 py-2 rounded-xl"
              >
                Espace vendeuse
              </Link>
            </nav>
          </div>
        </header>

        {children}

        <footer className="mt-16 bg-white border-t border-pink-100">
          <div className="max-w-6xl mx-auto px-4 py-8 text-center text-sm text-stone-500">
            <p className="text-lg font-semibold text-pink-600">🧶 Aura Crochet</p>
            <p>Le crochet camerounais, fait main avec amour.</p>
            <p className="mt-2">© 2026 Aura Crochet. Tous droits réservés.</p>
          </div>
        </footer>
      </body>
    </html>
  )
}