import { images, brand } from '@/data/brand';

export function BrandLogo() {
  return <span className="brand-logo"><span className="brand-emblem" aria-hidden="true"><img src={images.logo} alt="" width={64} height={64} /></span><span className="brand-original-name">{brand}</span></span>;
}
