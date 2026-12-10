// ------------------------------------------------------------------
// DATOS DE LA EMPRESA — editar SOLO aquí.
// Todo el sitio (nav, hero, contacto, footer, JSON-LD) lee de este archivo.
// Los campos marcados PENDIENTE son marcadores: reemplazar antes de publicar.
// ------------------------------------------------------------------

// prefijo de despliegue (GitHub Pages sirve en /lartol-web/)
export const base = (import.meta.env.BASE_URL || '/').replace(/\/$/, '');

export const site = {
  nombre: 'LARTOL',
  nombreLargo: 'LARTOL Ingeniería, Montaje y Diseño',
  bajada: 'Ingeniería · Montaje · Diseño',
  razonSocial: 'LARTOL Ingeniería, Montaje y Diseño SpA',
  rut: 'PENDIENTE',                       // ej. 78.123.456-7
  dominio: 'https://uxlevelcl-coder.github.io/lartol-web',  // cambiar a https://lartol.cl al registrar el dominio
  // Sitio temporal: el buzón y el WhatsApp son los de la agencia (UXLEVEL), que
  // existen y operan. Sin dominio registrado, contacto@lartol.cl rebotaba en
  // silencio y el número publicado era de relleno.
  email: 'hola@uxlevel.cl',
  telefono: '+56 9 5004 0802',
  telefonoLink: '+56950040802',
  whatsapp: '56950040802',                // solo dígitos
  ciudad: 'Santiago',
  region: 'Región Metropolitana',
  cobertura: 'Chile continental',
  // Perfiles externos reales (LinkedIn, Instagram, Google Business, directorios).
  // Se declaran en el schema como sameAs para que los motores de IA verifiquen
  // que la entidad existe fuera del sitio. VACÍO hasta tener perfiles reales:
  // no se inventan URLs, porque un sameAs falso resta confianza al schema.
  perfiles: [] as string[],
  anio: 2026,
};

export const waLink = `https://wa.me/${site.whatsapp}?text=${encodeURIComponent(
  'Hola LARTOL, quiero cotizar un proyecto de ingeniería y montaje.'
)}`;

export const nav = [
  { href: '#servicios', label: 'Servicios' },
  { href: '#proyectos', label: 'Obras' },
  { href: '#modelos', label: 'Contratación' },
  { href: '#proceso', label: 'Método' },
  { href: '#contacto', label: 'Contacto' },
];

// lista completa: se usa en el footer y en el menú móvil
export const navCompleto = [
  { href: '#alcance', label: 'Alcance' },
  { href: '#servicios', label: 'Servicios' },
  { href: '#proyectos', label: 'Obras' },
  { href: '#modelos', label: 'Contratación' },
  { href: '#proceso', label: 'Método' },
  { href: '#estandares', label: 'Estándares' },
  { href: '#entrega', label: 'Entrega' },
  { href: '#sectores', label: 'Sectores' },
  { href: '#preguntas', label: 'Preguntas' },
  { href: '#contacto', label: 'Contacto' },
];
