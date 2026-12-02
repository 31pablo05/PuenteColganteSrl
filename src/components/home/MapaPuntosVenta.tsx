import { useEffect, useState } from 'react';
import Icon from '../ui/IconReact';
import { PUNTOS_VENTA, SITE, enTemporada, mapsLink, whatsappLink } from '../../data/site';

interface Props {
  /** Estado de temporada calculado en el build; se recalcula en el navegador. */
  temporadaInicial: boolean;
}

export default function MapaPuntosVenta({ temporadaInicial }: Props) {
  const [abierta, setAbierta] = useState<string | null>(PUNTOS_VENTA[0].ciudad);
  const [activa, setActiva] = useState(temporadaInicial);

  useEffect(() => setActiva(enTemporada()), []);

  const wa = whatsappLink('Hola! Quería saber cuál es el punto de venta de cerezas más cercano.');

  return (
    <section id="puntos-venta" className="relative overflow-hidden bg-bosque py-20 text-white sm:py-28" aria-labelledby="pv-titulo">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0"
        style={{
          background:
            'radial-gradient(45rem 30rem at 100% 0%, rgb(11 97 48 / 0.55), transparent 65%), radial-gradient(35rem 25rem at 0% 100%, rgb(61 132 40 / 0.25), transparent 65%)',
        }}
      />

      <div className="container-custom relative">
        <div className="flex flex-col gap-8 lg:flex-row lg:items-end lg:justify-between">
          <header className="max-w-2xl">
            <span
              className={`mb-6 inline-flex items-center gap-2 rounded-full px-3.5 py-1.5 text-xs font-semibold ${
                activa ? 'bg-valle-soft/15 text-valle-soft' : 'bg-white/10 text-white/80'
              }`}
            >
              {activa ? (
                <>
                  <span className="pulse-dot size-2 rounded-full bg-valle-soft text-valle-soft" /> Temporada activa · ya estamos en las calles
                </>
              ) : (
                <>
                  <Icon name="calendar" className="size-3.5" /> Próxima temporada: {SITE.temporadaTexto.toLowerCase()}
                </>
              )}
            </span>
            <h2 id="pv-titulo" className="heading-2">
              ¿Dónde encontrás <em className="italic text-valle-soft">nuestras cerezas</em>?
            </h2>
            <p className="mt-5 text-lg leading-relaxed text-white/70">
              Pasá por nuestros carros y puntos de venta y llevate fruta recién cosechada, directo de la chacra a tu mesa.
            </p>
          </header>
          <p className="max-w-xs text-sm leading-relaxed text-white/55 lg:pb-2 lg:text-right">
            Las ubicaciones pueden cambiar durante la temporada. Las actualizamos todos los días en nuestras historias de Instagram.
          </p>
        </div>

        <ul className="mt-14 grid gap-4 md:grid-cols-2 lg:grid-cols-3">
          {PUNTOS_VENTA.map((c) => {
            const open = abierta === c.ciudad;
            return (
              <li
                key={c.ciudad}
                className="overflow-hidden rounded-3xl border border-white/10 bg-white/[0.04] backdrop-blur-sm transition-colors hover:bg-white/[0.07]"
              >
                <button
                  type="button"
                  onClick={() => setAbierta(open ? null : c.ciudad)}
                  aria-expanded={open}
                  className="flex w-full items-center gap-4 p-5 text-left sm:p-6 md:pointer-events-none md:cursor-default"
                >
                  <span className="grid size-11 shrink-0 place-items-center rounded-full bg-cereza-primary text-white">
                    <Icon name="pin" className="size-5" />
                  </span>
                  <span className="flex-1">
                    <span className="block font-serif text-xl font-bold">{c.ciudad}</span>
                    <span className="text-sm text-white/50">
                      {c.puntos.length} {c.puntos.length === 1 ? 'punto de venta' : 'puntos de venta'}
                    </span>
                  </span>
                  <Icon
                    name="chevronDown"
                    className={`size-5 text-white/60 transition-transform duration-300 md:hidden ${open ? 'rotate-180' : ''}`}
                  />
                </button>

                <ul className={`space-y-1 px-5 pb-5 sm:px-6 sm:pb-6 ${open ? '' : 'max-md:hidden'}`}>
                  {c.puntos.map((p) => (
                    <li key={p.nombre}>
                      <a
                        href={mapsLink(p.busqueda ?? `${p.nombre}, ${c.ciudad}, Chubut`)}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="group flex items-start justify-between gap-4 rounded-2xl border-t border-white/10 py-3.5 transition first:border-t-0"
                      >
                        <span>
                          <span className="block font-medium leading-snug">{p.nombre}</span>
                          {p.detalle && <span className="mt-0.5 block text-sm text-white/55">{p.detalle}</span>}
                        </span>
                        <span className="mt-0.5 inline-flex shrink-0 items-center gap-1 text-xs font-semibold uppercase tracking-wider text-valle-soft transition group-hover:text-white">
                          Cómo llegar <Icon name="arrowUpRight" className="size-3.5" />
                        </span>
                      </a>
                    </li>
                  ))}
                </ul>
              </li>
            );
          })}
        </ul>

        {/* Cierre */}
        <div className="mt-6 flex flex-col gap-6 rounded-3xl bg-white/[0.06] p-6 sm:p-8 lg:flex-row lg:items-center lg:justify-between">
          <div className="flex items-start gap-4">
            <span className="grid size-11 shrink-0 place-items-center rounded-full bg-white/10">
              <Icon name="pin" className="size-5" />
            </span>
            <div>
              <p className="font-serif text-xl font-bold">¿Estás en Buenos Aires u otra ciudad?</p>
              <p className="mt-1 text-white/65">Escribinos y te contamos cuál es el punto de venta que te queda más cerca.</p>
            </div>
          </div>
          <div className="flex flex-col gap-3 sm:flex-row">
            <a href={SITE.instagramDM} target="_blank" rel="noopener noreferrer" className="btn btn-light">
              <Icon name="instagram" className="size-5" /> Escribinos por Instagram
            </a>
            {wa && (
              <a href={wa} target="_blank" rel="noopener noreferrer" className="btn btn-ghost-light">
                <Icon name="whatsapp" className="size-5" /> WhatsApp
              </a>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
