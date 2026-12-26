import type { Route } from './+types/home';
import { seo } from '@/lib/seo';
import { images } from '@/data/brand';
import { Hero } from '@/components/home/hero';
import { ProductGallery } from '@/components/home/product-gallery';
import { RitualTeaser } from '@/components/home/ritual-teaser';
export function meta({ matches, location }: Route.MetaArgs) {
  return seo({ matches, location }, { title: 'Kalyra Statycs · Ropa, joyería e intención', description: 'Descubre Kalyra Statycs: ropa con estampados personalizados, joyería de estilo gótico y rockero, y un servicio opcional de activación o rezo.', image: images.hero, jsonLd: [{ '@context': 'https://schema.org', '@type': 'WebSite', name: 'Kalyra Statycs', description: 'Ropa, joyería e intención.' }, { '@context': 'https://schema.org', '@type': 'Organization', name: 'Kalyra Statycs', description: 'Ropa con estampados personalizados y joyería de estilo gótico y rockero.' }] });
}
export default function HomePage() { return <main><Hero/><ProductGallery/><RitualTeaser/></main>; }
