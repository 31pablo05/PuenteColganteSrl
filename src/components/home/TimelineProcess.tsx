import { useState } from 'react';

interface TimelineStep {
  month: string;
  activity: string;
  desc: string;
}

const timeline: TimelineStep[] = [
  { 
    month: 'MAR', 
    activity: 'Preparación del suelo', 
    desc: 'La tierra se prepara para un nuevo ciclo' 
  },
  { 
    month: 'ABR-SEP', 
    activity: 'Raíces trabajan', 
    desc: 'Bajo tierra, la vida no se detiene' 
  },
  { 
    month: 'OCT', 
    activity: 'Floración protegida', 
    desc: 'Cuidamos cada flor de las heladas tardías' 
  },
  { 
    month: 'NOV', 
    activity: 'Maduración', 
    desc: 'El Valle del Chubut entrega su mejor fruto' 
  },
  { 
    month: 'DIC', 
    activity: 'Cosecha manual', 
    desc: 'De la chacra directamente a tu mesa' 
  }
];

export default function TimelineProcess() {
  const [hoveredIndex, setHoveredIndex] = useState<number | null>(null);

  return (
    <section className="section-padding bg-stone-900">
      <div className="container-custom">
        {/* Header */}
        <div className="text-center mb-16">
          <h2 className="font-serif font-bold text-4xl md:text-5xl mb-4 text-white">
            9 meses de dedicación
          </h2>
          <p className="text-xl text-stone-400">
            Del suelo a tu mesa: el ciclo completo de la cereza
          </p>
        </div>

        {/* Timeline */}
        <div className="relative max-w-6xl mx-auto">
          {/* Connection Line */}
          <div className="absolute top-12 left-0 right-0 h-1 bg-gradient-to-r from-valle-primary via-cereza-primary to-valle-primary hidden md:block" 
               style={{ top: '48px' }}></div>

          {/* Steps */}
          <div className="grid grid-cols-1 md:grid-cols-5 gap-8 md:gap-4">
            {timeline.map((step, index) => (
              <div 
                key={index}
                className="relative flex flex-col items-center text-center"
                onMouseEnter={() => setHoveredIndex(index)}
                onMouseLeave={() => setHoveredIndex(null)}
              >
                {/* Circle */}
                <div 
                  className={`w-24 h-24 bg-white rounded-full shadow-lg flex items-center justify-center mb-4 transition-all duration-300 ${
                    hoveredIndex === index ? 'scale-110 shadow-2xl' : ''
                  }`}
                >
                  <span className="font-serif font-bold text-2xl text-cereza-primary">
                    {step.month}
                  </span>
                </div>

                {/* Content */}
                <h3 className="font-serif font-bold text-xl mb-2 text-white">
                  {step.activity}
                </h3>
                <p className="text-sm text-stone-400 leading-relaxed">
                  {step.desc}
                </p>
              </div>
            ))}
          </div>
        </div>

        {/* Bottom Info */}
        <div className="mt-16 text-center">
          <p className="text-stone-400 italic max-w-2xl mx-auto">
            "No hay fruta sin riesgo, ni sabor sin esfuerzo. Cada noche fría puede cambiarlo todo."
          </p>
        </div>
      </div>
    </section>
  );
}
