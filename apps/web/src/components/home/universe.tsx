import { Link } from 'react-router';
import { ArrowUpRight } from 'lucide-react';
import { images } from '@/data/brand';
export function Universe() {
  return <section id="universo" className="universe section-rail"><div className="section-heading"><div><p className="eyebrow">ELIGE CÓMO EXPRESARTE</p><h2>Dos formas. <em>Una esencia.</em></h2></div><p>No hacemos reglas.<br/>Hacemos espacio para las tuyas.</p></div><div className="universe-grid"><Link className="universe-card" to="/ropa"><img src={images.clothing} width={896} height={1195} loading="lazy" alt="Camiseta gótica personalizada y accesorios rockeros"/><div className="universe-overlay"><span>01 / ESTAMPADOS PERSONALIZADOS</span><div><h3>Viste tu oscuridad.</h3><ArrowUpRight/></div><p>Tu historia, sobre tu piel.</p></div></Link><Link className="universe-card displaced" to="/joyeria"><img src={images.jewelry} width={896} height={1195} loading="lazy" alt="Joyas ornamentales en plata y rojo vino"/><div className="universe-overlay"><span>02 / JOYERÍA CON CARÁCTER</span><div><h3>Lleva tu intención.</h3><ArrowUpRight/></div><p>Más que un detalle. Un significado.</p></div></Link></div></section>;
}
