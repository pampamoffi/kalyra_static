import type { Route } from './+types/activacion';
import { seo } from '@/lib/seo';
import { images } from '@/data/brand';
import { RitualStory } from '@/components/ritual/ritual-story';
import { ServiceProcess } from '@/components/ritual/service-process';
export function meta({ matches, location }: Route.MetaArgs) {
  return seo({ matches, location }, { title: 'El ritual: activación o rezo · Kalyra Statycs', description: 'Conoce el servicio opcional de activación o rezo para ropa y joyería. Un gesto espiritual y simbólico, elegido por ti y sin garantías de resultados.', image: images.jewelry, jsonLd: [{ '@context': 'https://schema.org', '@type': 'Service', name: 'Activación o rezo opcional', provider: { '@type': 'Organization', name: 'Kalyra Statycs' }, description: 'Preparación espiritual opcional para ropa y joyería, sin garantías de resultados.' }] });
}
export default function Activacion() { return <main><RitualStory/><ServiceProcess/></main>; }
