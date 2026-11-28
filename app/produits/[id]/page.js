import Link from 'next/link'
import { supabase } from '@/lib/supabase'
import OrderForm from '@/components/OrderForm'

export const dynamic = 'force-dynamic'

export default async function ProductPage({ params }) {
  const { id } = await params

  const { data: product } = await supabase
    .from('products')
    .select('*, profiles(full_name, phone, city)')
    .eq('id', id)
    .single()

  if (!product)
    return <p className="p-8 text-center">Produit introuvable.</p>

  return (
    <main className="max-w-5xl mx-auto px-4 py-8">
      <Link href="/" className="text-sm text-pink-600 hover:underline">
        ← Retour à la boutique
      </Link>

      <div className="mt-4 grid md:grid-cols-2 gap-8 bg-white rounded-3xl shadow-lg p-4 md:p-8">
        <img
          src={product.image_url}
          alt={product.title}
          className="w-full rounded-2xl object-cover"
        />
        <div>
          <span className="bg-pink-100 text-pink-600 text-xs font-semibold px-3 py-1 rounded-full capitalize">
            {product.category}
          </span>
          <h1 className="text-3xl font-bold mt-3">{product.title}</h1>
          <p className="text-3xl font-bold text-pink-600 my-3">
            {product.price.toLocaleString('fr-FR')} FCFA
          </p>
          <p className="text-stone-600">{product.description}</p>

          <div className="mt-4 text-sm text-stone-500 space-y-1">
            <p>🧵 Créatrice : {product.profiles.full_name}</p>
            <p>📍 {product.profiles.city}</p>
            <p>⏱️ Délai : {product.delivery_days} jours</p>
          </div>

          <h2 className="mt-6 text-xl font-semibold">Commander</h2>
          <OrderForm product={product} />
        </div>
      </div>
    </main>
  )
}