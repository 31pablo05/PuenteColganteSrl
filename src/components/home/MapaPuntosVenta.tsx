import { useState } from 'react';

interface Location {
  city: string;
  points: string[];
}

const locations: Location[] = [
  { 
    city: 'Trelew', 
    points: ['Plaza Brown', 'Estación de Servicio Mica – Ruta 3'] 
  },
  { 
    city: 'Puerto Madryn', 
    points: [
      'Estación El Tenaz – Ruta 3',
      'El Coral (frente al mar, primera fila)',
      'Food Truck: Pizzería Halloween – Av. Roca 1355'
    ] 
  },
  { 
    city: 'Rada Tilly', 
    points: ['Restaurante IN – Primera fila'] 
  },
  { 
    city: 'Comodoro Rivadavia', 
    points: ['Av. Hipólito Yrigoyen y Fortunato Carante'] 
  },
  { 
    city: 'Playa Unión', 
    points: ['Guillermo Rawson y Fortín Viejo – Primera fila'] 
  },
  { 
    city: 'San Antonio Oeste', 
    points: ['YPF Full – sobre Ruta 3'] 
  }
];

export default function MapaPuntosVenta() {
  const [expandedCity, setExpandedCity] = useState<string | null>(null);

  const toggleCity = (city: string) => {
    setExpandedCity(expandedCity === city ? null : city);
  };

  return (
    <section id="puntos-venta" className="section-padding bg-valle-dark">
      <div className="container-custom">
        {/* Header */}
        <div className="text-center mb-16">
          <h2 className="font-serif font-bold text-4xl md:text-5xl mb-4 text-white">
            ¿Dónde encontrarnos?
          </h2>
          <p className="text-xl text-valle-light">
            Fruta fresca, directo de la chacra a tu mesa
          </p>
        </div>

        {/* Cities Grid */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6 mb-12">
          {locations.map((location) => (
            <div
              key={location.city}
              className="bg-white/10 backdrop-blur-sm rounded-2xl overflow-hidden border border-white/20 transition-all duration-300 hover:bg-white/15"
            >
              <button
                onClick={() => toggleCity(location.city)}
                className="w-full p-6 text-left flex items-center justify-between"
              >
                <div className="flex items-center gap-3">
                  <div className="w-12 h-12 bg-cereza-primary rounded-full flex items-center justify-center flex-shrink-0">
                    <svg className="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z"></path>
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M15 11a3 3 0 11-6 0 3 3 0 016 0z"></path>
                    </svg>
                  </div>
                  <h3 className="font-serif font-bold text-xl text-white">
                    {location.city}
                  </h3>
                </div>
                <svg 
                  className={`w-6 h-6 text-white transition-transform duration-300 ${expandedCity === location.city ? 'rotate-180' : ''}`}
                  fill="none" 
                  stroke="currentColor" 
                  viewBox="0 0 24 24"
                >
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 9l-7 7-7-7"></path>
                </svg>
              </button>

              {/* Expanded Points */}
              {expandedCity === location.city && (
                <div className="px-6 pb-6 space-y-3">
                  {location.points.map((point, index) => (
                    <div key={index} className="flex items-start gap-2 text-stone-200">
                      <span className="text-cereza-primary mt-1 flex-shrink-0">•</span>
                      <span className="text-sm">{point}</span>
                    </div>
                  ))}
                </div>
              )}
            </div>
          ))}
        </div>

        {/* Bottom CTA */}
        <div className="text-center">
          <p className="text-stone-300 mb-6">
            Temporada: Diciembre - Enero • Seguinos en Instagram para actualizaciones en tiempo real
          </p>
          <a 
            href="https://instagram.com/puentecolgantesrl" 
            target="_blank" 
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 bg-white text-valle-dark px-8 py-4 rounded-full font-semibold hover:bg-stone-100 transition-all shadow-lg hover:shadow-xl"
          >
            <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
              <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163c0-3.403-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z"/>
            </svg>
            @puentecolgantesrl
          </a>
        </div>
      </div>
    </section>
  );
}
