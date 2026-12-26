import { Link, NavLink } from 'react-router';
import { Menu, X, ArrowUpRight } from 'lucide-react';
import { navigation } from '@/data/brand';
import { useDisclosure } from '@/hooks/use-disclosure';
import { BrandLogo } from '@/components/brand-logo';
export function SiteHeader() {
  const menu = useDisclosure({
    lockScroll: true
  });
  return <header className="site-header">
    <Link className="wordmark brand-link" to="/" aria-label="Kalyra Statycs, inicio"><BrandLogo /></Link>
    <nav className="desktop-nav" aria-label="Navegación principal">{navigation.map(item => <NavLink key={item.to} to={item.to} end={item.to === '/'}>{item.label}</NavLink>)}</nav>
    <Link to="/contacto" className="header-contact">Contáctenos<ArrowUpRight size={16} /></Link>
    <button className="menu-toggle" {...menu.triggerProps} aria-label={menu.isOpen ? 'Cerrar menú' : 'Abrir menú'}>{menu.isOpen ? <X /> : <Menu />}</button>
    {menu.isOpen && <nav className="mobile-nav" {...menu.panelProps} aria-label="Navegación móvil">{navigation.map(item => <NavLink key={item.to} to={item.to} end={item.to === '/'}>{item.label}</NavLink>)}<Link to="/contacto">Contáctenos <ArrowUpRight size={18} /></Link></nav>}
  </header>;
}