'use client'
import { useState } from 'react'
import { useRouter } from 'next/navigation'
import { supabase } from '@/lib/supabase'

export default function Connexion() {
  const router = useRouter()
  const [mode, setMode] = useState('login')
  const [form, setForm] = useState({
    email: '',
    password: '',
    full_name: '',
    city: '',
    phone: '',
  })

  const set = (k) => (e) => setForm({ ...form, [k]: e.target.value })

  async function handleSubmit(e) {
    e.preventDefault()
    let error

    if (mode === 'signup') {
      const res = await supabase.auth.signUp({
        email: form.email,
        password: form.password,
        options: {
          data: {
            full_name: form.full_name,
            city: form.city,
            phone: form.phone,
          },
        },
      })
      error = res.error
    } else {
      const res = await supabase.auth.signInWithPassword({
        email: form.email,
        password: form.password,
      })
      error = res.error
    }

    if (error) return alert(error.message)
    router.push('/dashboard')
  }

  return (
    <form onSubmit={handleSubmit} className="max-w-sm mx-auto p-4 space-y-2">
      <h1 className="text-xl font-bold">
        {mode === 'login' ? 'Connexion' : 'Devenir vendeuse'}
      </h1>

      {mode === 'signup' && (
        <>
          <input
            required
            placeholder="Nom / nom de boutique"
            onChange={set('full_name')}
            className="border p-2 w-full rounded"
          />
          <input
            required
            placeholder="Ville"
            onChange={set('city')}
            className="border p-2 w-full rounded"
          />
          <input
            required
            placeholder="WhatsApp (ex: 237677123456)"
            onChange={set('phone')}
            className="border p-2 w-full rounded"
          />
        </>
      )}

      <input
        required
        type="email"
        placeholder="Email"
        onChange={set('email')}
        className="border p-2 w-full rounded"
      />
      <input
        required
        type="password"
        placeholder="Mot de passe (6 caractères minimum)"
        onChange={set('password')}
        className="border p-2 w-full rounded"
      />

      <button className="bg-pink-600 text-white p-2 w-full rounded">
        Valider
      </button>
      <button
        type="button"
        className="text-sm underline"
        onClick={() => setMode(mode === 'login' ? 'signup' : 'login')}
      >
        {mode === 'login'
          ? "Pas de compte ? S'inscrire"
          : 'Déjà inscrite ? Se connecter'}
      </button>
    </form>
  )
}