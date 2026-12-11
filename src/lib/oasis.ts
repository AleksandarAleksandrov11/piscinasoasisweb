import logo from '@/assets/logo.asset.json';
import hero from '@/assets/piscina-moderna.asset.json';
import garden from '@/assets/piscina-jardin.asset.json';
import house from '@/assets/piscina-vivienda.asset.json';
import sunset from '@/assets/piscina-principal.asset.json';
export const images = { logo: logo.url, hero: hero.url, garden: garden.url, house: house.url, sunset: sunset.url };
export const company = { phone: '634 70 13 32', tel: 'tel:+34634701332', address: 'C. de Ocaña, 187, Latina, 28047 Madrid', instagram: 'https://www.instagram.com/piscinas__oasis__/' };
export const services = [
 { title: 'Mantenimiento de piscinas', short: 'El cuidado que tu piscina necesita, durante todo el año.', description: 'Cuidamos el agua y revisamos tu piscina para que puedas disfrutarla con tranquilidad. Un mantenimiento personalizado, adaptado a sus necesidades.', benefits: ['Control y equilibrio del agua', 'Limpieza y cuidado periódico', 'Revisión del sistema de filtración'], image: images.garden },
 { title: 'Rehabilitación de piscinas', short: 'Recuperamos su mejor versión. Por dentro y por fuera.', description: 'Recuperamos piscinas deterioradas prestando atención al estado del vaso, los revestimientos y los acabados. Estudiamos cada caso para proponer la intervención adecuada.', benefits: ['Revisión del estado de la piscina', 'Renovación de revestimientos', 'Cuidado de juntas y acabados'], image: images.house },
 { title: 'Reformas integrales', short: 'Una nueva vida para tu piscina, cuidando cada detalle.', description: 'Transformamos tu piscina con una reforma pensada para ti. Te acompañamos desde la valoración inicial hasta el resultado final, con una comunicación cercana.', benefits: ['Soluciones adaptadas a tu espacio', 'Renovación de la piscina', 'Atención durante todo el trabajo'], image: images.hero },
 { title: 'Limpieza y tratamientos especiales', short: 'Agua limpia, superficies cuidadas y tranquilidad.', description: 'Tratamos la suciedad y las manchas que necesitan una atención específica. Trabajamos para recuperar la limpieza del agua y de las superficies de tu piscina.', benefits: ['Limpieza de superficies', 'Tratamientos específicos del agua', 'Cuidado del revestimiento'], image: images.sunset },
 { title: 'Reparación y puesta en marcha', short: 'Todo listo para volver a disfrutar del agua.', description: 'Revisamos las incidencias, realizamos las reparaciones necesarias y preparamos tu piscina para su puesta en marcha. Te explicamos qué necesita y cómo podemos ayudarte.', benefits: ['Diagnóstico de incidencias', 'Reparaciones según valoración', 'Preparación para la temporada'], image: images.garden },
];
export const reviews = [
 { name: 'Manuel Gómez', initials: 'MG', text: 'Precio razonable. Muy buen trabajo por parte de Alexander y su equipo. Hicimos una reforma integral y el resultado ha sido excelente. Presupuesto ajustado y sin sorpresas. Atención continua y trabajo terminado en tiempo y forma. Muy recomendable.' },
 { name: 'M Jesus Carcamo', initials: 'MJ', text: 'Presupuesto rápido, atención a cualquier hora para poder encajar horarios. El trabajo realizado muy profesional, rápidos y limpios. Volveré a llamarles para cualquier otro trabajo que necesite hacer para la piscina.' },
 { name: 'Arantxa González Sánchez', initials: 'AG', text: 'Muy contentos con el trabajo de Alexander. Presupuesto rápido y acorde al trabajo. Ha realizado un trabajo de limpieza con tratamiento especial, lechada, arreglo, mantenimiento y puesta en marcha impecable.' },
 { name: 'Yessica Chavarrías López', initials: 'YC', text: 'Alexander es el mejor!! En todo momento ha estado pendiente de todo y el trabajo ha sido perfecto. Súper profesional!' },
];
export function pageHead(title: string, description: string) { return { meta: [{ title: `${title} | Piscinas Oasis · Madrid` }, { name: 'description', content: description }, { property: 'og:title', content: `${title} | Piscinas Oasis` }, { property: 'og:description', content: description }, { property: 'og:type', content: 'website' }, { name: 'twitter:card', content: 'summary_large_image' }] }; }
export const quoteFields = ['name', 'phone', 'service', 'location', 'details'] as const;
export type QuoteField = typeof quoteFields[number];
export type QuoteData = Record<QuoteField, string>;
export const quoteOptions = ['Mantenimiento', 'Rehabilitación', 'Reforma integral', 'Limpieza', 'Reparación', 'Otro'];
export function validateQuote(field: QuoteField, value: string): string {
 if (!value.trim()) return 'Completa este campo para continuar.';
 if (field === 'phone' && !/^\+?[\d\s()-]{9,18}$/.test(value.trim())) return 'Introduce un teléfono válido (al menos 9 dígitos).';
 if (field === 'phone' && value.replace(/\D/g, '').length < 9) return 'Introduce un teléfono válido (al menos 9 dígitos).';
 if (field === 'service' && !quoteOptions.includes(value)) return 'Selecciona un servicio.';
 return '';
}
