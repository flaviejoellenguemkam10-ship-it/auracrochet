import Link from 'next/link'

export default function ProductCard({ product }) {
  return (
    <Link
      href={`/produits/${product.id}`}
      className="group bg-white rounded-2xl overflow-hidden shadow-sm hover:shadow-xl hover:-translate-y-1 transition-all duration-300 flex flex-col"
    >
      <div className="relative overflow-hidden">
        <img
          src={product.image_url}
          alt={product.title}
          className="w-full h-48 md:h-56 object-cover group-hover:scale-105 transition-transform duration-500"
        />
        <span className="absolute top-2 left-2 bg-white/90 text-pink-600 text-xs font-semibold px-2 py-1 rounded-full capitalize">
          {product.category}
        </span>
      </div>
      <div className="p-3 flex flex-col gap-1">
        <h2 className="font-semibold text-base leading-tight">{product.title}</h2>
        <p className="text-xs text-stone-500">
          par {product.profiles?.full_name} · 📍 {product.city}
        </p>
        <p className="mt-1 text-lg font-bold text-pink-600">
          {product.price.toLocaleString('fr-FR')} FCFA
        </p>
      </div>
    </Link>
  )
}