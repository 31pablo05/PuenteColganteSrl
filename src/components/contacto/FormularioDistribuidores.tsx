import { useEffect, useState, type ChangeEvent, type FormEvent } from 'react';
import Icon from '../ui/IconReact';
import { SITE } from '../../data/site';

const TIPOS = [
  { value: 'distribucion', label: 'Distribución nacional' },
  { value: 'exportacion', label: 'Exportación' },
  { value: 'mayorista', label: 'Compra mayorista / comercio' },
  { value: 'otro', label: 'Otra consulta' },
];

interface Datos {
  nombre: string;
  email: string;
  telefono: string;
  empresa: string;
  ubicacion: string;
  tipo: string;
  volumen: string;
  mensaje: string;
}

type Errores = Partial<Record<keyof Datos, string>>;
type Estado = 'idle' | 'enviando' | 'ok';

const VACIO: Datos = { nombre: '', email: '', telefono: '', empresa: '', ubicacion: '', tipo: 'distribucion', volumen: '', mensaje: '' };

const validar = (d: Datos): Errores => {
  const e: Errores = {};
  if (d.nombre.trim().length < 2) e.nombre = 'Ingresá tu nombre.';
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(d.email.trim())) e.email = 'Ingresá un email válido.';
  if (d.mensaje.trim().length < 20) e.mensaje = 'Contanos un poco más (mínimo 20 caracteres).';
  return e;
};

export default function FormularioDistribuidores() {
  const [datos, setDatos] = useState<Datos>(VACIO);
  const [errores, setErrores] = useState<Errores>({});
  const [estado, setEstado] = useState<Estado>('idle');

  // Permite llegar con el tipo preseleccionado: /contacto?tipo=exportacion#formulario
  useEffect(() => {
    const tipo = new URLSearchParams(window.location.search).get('tipo');
    if (tipo && TIPOS.some((t) => t.value === tipo)) setDatos((d) => ({ ...d, tipo }));
  }, []);

  const onChange = (e: ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    const { name, value } = e.target;
    setDatos((d) => ({ ...d, [name]: value }));
    if (errores[name as keyof Datos]) setErrores((er) => ({ ...er, [name]: undefined }));
  };

  const armarMensaje = () => {
    const tipo = TIPOS.find((t) => t.value === datos.tipo)?.label ?? datos.tipo;
    return [
      `Consulta comercial — ${tipo}`,
      '',
      `Nombre: ${datos.nombre}`,
      `Email: ${datos.email}`,
      datos.telefono ? `Teléfono: ${datos.telefono}` : null,
      datos.empresa ? `Empresa: ${datos.empresa}` : null,
      datos.ubicacion ? `Ciudad / país: ${datos.ubicacion}` : null,
      datos.volumen ? `Volumen estimado: ${datos.volumen}` : null,
      '',
      datos.mensaje,
    ]
      .filter((l) => l !== null)
      .join('\n');
  };

  const onSubmit = async (e: FormEvent) => {
    e.preventDefault();
    const err = validar(datos);
    setErrores(err);
    if (Object.keys(err).length) {
      document.getElementById(`f-${Object.keys(err)[0]}`)?.focus();
      return;
    }
    setEstado('enviando');
    const texto = armarMensaje();

    // TODO: reemplazar por Web3Forms / Formspree / Resend cuando el cliente confirme el email.
    if (SITE.whatsapp) {
      window.open(`https://wa.me/${SITE.whatsapp}?text=${encodeURIComponent(texto)}`, '_blank', 'noopener');
    } else if (SITE.email) {
      const asunto = `Consulta comercial — ${TIPOS.find((t) => t.value === datos.tipo)?.label}`;
      window.location.href = `mailto:${SITE.email}?subject=${encodeURIComponent(asunto)}&body=${encodeURIComponent(texto)}`;
    } else {
      // Modo demo: sin canal configurado todavía.
      await new Promise((r) => setTimeout(r, 900));
    }
    setEstado('ok');
  };

  const campo =
    'w-full rounded-xl border bg-white px-4 py-3.5 text-tinta placeholder:text-tinta/35 transition focus:border-cereza-primary focus:outline-none focus:ring-4 focus:ring-cereza-primary/10';
  const borde = (k: keyof Datos) => (errores[k] ? 'border-cereza-primary' : 'border-tinta/15');
  const label = 'mb-2 block text-sm font-semibold text-tinta';

  if (estado === 'ok') {
    return (
      <div className="flex min-h-[32rem] flex-col items-center justify-center rounded-[2rem] bg-white p-8 text-center shadow-[0_30px_60px_-30px_rgb(31_20_22/0.35)] sm:p-12">
        <span className="grid size-16 place-items-center rounded-full bg-valle-primary text-white">
          <Icon name="check" className="size-8" strokeWidth={2} />
        </span>
        <h3 className="mt-6 font-serif text-3xl font-bold text-tinta">¡Gracias, {datos.nombre.split(' ')[0]}!</h3>
        <p className="mt-3 max-w-sm leading-relaxed text-tinta/70">
          Recibimos tu consulta. Te vamos a responder a <strong className="text-tinta">{datos.email}</strong> a la brevedad.
        </p>
        <button
          type="button"
          onClick={() => {
            setDatos(VACIO);
            setEstado('idle');
          }}
          className="btn btn-outline mt-8"
        >
          Enviar otra consulta
        </button>
      </div>
    );
  }

  return (
    <div className="rounded-[2rem] bg-white p-6 shadow-[0_30px_60px_-30px_rgb(31_20_22/0.35)] sm:p-10">
      <p className="eyebrow mb-4">Distribuidores y exportación</p>
      <h2 className="font-serif text-3xl font-bold leading-tight text-tinta">Consulta comercial</h2>
      <p className="mt-3 leading-relaxed text-tinta/70">
        Contanos qué necesitás y te respondemos con disponibilidad, calibres y condiciones para la temporada.
      </p>

      <form onSubmit={onSubmit} noValidate className="mt-8 grid gap-5 sm:grid-cols-2">
        <fieldset className="sm:col-span-2">
          <legend className={label}>Tipo de consulta</legend>
          <div className="grid grid-cols-2 gap-2 sm:grid-cols-4">
            {TIPOS.map((t) => (
              <label
                key={t.value}
                className={`flex cursor-pointer items-center justify-center rounded-xl border px-3 py-3 text-center text-sm font-medium leading-tight transition ${
                  datos.tipo === t.value
                    ? 'border-cereza-primary bg-cereza-primary/5 text-cereza-primary'
                    : 'border-tinta/15 text-tinta/70 hover:border-tinta/40'
                }`}
              >
                <input type="radio" name="tipo" value={t.value} checked={datos.tipo === t.value} onChange={onChange} className="sr-only" />
                {t.label}
              </label>
            ))}
          </div>
        </fieldset>

        <div>
          <label htmlFor="f-nombre" className={label}>
            Nombre y apellido <span className="text-cereza-primary">*</span>
          </label>
          <input id="f-nombre" name="nombre" value={datos.nombre} onChange={onChange} autoComplete="name" className={`${campo} ${borde('nombre')}`} aria-invalid={!!errores.nombre} aria-describedby={errores.nombre ? 'e-nombre' : undefined} />
          {errores.nombre && <p id="e-nombre" className="mt-1.5 text-sm text-cereza-primary">{errores.nombre}</p>}
        </div>

        <div>
          <label htmlFor="f-email" className={label}>
            Email <span className="text-cereza-primary">*</span>
          </label>
          <input id="f-email" name="email" type="email" inputMode="email" value={datos.email} onChange={onChange} autoComplete="email" className={`${campo} ${borde('email')}`} aria-invalid={!!errores.email} aria-describedby={errores.email ? 'e-email' : undefined} />
          {errores.email && <p id="e-email" className="mt-1.5 text-sm text-cereza-primary">{errores.email}</p>}
        </div>

        <div>
          <label htmlFor="f-telefono" className={label}>Teléfono</label>
          <input id="f-telefono" name="telefono" type="tel" inputMode="tel" value={datos.telefono} onChange={onChange} autoComplete="tel" className={`${campo} ${borde('telefono')}`} />
        </div>

        <div>
          <label htmlFor="f-empresa" className={label}>Empresa</label>
          <input id="f-empresa" name="empresa" value={datos.empresa} onChange={onChange} autoComplete="organization" className={`${campo} ${borde('empresa')}`} />
        </div>

        <div>
          <label htmlFor="f-ubicacion" className={label}>Ciudad / país</label>
          <input id="f-ubicacion" name="ubicacion" value={datos.ubicacion} onChange={onChange} placeholder="Ej: Rosario, Argentina" className={`${campo} ${borde('ubicacion')}`} />
        </div>

        <div>
          <label htmlFor="f-volumen" className={label}>Volumen estimado</label>
          <input id="f-volumen" name="volumen" value={datos.volumen} onChange={onChange} placeholder="Ej: 500 kg por semana" className={`${campo} ${borde('volumen')}`} />
        </div>

        <div className="sm:col-span-2">
          <label htmlFor="f-mensaje" className={label}>
            Mensaje <span className="text-cereza-primary">*</span>
          </label>
          <textarea id="f-mensaje" name="mensaje" rows={5} value={datos.mensaje} onChange={onChange} placeholder="Contanos sobre tu negocio y qué estás buscando…" className={`${campo} ${borde('mensaje')} resize-none`} aria-invalid={!!errores.mensaje} aria-describedby={errores.mensaje ? 'e-mensaje' : undefined} />
          {errores.mensaje && <p id="e-mensaje" className="mt-1.5 text-sm text-cereza-primary">{errores.mensaje}</p>}
        </div>

        <div className="flex flex-col gap-4 sm:col-span-2 sm:flex-row sm:items-center sm:justify-between">
          <p className="text-xs text-tinta/50">* Campos obligatorios. No compartimos tus datos.</p>
          <button type="submit" disabled={estado === 'enviando'} className="btn btn-primary disabled:cursor-wait disabled:opacity-70">
            {estado === 'enviando' ? (
              <>
                <span className="size-4 animate-spin rounded-full border-2 border-white/30 border-t-white" /> Enviando…
              </>
            ) : (
              <>
                Enviar consulta <Icon name="arrowRight" className="btn-arrow size-4" />
              </>
            )}
          </button>
        </div>
      </form>
    </div>
  );
}
