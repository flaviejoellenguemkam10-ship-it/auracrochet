'use client'
import { useEffect, useState } from 'react'
import Link from 'next/link'
import { useRouter } from 'next/navigation'
import { supabase } from '@/lib/supabase'

export default function Dashboard() {
  const router = useRouter()
  const [products, setProducts] = useState([])
  const [orders, setOrders] = useState([])

  useEffect(() => {
    async function load() {
      const { data: { user } } = await supabase.auth.getUser()
      if (!user) return router.push('/connexion')

      const { data: p } = await supabase
        .from('products').select('*').eq('seller_id', user.id)
      setProducts(p || [])

      const { data: o } = await supabase
        .from('orders').select('*, products(title)')
        .order('created_at', { ascending: false })
      setOrders(o || [])
    }
    load()
  }, [router])

  async function logout() {
    await supabase.auth.signOut()
    router.push('/')
  }

  return (
    <main className="max-w-3xl mx-auto p-4">
      <div className="flex justify-between items-center mb-4">
        <h1 className="text-xl font-bold">Mon espace</h1>
        <div className="flex gap-2">
          <Link href="/dashboard/ajouter"
            className="bg-pink-600 text-white px-3 py-2 rounded">
            + Ajouter un produit
          </Link>
          <button onClick={logout} className="border px-3 py-2 rounded">
            Déconnexion
          </button>
        </div>
      </div>

      <h2 className="font-semibold mt-4">Mes commandes ({orders.length})</h2>
      {orders.map((o) => (
        <div key={o.id} className="border rounded p-2 my-2 bg-white text-black">
          <b>{o.products?.title}</b> : {o.buyer_name} ({o.buyer_phone})
          <p className="text-sm">{o.notes}</p>
          <p className="text-xs text-gray-500">Statut : {o.status}</p>
        </div>
      ))}

      <h2 className="font-semibold mt-6">Mes produits ({products.length})</h2>
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 mt-2">
        {products.map((p) => (
          <div key={p.id} className="border rounded p-2 bg-white text-black flex gap-3 items-center">
            {p.image_url && (
              <img
                src={p.image_url}
                alt={p.title}
                className="w-16 h-16 object-cover rounded"
              />
            )}
            <div>
              <p className="font-semibold">{p.title}</p>
              <p className="text-sm text-gray-500">{p.city}</p>
              <p className="text-sm font-bold">{p.price.toLocaleString('fr-FR')} FCFA</p>
            </div>
          </div>
        ))}
      </div>
    </main>
  )
}