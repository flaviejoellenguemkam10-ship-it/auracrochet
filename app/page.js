import Link from 'next/link'
import { supabase } from '@/lib/supabase'
import ProductCard from '@/components/ProductCard'

export const dynamic = 'force-dynamic'

const CATEGORIES = [
  { key: '', label: 'Tout', icon: '✨' },
  { key: 'sacs', label: 'Sacs', icon: '👜' },
  { key: 'vetements', label: 'Vêtements', icon: '👗' },
  { key: 'deco', label: 'Décoration', icon: '🏡' },
  { key: 'bebe', label: 'Bébé', icon: '🧸' },
  { key: 'accessoires', label: 'Accessoires', icon: '🎀' },
]

export default async function Home({ searchParams }) {
  const { cat } = await searchParams

  let query = supabase
    .from('products')
    .select('*, profiles(full_name)')
    .order('created_at', { ascending: false })
  if (cat) query = query.eq('category', cat)
  const { data: products } = await query

  return (
    <main>
      {/* Bannière */}
      <section
        className="text-white text-center px-4 py-16 md:py-24"
        style={{
          background: 'linear-gradient(135deg, #db2777 0%, #f97316 100%)',
        }}
      >
        <h1 className="text-4xl md:text-6xl font-bold">
          Le crochet camerounais, fait main 🧶
        </h1>
        <p className="mt-4 text-lg md:text-xl max-w-2xl mx-auto opacity-95">
          Découvrez des créations uniques, ou commandez sur mesure auprès
          d&apos;artisanes talentueuses près de chez vous.
        </p>
        <div className="mt-8 flex flex-wrap gap-3 justify-center">
          <a
            href="#boutique"
            className="bg-white text-pink-600 font-semibold px-6 py-3 rounded-xl shadow-lg"
          >
            Voir les créations
          </a>
          <Link
            href="/connexion"
            className="border-2 border-white font-semibold px-6 py-3 rounded-xl"
          >
            Devenir vendeuse
          </Link>
        </div>
      </section>

      {/* Atouts */}
      <section className="max-w-6xl mx-auto px-4 -mt-8 grid grid-cols-1 md:grid-cols-3 gap-4">
        {[
          ['🪡', 'Fait main', 'Chaque pièce est unique'],
          ['📱', 'Commande WhatsApp', 'Échangez directement avec l’artisane'],
          ['🇨🇲', 'Made in Cameroun', 'Vous soutenez les créatrices locales'],
        ].map(([icon, title, text]) => (
          <div
            key={title}
            className="bg-white rounded-2xl shadow-md p-4 text-center"
          >
            <div className="text-3xl">{icon}</div>
            <p className="font-semibold">{title}</p>
            <p className="text-sm text-stone-500">{text}</p>
          </div>
        ))}
      </section>

      {/* Boutique */}
      <section id="boutique" className="max-w-6xl mx-auto px-4 mt-12">
        <h2 className="text-3xl font-bold text-center mb-6">Nos créations</h2>

        <div className="flex flex-wrap gap-2 justify-center mb-8">
          {CATEGORIES.map((c) => {
            const active = (cat || '') === c.key
            return (
              <Link
                key={c.key}
                href={c.key ? `/?cat=${c.key}#boutique` : '/#boutique'}
                className={`px-4 py-2 rounded-full text-sm font-medium border transition ${
                  active
                    ? 'bg-pink-600 text-white border-pink-600'
                    : 'bg-white text-stone-700 border-pink-200 hover:border-pink-400'
                }`}
              >
                {c.icon} {c.label}
              </Link>
            )
          })}
        </div>

        {(!products || products.length === 0) && (
          <p className="text-center text-stone-500 py-12">
            Aucune création pour le moment. Revenez bientôt 💕
          </p>
        )}

        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          {products?.map((p) => (
            <ProductCard key={p.id} product={p} />
          ))}
        </div>
      </section>
    </main>
  )
}