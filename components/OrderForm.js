'use client'
import { useState } from 'react'
import { supabase } from '@/lib/supabase'

export default function OrderForm({ product }) {
  const [name, setName] = useState('')
  const [phone, setPhone] = useState('')
  const [notes, setNotes] = useState('')
  const [loading, setLoading] = useState(false)

  async function handleSubmit(e) {
    e.preventDefault()
    setLoading(true)

    const { error } = await supabase.from('orders').insert({
      product_id: product.id,
      buyer_name: name,
      buyer_phone: phone,
      notes,
    })

    setLoading(false)

    if (error) {
      console.error(error)
      return alert('ERREUR SUPABASE : ' + error.message)
    }

    const message =
      `Bonjour, je souhaite commander : ${product.title}\n` +
      `Nom : ${name}\nTéléphone : ${phone}\nPrécisions : ${notes}`

    window.open(
      `https://wa.me/${product.profiles.phone}?text=${encodeURIComponent(message)}`,
      '_blank'
    )
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-2 mt-4">
      <input
        required
        placeholder="Votre nom"
        value={name}
        onChange={(e) => setName(e.target.value)}
        className="border p-2 w-full rounded"
      />
      <input
        required
        placeholder="Votre téléphone"
        value={phone}
        onChange={(e) => setPhone(e.target.value)}
        className="border p-2 w-full rounded"
      />
      <textarea
        placeholder="Couleur, taille, détails..."
        value={notes}
        onChange={(e) => setNotes(e.target.value)}
        className="border p-2 w-full rounded"
      />
      <button
        disabled={loading}
        className="bg-green-600 hover:bg-green-700 text-white font-semibold p-3 w-full rounded-xl"
      >
        {loading ? 'Envoi...' : 'Commander via WhatsApp'}
      </button>
    </form>
  )
}