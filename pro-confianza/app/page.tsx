import { FaBolt, FaWrench, FaLaptop, FaBuilding, FaPaintBrush, FaSnowflake, FaVideo, FaKey, FaStar, FaMapMarkerAlt, FaBriefcase, FaCheckCircle, FaWhatsapp, FaCrown, FaShieldAlt, FaFire } from 'react-icons/fa';

export default function Home() {
  const categorias = [
    { nombre: "Electricistas", count: "123", icono: FaBolt, color: "text-yellow-500" },
    { nombre: "Plomería", count: "94", icono: FaWrench, color: "text-blue-500" },
    { nombre: "Sistemas", count: "65", icono: FaLaptop, color: "text-indigo-500" },
    { nombre: "Construcción", count: "41", icono: FaBuilding, color: "text-orange-500" },
    { nombre: "Pintura", count: "38", icono: FaPaintBrush, color: "text-red-500" },
    { nombre: "Aire Ac.", count: "29", icono: FaSnowflake, color: "text-cyan-500" },
    { nombre: "CCTV", count: "23", icono: FaVideo, color: "text-gray-700" },
    { nombre: "Cerrajería", count: "18", icono: FaKey, color: "text-amber-600" },
  ];

  const pros = [
    { nombre: "Carlos Mendoza", oficio: "Ingeniero de Sistemas", rating: 4.9, rev: 128, precio: "30.000", exp: "7 años", loc: "Bogotá, Colombia",
      tags: [{text: "TOP PRO", icon: FaCrown, color: "bg-blue-50 text-blue-600"}, {text: "Responde rápido", icon: FaBolt, color: "bg-green-50 text-green-600"}, {text: "Más solicitado", icon: FaFire, color: "bg-red-50 text-red-600"}]
    },
    { nombre: "Andrés Ospina", oficio: "Electricista Certificado", rating: 4.8, rev: 96, precio: "25.000", exp: "10 años", loc: "Medellín, Colombia",
      tags: [{text: "TOP PRO", icon: FaCrown, color: "bg-blue-50 text-blue-600"}, {text: "Responde rápido", icon: FaBolt, color: "bg-green-50 text-green-600"}, {text: "Garantía", icon: FaShieldAlt, color: "bg-purple-50 text-purple-600"}]
    }
  ];

  const Stars = ({ rating }: { rating: number }) => (
    <div className="flex text-yellow-400">
      {[1, 2, 3, 4, 5].map((s) => <FaStar key={s} className={s <= Math.round(rating) ? "fill-current" : "text-gray-300"} />)}
    </div>
  );

  return (
    <main className="min-h-screen bg-gray-50 pb-20">
      {/* HERO AZUL */}
      <div className="bg-gradient-to-r from-blue-900 to-indigo-700 p-12 text-center text-white rounded-b-[60px]">
        <h1 className="text-4xl font-bold mb-4">Encuentra el Profesional Perfecto</h1>
        <p className="mb-8 opacity-90">Electricistas • Plomeros • Sistemas • Construcción y más</p>
        <div className="max-w-2xl mx-auto bg-white p-2 rounded-xl flex shadow-lg">
          <input className="w-full p-3 text-gray-700 outline-none rounded-l-lg" placeholder="¿Qué servicio buscas? Ej: Electricista, Plomero..." />
          <button className="bg-blue-600 px-8 rounded-lg font-bold">BUSCAR</button>
        </div>
      </div>

      {/* CATEGORÍAS */}
      <div className="max-w-6xl mx-auto py-12 px-6">
        <h2 className="text-xl font-bold mb-6">Explora por Categorías</h2>
        <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-8 gap-4">
          {categorias.map((c, i) => (
            <div key={i} className="bg-white p-4 rounded-2xl border border-gray-100 text-center hover:shadow-lg transition cursor-pointer">
              <c.icono className={`text-2xl mx-auto mb-2 ${c.color}`} />
              <p className="font-bold text-sm">{c.nombre}</p>
              <p className="text-[10px] text-gray-400">{c.count} disponibles</p>
            </div>
          ))}
        </div>
      </div>

      {/* PROFESIONALES DESTACADOS */}
      <div className="max-w-6xl mx-auto px-6">
        <h2 className="text-xl font-bold mb-6 flex items-center gap-2"><FaFire className="text-red-500" /> Profesionales Destacados</h2>
        <div className="grid md:grid-cols-2 gap-8">
          {pros.map((p, i) => (
            <div key={i} className="bg-white p-6 rounded-3xl border border-gray-100 shadow-sm hover:shadow-lg transition">
              <div className="flex justify-between items-start mb-4">
                <span className="bg-green-100 text-green-700 text-[10px] font-bold px-2 py-1 rounded-md flex items-center gap-1"><FaCheckCircle /> VERIFICADO</span>
              </div>
              <div className="flex gap-4 mb-4">
                <img src="https://i.pravatar.cc/150" className="w-20 h-20 rounded-full" />
                <div>
                  <h3 className="font-bold text-lg">{p.nombre}</h3>
                  <p className="text-gray-500 text-sm">{p.oficio}</p>
                  <div className="flex items-center gap-2 mt-1">
                    <Stars rating={p.rating} />
                    <span className="font-bold text-sm">{p.rating} <span className="text-gray-400">({p.rev})</span></span>
                  </div>
                </div>
              </div>
              <div className="flex gap-2 mb-4">
                {p.tags.map((t, idx) => (
                  <span key={idx} className={`${t.color} text-[10px] font-bold px-2 py-1 rounded-md flex items-center gap-1`}>
                    <t.icon /> {t.text}
                  </span>
                ))}
              </div>
              <div className="text-xs text-gray-500 flex gap-4 mb-6">
                <span className="flex items-center gap-1"><FaMapMarkerAlt /> {p.loc}</span>
                <span className="flex items-center gap-1"><FaBriefcase /> {p.exp}</span>
              </div>
              <div className="flex justify-between items-center border-t pt-4">
                <span className="text-green-600 font-bold text-lg">Desde ${p.precio}</span>
                <div className="flex gap-2">
                  <button className="px-4 py-2 text-xs font-bold text-blue-600 border border-blue-600 rounded-xl">Ver Perfil</button>
                  <button className="px-4 py-2 text-xs font-bold text-white bg-blue-600 rounded-xl flex items-center gap-2"><FaWhatsapp /> Contactar</button>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </main>
  );
}