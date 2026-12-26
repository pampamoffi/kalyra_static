import type { Route } from './+types/esencia';
import { seo } from '@/lib/seo';
import { images } from '@/data/brand';
import { Manifesto } from '@/components/essence/manifesto';
export function meta({ matches, location }: Route.MetaArgs) {
  return seo({ matches, location }, { title: 'Nuestra esencia · Kalyra Statycs', description: 'Conoce el universo de Kalyra Statycs. Ropa personalizada y joyería para expresarte con carácter gótico y rockero, donde el significado lo eliges tú.', image: images.hero });
}
export default function Esencia() { return <main><Manifesto/></main>; }
