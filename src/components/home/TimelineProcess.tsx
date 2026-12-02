import { useEffect, useState } from 'react';
import Icon from '../ui/IconReact';
import { ETAPAS, etapaActual } from '../../data/site';

interface Props {
  /** Etapa calculada en el build; en el navegador se recalcula con la fecha real. */
  inicial: number;
}

export default function TimelineProcess({ inicial }: Props) {
  const [actual, setActual] = useState(inicial);
  const [seleccion, setSeleccion] = useState(inicial);

  useEffect(() => {
    const hoy = etapaActual();
    setActual(hoy);
    setSeleccion(hoy);
  }, []);

  const etapa = ETAPAS[seleccion];
  const progreso = (actual / (ETAPAS.length - 1)) * 100;

  return (
    <section className="relative overflow-hidden bg-noche py-20 text-white sm:py-28" aria-labelledby="ciclo-titulo">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0"
        style={{ background: 'radial-gradient(50rem 30rem at 50% 0%, rgb(181 0 26 / 0.22), transparent 70%)' }}
      />

      <div className="container-custom relative">
        <header className="mx-auto max-w-3xl text-center">
          <p className="eyebrow eyebrow-dark mb-5 justify-center">El ciclo de la cereza</p>
          <h2 id="ciclo-titulo" className="heading-2">
            Detrás de cada cereza hay <em className="italic text-cereza-light">un año de trabajo</em>
          </h2>
          <p className="mx-auto mt-5 max-w-2xl text-lg leading-relaxed text-white/65">
            Desde marzo hasta la cosecha, cada fruta recorre un camino silencioso que une al suelo con tus manos.
          </p>
        </header>

        {/* Línea de tiempo */}
        <div className="relative mx-auto mt-16 max-w-5xl">
          {/* Línea horizontal (desktop) */}
          <div className="absolute left-[10%] right-[10%] top-8 hidden h-px bg-white/15 md:block" aria-hidden="true">
            <div className="h-full bg-cereza-light transition-all duration-1000" style={{ width: `${progreso}%` }} />
          </div>
          {/* Línea vertical (mobile) */}
          <div className="absolute bottom-8 left-8 top-8 w-px bg-white/15 md:hidden" aria-hidden="true">
            <div className="w-full bg-cereza-light transition-all duration-1000" style={{ height: `${progreso}%` }} />
          </div>

          <ol className="relative grid gap-3 md:grid-cols-5 md:gap-4">
            {ETAPAS.map((e, i) => {
              const esActual = i === actual;
              const seleccionada = i === seleccion;
              const pasada = i < actual;
              return (
                <li key={e.id}>
                  <button
                    type="button"
                    onClick={() => setSeleccion(i)}
                    aria-pressed={seleccionada}
                    className={`group flex w-full items-center gap-5 rounded-2xl p-0 text-left md:flex-col md:items-center md:gap-0 md:text-center ${
                      seleccionada ? '' : 'opacity-80 hover:opacity-100'
                    }`}
                  >
                    <span className="relative shrink-0">
                      {esActual && (
                        <span className="absolute -inset-2 animate-ping rounded-full bg-cereza-primary/30 [animation-duration:2.4s]" aria-hidden="true" />
                      )}
                      <span
                        className={`relative grid size-16 place-items-center rounded-full border transition-all duration-300 ${
                          esActual
                            ? 'border-cereza-primary bg-cereza-primary text-white'
                            : pasada
                              ? 'border-cereza-light/50 bg-noche text-cereza-light'
                              : 'border-white/20 bg-noche text-white/70'
                        } ${seleccionada ? 'scale-110 ring-4 ring-white/10' : 'group-hover:border-white/50'}`}
                      >
                        <Icon name={e.icono} className="size-7" strokeWidth={1.4} />
                      </span>
                    </span>
                    <span className="flex flex-col md:mt-5 md:items-center">
                      <span className="text-[0.7rem] font-semibold uppercase tracking-[0.2em] text-white/50">{e.rango}</span>
                      <span className="mt-1 font-serif text-xl font-bold">{e.titulo}</span>
                      {esActual && (
                        <span className="mt-2 inline-flex w-fit items-center gap-1.5 rounded-full bg-cereza-primary/20 px-2.5 py-1 text-[0.7rem] font-semibold uppercase tracking-wider text-cereza-light">
                          <span className="size-1.5 rounded-full bg-cereza-light" /> Estamos acá
                        </span>
                      )}
                    </span>
                  </button>

                  {/* Detalle inline en mobile */}
                  {seleccionada && (
                    <p className="ml-[5.25rem] mt-3 border-l border-white/10 pl-4 text-[0.95rem] leading-relaxed text-white/70 md:hidden">
                      {e.detalle}
                    </p>
                  )}
                </li>
              );
            })}
          </ol>

          {/* Detalle (desktop) */}
          <div className="mx-auto mt-14 hidden max-w-3xl md:block" aria-live="polite">
            <div key={etapa.id} className="anim-in rounded-3xl border border-white/10 bg-white/[0.04] p-8 text-center backdrop-blur">
              <p className="text-xs font-semibold uppercase tracking-[0.2em] text-cereza-light">
                {etapa.rango} · {etapa.titulo}
              </p>
              <p className="mt-4 font-serif text-2xl leading-snug text-white/90">{etapa.detalle}</p>
            </div>
          </div>
        </div>

        <p className="mx-auto mt-14 max-w-xl text-center font-serif text-lg italic text-white/55">
          “No hay fruta sin riesgo, ni sabor sin esfuerzo.”
        </p>
      </div>
    </section>
  );
}
