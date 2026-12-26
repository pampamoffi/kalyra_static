import { Link } from 'react-router';
import { ArrowUpRight } from 'lucide-react';
import { images } from '@/data/brand';
export function RitualTeaser() {
  return <section className="ritual-teaser section-rail"><div className="ritual-symbol"><img src={images.logo} width={135} height={135} alt="Logotipo de Kalyra Statycs" loading="lazy"/><span>CON INTENCIÓN</span></div><div><p className="eyebrow">UN SERVICIO EXTRA. UNA ELECCIÓN PERSONAL.</p><h2>Hay piezas que se llevan.<br/><em>Y piezas que se sienten.</em></h2><p>Elige la activación o el rezo como un gesto simbólico de intención. Disponible para ropa y joyería, siempre de forma opcional.</p></div><Link to="/activacion" className="text-link">Conoce el ritual <ArrowUpRight size={19}/></Link></section>;
}
