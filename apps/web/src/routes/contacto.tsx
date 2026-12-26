import type { Route } from './+types/contacto';
import { seo } from '@/lib/seo';
import { images } from '@/data/brand';
import { IdeaPlanner } from '@/components/contact/idea-planner';
export function meta({ matches, location }: Route.MetaArgs) {
  return seo({ matches, location }, { title: 'Prepara tu idea · Kalyra Statycs', description: 'Da forma a tu idea de ropa o joyería y copia un resumen para compartir fuera de la web. Consulta el estado de los canales de atención de Kalyra Statycs.', image: images.hero });
}
export default function Contacto() { return <main><IdeaPlanner/></main>; }
