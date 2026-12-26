import { Link } from 'react-router';
import { images } from '@/data/brand';

export function ProductGallery() {
  return <section id="universo" className="product-gallery section-rail"><p className="eyebrow">GALERÍA / EL UNIVERSO KALYRA</p><h2>Diseños con carácter.</h2><p className="gallery-note">Referencias visuales de ropa y joyería. Consulta las piezas disponibles, materiales y opciones de personalización por los canales externos; las imágenes no confirman existencias.</p><div className="gallery-grid"><figure><Link to="/ropa"><img src={images.clothing} alt="Inspiración de camiseta negra con estampado ornamental y accesorios rockeros" loading="lazy"/><figcaption><span>01 / ROPA PERSONALIZADA</span><h3>Tu historia en negro.</h3><p>Explora símbolos, mensajes y estampados →</p></figcaption></Link></figure><figure><Link to="/joyeria"><img src={images.jewelry} alt="Inspiración de colgante con piedra roja, anillos y cadenas ornamentales" loading="lazy"/><figcaption><span>02 / JOYERÍA</span><h3>Detalles con intención.</h3><p>Explora colgantes, anillos y cadenas →</p></figcaption></Link></figure></div></section>;
}
