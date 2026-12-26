import type { Route } from './+types/privacidad';
import { seo } from '@/lib/seo';
import { images } from '@/data/brand';
import { PrivacyContent } from '@/components/privacy/privacy-content';
export function meta({ matches, location }: Route.MetaArgs) { return seo({ matches, location }, { title: 'Privacidad e información · Kalyra Statycs', description: 'Información sobre privacidad, el preparador de ideas y el funcionamiento de Kalyra Statycs: una web sin pedidos, checkout ni pagos integrados.', image: images.hero }); }
export default function Privacidad() { return <main><PrivacyContent/></main>; }
