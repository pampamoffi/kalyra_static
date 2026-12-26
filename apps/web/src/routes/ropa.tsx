import type { Route } from './+types/ropa';
import { seo } from '@/lib/seo';
import { images } from '@/data/brand';
import { CollectionPage } from '@/components/collection-page';
export function meta({ matches, location }: Route.MetaArgs) {
  return seo({ matches, location }, { title: 'Ropa personalizada · Kalyra Statycs', description: 'Explora estampados personalizados de inspiración gótica y rockera. Define tu símbolo, mensaje o idea y conoce el servicio opcional de activación.', image: images.clothing });
}
export default function Ropa() { return <main><CollectionPage kind="clothing"/></main>; }
