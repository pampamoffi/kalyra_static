import { Link } from 'react-router';
import { ArrowUpRight } from 'lucide-react';
import { BrandLogo } from '@/components/brand-logo';
export function SiteFooter() {
  return <footer className="site-footer"><div className="footer-top"><Link to="/" className="wordmark brand-link" aria-label="Kalyra Statycs, inicio"><BrandLogo /></Link><p>Para quienes no nacieron<br/>para encajar.</p><Link className="text-link" to="/contacto">Encuentra tu expresión <ArrowUpRight size={17}/></Link></div><div className="footer-bottom"><span>© 2026 Kalyra Statycs · Estilo con intención.</span><div><Link to="/contacto">Contacto</Link><Link to="/privacidad">Privacidad</Link><span>Sin compras ni pagos en esta web</span></div></div></footer>;
}
