import { useState } from 'react';

interface FormData {
  nombre: string;
  email: string;
  empresa: string;
  pais: string;
  mensaje: string;
}

type FormStatus = 'idle' | 'sending' | 'success' | 'error';

export default function FormularioDistribuidores() {
  const [formData, setFormData] = useState<FormData>({
    nombre: '',
    email: '',
    empresa: '',
    pais: '',
    mensaje: ''
  });

  const [status, setStatus] = useState<FormStatus>('idle');

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setStatus('sending');

    // Simulate API call (replace with actual EmailJS or backend integration)
    setTimeout(() => {
      console.log('Form data:', formData);
      setStatus('success');
      
      // Reset form after success
      setTimeout(() => {
        setFormData({
          nombre: '',
          email: '',
          empresa: '',
          pais: '',
          mensaje: ''
        });
        setStatus('idle');
      }, 3000);
    }, 1500);
  };

  return (
    <div>
      <h2 className="font-serif font-bold text-3xl mb-4 text-stone-900">
        Para Distribuidores y Exportación
      </h2>
      <p className="text-stone-600 mb-8">
        Si estás interesado en distribuir nuestras cerezas premium o consultas de exportación, completá el formulario y nos comunicaremos a la brevedad.
      </p>

      <form onSubmit={handleSubmit} className="space-y-6">
        {/* Nombre */}
        <div>
          <label htmlFor="nombre" className="block text-sm font-semibold text-stone-700 mb-2">
            Nombre completo <span className="text-cereza-primary">*</span>
          </label>
          <input
            type="text"
            id="nombre"
            name="nombre"
            value={formData.nombre}
            onChange={handleChange}
            required
            className="w-full px-4 py-3 border-2 border-stone-200 rounded-xl focus:border-cereza-primary focus:outline-none transition-colors"
            placeholder="Tu nombre"
          />
        </div>

        {/* Email */}
        <div>
          <label htmlFor="email" className="block text-sm font-semibold text-stone-700 mb-2">
            Email <span className="text-cereza-primary">*</span>
          </label>
          <input
            type="email"
            id="email"
            name="email"
            value={formData.email}
            onChange={handleChange}
            required
            className="w-full px-4 py-3 border-2 border-stone-200 rounded-xl focus:border-cereza-primary focus:outline-none transition-colors"
            placeholder="tu@email.com"
          />
        </div>

        {/* Empresa */}
        <div>
          <label htmlFor="empresa" className="block text-sm font-semibold text-stone-700 mb-2">
            Empresa
          </label>
          <input
            type="text"
            id="empresa"
            name="empresa"
            value={formData.empresa}
            onChange={handleChange}
            className="w-full px-4 py-3 border-2 border-stone-200 rounded-xl focus:border-stone-300 focus:outline-none transition-colors"
            placeholder="Nombre de tu empresa"
          />
        </div>

        {/* País */}
        <div>
          <label htmlFor="pais" className="block text-sm font-semibold text-stone-700 mb-2">
            País
          </label>
          <input
            type="text"
            id="pais"
            name="pais"
            value={formData.pais}
            onChange={handleChange}
            className="w-full px-4 py-3 border-2 border-stone-200 rounded-xl focus:border-stone-300 focus:outline-none transition-colors"
            placeholder="Tu país"
          />
        </div>

        {/* Mensaje */}
        <div>
          <label htmlFor="mensaje" className="block text-sm font-semibold text-stone-700 mb-2">
            Mensaje <span className="text-cereza-primary">*</span>
          </label>
          <textarea
            id="mensaje"
            name="mensaje"
            value={formData.mensaje}
            onChange={handleChange}
            required
            rows={5}
            className="w-full px-4 py-3 border-2 border-stone-200 rounded-xl focus:border-cereza-primary focus:outline-none transition-colors resize-none"
            placeholder="Contanos sobre tu consulta..."
          />
        </div>

        {/* Submit Button */}
        <button
          type="submit"
          disabled={status === 'sending' || status === 'success'}
          className={`w-full py-4 rounded-full font-bold text-white transition-all flex items-center justify-center gap-2 ${
            status === 'success'
              ? 'bg-valle-primary cursor-default'
              : status === 'sending'
              ? 'bg-stone-400 cursor-wait'
              : 'bg-cereza-primary hover:bg-cereza-dark hover:shadow-lg'
          }`}
        >
          {status === 'idle' && (
            <>
              <span>Enviar consulta</span>
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 19l9 2-9-18-9 18 9-2zm0 0v-8"></path>
              </svg>
            </>
          )}
          {status === 'sending' && (
            <>
              <svg className="animate-spin h-5 w-5 text-white" fill="none" viewBox="0 0 24 24">
                <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
              </svg>
              <span>Enviando...</span>
            </>
          )}
          {status === 'success' && (
            <>
              <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M5 13l4 4L19 7"></path>
              </svg>
              <span>¡Mensaje enviado!</span>
            </>
          )}
        </button>

        {/* Error Message */}
        {status === 'error' && (
          <div className="p-4 bg-red-50 border border-red-200 rounded-xl text-red-700 text-sm">
            Hubo un error al enviar el mensaje. Por favor, intenta de nuevo.
          </div>
        )}

        {/* Success Message */}
        {status === 'success' && (
          <div className="p-4 bg-green-50 border border-green-200 rounded-xl text-green-700 text-sm">
            ¡Gracias por tu mensaje! Nos comunicaremos a la brevedad.
          </div>
        )}
      </form>
    </div>
  );
}
