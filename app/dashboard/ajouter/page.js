'use client'
import { useState, useEffect } from 'react'
import { useRouter } from 'next/navigation'
import { supabase } from '@/lib/supabase'

export default function AjouterProduit() {
  const router = useRouter()
  const [user, setUser] = useState(null)
  const [file, setFile] = useState(null)
  const [loading, setLoading] = useState(false)
  const [form, setForm] = useState({
    title: '',
    description: '',
    price: '',
    category: 'sacs',
    city: '',
    delivery_days: 7,
  })

  useEffect(() => {
    supabase.auth.getUser().then(({ data }) => {
      if (!data.user) router.push('/connexion')
      else setUser(data.user)
    })
  }, [router])

  const set = (k) => (e) => setForm({ ...form, [k]: e.target.value })

  async function handleSubmit(e) {
    e.preventDefault()
    if (!file) return alert('Ajoutez une photo.')
    setLoading(true)

    const cleanName = file.name.replace(/[^a-zA-Z0-9.]/g, '_')
    const path = `${user.id}/${Date.now()}-${cleanName}`

    const { error: upErr } = await supabase.storage
      .from('products')
      .upload(path, file)

    if (upErr) {
      setLoading(false)
      return alert(upErr.message)
    }

    const { data: pub } = supabase.storage.from('products').getPublicUrl(path)

    const { error } = await supabase.from('products').insert({
      ...form,
      price: Number(form.price),
      delivery_days: Number(form.delivery_days),
      seller_id: user.id,
      image_url: pub.publicUrl,
    })

    setLoading(false)
    if (error) return alert(error.message)
    router.push('/dashboard')
  }

  return (
    <form onSubmit={handleSubmit} className="max-w-md mx-auto p-4 space-y-2">
      <h1 className="text-xl font-bold">Nouveau produit</h1>

      <input required placeholder="Titre (ex: Sac en crochet)"
        onChange={set('title')} className="border p-2 w-full rounded" />
      <textarea placeholder="Description" onChange={set('description')}
        className="border p-2 w-full rounded" />
      <input required type="number" placeholder="Prix en FCFA"
        onChange={set('price')} className="border p-2 w-full rounded" />
      <select onChange={set('category')} className="border p-2 w-full rounded">
        <option value="sacs">Sacs</option>
        <option value="vetements">Vêtements</option>
        <option value="deco">Décoration</option>
        <option value="bebe">Bébé</option>
        <option value="accessoires">Accessoires</option>
      </select>
      <input required placeholder="Ville" onChange={set('city')}
        className="border p-2 w-full rounded" />
      <input type="number" placeholder="Délai de réalisation (jours)"
        onChange={set('delivery_days')} className="border p-2 w-full rounded" />
      <input required type="file" accept="image/*"
        onChange={(e) => setFile(e.target.files[0])} />
      <button disabled={loading}
        className="bg-pink-600 text-white p-2 w-full rounded">
        {loading ? 'Publication...' : 'Publier'}
      </button>
    </form>
  )
}