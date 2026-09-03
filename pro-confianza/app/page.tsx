import {
  FaBolt, FaWrench, FaLaptop, FaBuilding, FaPaintBrush, FaSnowflake, FaVideo, FaKey,
  FaStar, FaMapMarkerAlt, FaBriefcase, FaCheckCircle, FaWhatsapp, FaCrown, FaShieldAlt,
  FaFire, FaSearch, FaMoon, FaHeart, FaBell, FaChevronDown, FaChevronRight, FaUserFriends,
  FaHeadset, FaFilter, FaMoneyBillWave, FaLocationArrow,
} from 'react-icons/fa';

export default function Home() {
  const categorias = [
    { nombre: "Electricistas", count: "123", icono: FaBolt, color: "text-yellow-500", bg: "bg-yellow-50" },
    { nombre: "Plomería", count: "94", icono: FaWrench, color: "text-blue-500", bg: "bg-blue-50" },
    { nombre: "Sistemas", count: "65", icono: FaLaptop, color: "text-indigo-500", bg: "bg-indigo-50" },
    { nombre: "Construcción", count: "41", icono: FaBuilding, color: "text-orange-500", bg: "bg-orange-50" },
    { nombre: "Pintura", count: "38", icono: FaPaintBrush, color: "text-red-500", bg: "bg-red-50" },
    { nombre: "Aire Acondicionado", count: "29", icono: FaSnowflake, color: "text-cyan-500", bg: "bg-cyan-50" },
    { nombre: "CCTV y Seguridad", count: "23", icono: FaVideo, color: "text-gray-700", bg: "bg-gray-100" },
    { nombre: "Cerrajería", count: "18", icono: FaKey, color: "text-amber-600", bg: "bg-amber-50" },
  ];

  const stats = [
    { label: "Profesionales Activos", valor: "+2.300", icono: FaUserFriends, color: "text-indigo-600", bg: "bg-indigo-100" },
    { label: "Trabajos Completados", valor: "+4.500", icono: FaCheckCircle, color: "text-green-600", bg: "bg-green-100" },
    { label: "Calificación Promedio", valor: "4.9", icono: FaStar, color: "text-amber-500", bg: "bg-amber-100" },
    { label: "Clientes Satisfechos", valor: "98%", icono: FaShieldAlt, color: "text-blue-600", bg: "bg-blue-100" },
    { label: "Soporte Disponible", valor: "24/7", icono: FaHeadset, color: "text-red-500", bg: "bg-red-100" },
  ];

  const filtros = [
    { text: "Calificación", icon: FaStar },
    { text: "Precio", icon: FaMoneyBillWave },
    { text: "Distancia", icon: FaLocationArrow },
    { text: "Verificados", icon: FaCheckCircle },
    { text: "Respuesta rápida", icon: FaBolt },
  ];

  const pros = [
    {
      nombre: "Carlos Mendoza", oficio: "Ingeniero de Sistemas", rating: 4.9, rev: 128, precio: "30.000", exp: "7 años", loc: "Bogotá, Colombia",
      tags: [
        { text: "TOP PRO", icon: FaCrown, color: "bg-blue-50 text-blue-600" },
        { text: "Responde rápido", icon: FaBolt, color: "bg-green-50 text-green-600" },
        { text: "Más solicitado", icon: FaFire, color: "bg-red-50 text-red-600" },
      ],
    },
    {
      nombre: "Andrés Ospina", oficio: "Electricista Certificado", rating: 4.8, rev: 96, precio: "25.000", exp: "10 años", loc: "Medellín, Colombia",
      tags: [
        { text: "TOP PRO", icon: FaCrown, color: "bg-blue-50 text-blue-600" },
        { text: "Responde rápido", icon: FaBolt, color: "bg-green-50 text-green-600" },
        { text: "Garantía", icon: FaShieldAlt, color: "bg-purple-50 text-purple-600" },
      ],
    },
    {
      nombre: "Milena Gómez", oficio: "Especialista en Plomería", rating: 4.7, rev: 87, precio: "25.000", exp: "8 años", loc: "Cali, Colombia",
      tags: [
        { text: "TOP PRO", icon: FaCrown, color: "bg-blue-50 text-blue-600" },
        { text: "Garantía", icon: FaShieldAlt, color: "bg-purple-50 text-purple-600" },
        { text: "Respuesta rápida", icon: FaBolt, color: "bg-green-50 text-green-600" },
      ],
    },
  ];

  const Stars = ({ rating }: { rating: number }) => (
    <div className="flex text-yellow-400 text-sm">
      {[1, 2, 3, 4, 5].map((s) => (
        <FaStar key={s} className={s <= Math.round(rating) ? "fill-current" : "text-gray-300"} />
      ))}
    </div>
  );

  return (
    <main className="min-h-screen bg-gray-50 pb-20">
      {/* NAVBAR */}
      <nav className="flex items-center justify-between px-8 py-4 bg-white border-b border-gray-100">
        <div className="flex items-center gap-2">
          <div className="w-8 h-8 rounded-full bg-blue-600 flex items-center justify-center text-white font-bold text-sm">P</div>
          <span className="font-bold text-lg text-blue-900">ProConfianza</span>
        </div>
        <div className="hidden md:flex items-center gap-8 text-sm font-medium text-gray-600">
          <a href="#" className="text-blue-600 font-bold border-b-2 border-blue-600 pb-1">Inicio</a>
          <a href="#" className="hover:text-blue-600">Categorías</a>
          <a href="#" className="hover:text-blue-600">Profesionales</a>
          <a href="#" className="hover:text-blue-600">Cómo funciona</a>
          <a href="#" className="hover:text-blue-600">Blog</a>
        </div>
        <div className="flex items-center gap-3">
          <button className="w-9 h-9 rounded-full border border-gray-200 flex items-center justify-center text-gray-500 hover:bg-gray-50">
            <FaMoon className="text-sm" />
          </button>
          <button className="hidden sm:flex items-center gap-2 border border-gray-200 rounded-full px-4 py-2 text-sm font-medium text-gray-600 hover:bg-gray-50">
            <FaHeart className="text-xs" /> Favoritos
          </button>
          <button className="relative w-9 h-9 rounded-full border border-gray-200 flex items-center justify-center text-gray-500 hover:bg-gray-50">
            <FaBell className="text-sm" />
            <span className="absolute -top-1 -right-1 bg-blue-600 text-white text-[9px] w-4 h-4 rounded-full flex items-center justify-center">3</span>
          </button>
          <div className="flex items-center gap-2 border border-gray-200 rounded-full pl-1 pr-3 py-1 cursor-pointer hover:bg-gray-50">
            <img src="https://i.pravatar.cc/100?img=12" className="w-7 h-7 rounded-full" />
            <span className="text-sm font-medium">Mi cuenta</span>
            <FaChevronDown className="text-[10px] text-gray-400" />
          </div>
        </div>
      </nav>

      {/* HERO AZUL */}
      <div className="relative overflow-hidden bg-gradient-to-r from-blue-900 to-indigo-700 p-12 text-center text-white rounded-b-[60px]">
        <h1 className="text-4xl font-bold mb-4 relative z-10">
          Encuentra el <span className="bg-gradient-to-r from-blue-300 to-pink-300 bg-clip-text text-transparent">Profesional Perfecto</span>
        </h1>
        <p className="mb-8 opacity-90 relative z-10">Electricistas • Plomeros • Sistemas • Construcción y más</p>
        <div className="max-w-2xl mx-auto bg-white p-2 rounded-xl flex shadow-lg relative z-10">
          <FaSearch className="text-gray-400 self-center ml-3 mr-1" />
          <input className="w-full p-3 text-gray-700 outline-none rounded-l-lg" placeholder="¿Qué servicio necesitas? Ej: Electricista, Plomero, Instalación..." />
          <button className="bg-blue-600 px-8 rounded-lg font-bold flex items-center gap-2 hover:bg-blue-700 transition">
            BUSCAR <FaChevronRight className="text-xs" />
          </button>
        </div>
        <div className="flex items-center justify-center gap-3 mt-6 relative z-10 text-sm">
          <div className="flex -space-x-2">
            {[1, 2, 3].map((i) => (
              <img key={i} src={`https://i.pravatar.cc/100?img=${i + 20}`} className="w-8 h-8 rounded-full border-2 border-indigo-700" />
            ))}
          </div>
          <span className="opacity-90">+5.000 Profesionales Verificados</span>
          <span className="opacity-50">|</span>
          <div className="flex text-yellow-300 text-xs">
            {[1, 2, 3, 4, 5].map((s) => <FaStar key={s} />)}
          </div>
          <span className="opacity-90">4.9 de satisfacción general</span>
        </div>
      </div>

      {/* BARRA DE ESTADÍSTICAS */}
      <div className="max-w-6xl mx-auto px-6 -mt-8 relative z-10">
        <div className="bg-white rounded-2xl shadow-md border border-gray-100 px-8 py-6 flex flex-wrap justify-between gap-6">
          {stats.map((s, i) => (
            <div key={i} className="flex items-center gap-3">
              <div className={`w-10 h-10 rounded-full ${s.bg} flex items-center justify-center ${s.color}`}>
                <s.icono />
              </div>
              <div>
                <p className="font-bold text-lg leading-tight">{s.valor}</p>
                <p className="text-[11px] text-gray-400">{s.label}</p>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* CATEGORÍAS */}
      <div className="max-w-6xl mx-auto py-12 px-6">
        <h2 className="text-xl font-bold mb-6">Explora por Categorías</h2>
        <div className="relative">
          <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-8 gap-4">
            {categorias.map((c, i) => (
              <div key={i} className="bg-white p-4 rounded-2xl border border-gray-100 text-center hover:shadow-lg transition cursor-pointer">
                <div className={`w-10 h-10 rounded-xl ${c.bg} flex items-center justify-center mx-auto mb-2`}>
                  <c.icono className={`text-lg ${c.color}`} />
                </div>
                <p className="font-bold text-sm">{c.nombre}</p>
                <p className="text-[10px] text-gray-400">{c.count} disponibles</p>
              </div>
            ))}
          </div>
          <button className="hidden lg:flex absolute -right-4 top-1/2 -translate-y-1/2 w-8 h-8 rounded-full bg-white border border-gray-200 shadow items-center justify-center text-gray-500 hover:bg-gray-50">
            <FaChevronRight className="text-xs" />
          </button>
        </div>
      </div>

      {/* PROFESIONALES DESTACADOS */}
      <div className="max-w-6xl mx-auto px-6">
        <div className="flex items-center justify-between mb-1 flex-wrap gap-2">
          <h2 className="text-xl font-bold flex items-center gap-2"><FaFire className="text-red-500" /> Profesionales Destacados</h2>
        </div>
        <p className="text-sm text-gray-400 mb-6">Seleccionados por calificaciones, rapidez y calidad de servicio</p>

        {/* FILTROS */}
        <div className="flex flex-wrap items-center gap-3 mb-6">
          {filtros.map((f, i) => (
            <button key={i} className="flex items-center gap-2 bg-white border border-gray-200 rounded-full px-4 py-2 text-xs font-bold text-gray-600 hover:border-blue-400 hover:text-blue-600 transition">
              <f.icon className="text-[11px]" /> {f.text}
            </button>
          ))}
          <button className="flex items-center gap-2 bg-white border border-gray-200 rounded-full px-4 py-2 text-xs font-bold text-gray-600 hover:border-blue-400 hover:text-blue-600 transition">
            <FaFilter className="text-[11px]" /> Más filtros <FaChevronDown className="text-[9px]" />
          </button>
        </div>

        <div className="relative">
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {pros.map((p, i) => (
              <div key={i} className="bg-white p-6 rounded-3xl border border-gray-100 shadow-sm hover:shadow-lg transition">
                <div className="flex justify-between items-start mb-4">
                  <span className="bg-green-100 text-green-700 text-[10px] font-bold px-2 py-1 rounded-md flex items-center gap-1"><FaCheckCircle /> VERIFICADO</span>
                  <FaHeart className="text-gray-300 hover:text-red-400 cursor-pointer transition" />
                </div>
                <div className="flex gap-4 mb-4">
                  <img src={`https://i.pravatar.cc/150?img=${i + 30}`} className="w-20 h-20 rounded-full object-cover" />
                  <div>
                    <h3 className="font-bold text-lg">{p.nombre}</h3>
                    <p className="text-gray-500 text-sm">{p.oficio}</p>
                    <div className="flex items-center gap-2 mt-1">
                      <Stars rating={p.rating} />
                      <span className="font-bold text-sm">{p.rating} <span className="text-gray-400 font-normal">({p.rev})</span></span>
                    </div>
                  </div>
                </div>
                <div className="flex gap-2 mb-4 flex-wrap">
                  {p.tags.map((t, idx) => (
                    <span key={idx} className={`${t.color} text-[12px] font-bold px-2 py-1 rounded-md flex items-center gap-1`}>
                      <t.icon /> {t.text}
                    </span>
                  ))}
                </div>
                <div className="text-xs text-gray-500 flex gap-4 mb-6 flex-wrap">
                  <span className="flex items-center gap-1"><FaMapMarkerAlt /> {p.loc}</span>
                  <span className="flex items-center gap-1"><FaBriefcase /> {p.exp}</span>
                </div>
                <div className="flex justify-between items-center border-t pt-50 flex-wrap gap-2">
                  <span className="text-green-600 font-bold text-lg">Desde ${p.precio}</span>
                  <div className="flex gap-2">
                    <button className="px-4 py-2 text-xs font-bold text-blue-600 border border-blue-600 rounded-xl hover:bg-blue-50 transition">Ver Perfil</button>
                    <button className="px-4 py-2 text-xs font-bold text-white bg-blue-600 rounded-xl flex items-center gap-2 hover:bg-blue-700 transition"><FaWhatsapp /> Contactar</button>
                  </div>
                </div>
              </div>
            ))}
          </div>
          <button className="hidden lg:flex absolute -right-4 top-1/2 -translate-y-1/2 w-8 h-8 rounded-full bg-white border border-gray-200 shadow items-center justify-center text-gray-500 hover:bg-gray-50">
            <FaChevronRight className="text-xs" />
          </button>
        </div>
      </div>

      {/* CTA PROFESIONALES */}
      <div className="max-w-6xl mx-auto px-6 mt-12">
        <div className="bg-gradient-to-r from-blue-900 to-indigo-800 rounded-3xl px-8 py-6 flex items-center justify-between flex-wrap gap-4 text-white">
          <div className="flex items-center gap-4">
            <div className="w-12 h-12 rounded-2xl bg-white/10 flex items-center justify-center">
              <FaBriefcase className="text-xl" />
            </div>
            <div>
              <h3 className="font-bold text-lg">¿Eres Profesional?</h3>
              <p className="text-sm opacity-80">Únete a nuestra plataforma y empieza a conseguir clientes hoy mismo</p>
            </div>
          </div>
          <button className="bg-white text-blue-900 font-bold px-6 py-3 rounded-xl flex items-center gap-2 hover:bg-gray-100 transition">
            Regístrate Gratis <FaChevronRight className="text-xs" />
          </button>
        </div>
      </div>
    </main>
  );
}
