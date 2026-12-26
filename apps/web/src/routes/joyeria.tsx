import type { Route } from './+types/joyeria';
import { seo } from '@/lib/seo';
import { images } from '@/data/brand';
import { CollectionPage } from '@/components/collection-page';
export function meta({ matches, location }: Route.MetaArgs) {
  return seo({ matches, location }, { title: 'Joyería con significado · Kalyra Statycs', description: 'Descubre la inspiración de la joyería Kalyra Statycs: colgantes, anillos y cadenas de espíritu oscuro, con activación o rezo como servicio extra opcional.', image: images.jewelry });
}
export default function Joyeria() { return <main><CollectionPage kind="jewelry"/></main>; }
