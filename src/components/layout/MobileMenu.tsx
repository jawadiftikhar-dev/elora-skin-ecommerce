import { Link } from 'react-router-dom';
import { ArrowRight, Heart, Search, ShoppingBag, User } from 'lucide-react';
import { Drawer } from '../ui/Overlay';
import { useUIStore } from '../../stores/useUIStore';
import { useCatalogStore } from '../../stores/useCatalogStore';
import { useShopStore } from '../../stores/useShopStore';
import { useAccountStore } from '../../stores/useAccountStore';
import { NewsletterForm } from '../ui/NewsletterForm';
import { Logo } from '../navigation/Logo';

export const MobileMenu = () => {
  const open = useUIStore((state) => state.menuOpen);
  const setOpen = useUIStore((state) => state.setMenuOpen);
  const openSearch = useUIStore((state) => state.openSearch);
  const openCart = useUIStore((state) => state.openCart);
  const categories = useCatalogStore((state) => state.categories);
  const brands = useCatalogStore((state) => state.brands);
  const session = useAccountStore((state) => state.session);
  const wishlistCount = useShopStore((state) => state.wishlist.length);
  const cartCount = useShopStore((state) => state.cart.reduce((sum, item) => sum + item.quantity, 0));
  const close = () => setOpen(false);

  return (
    <Drawer open={open} onClose={close} title="Menu" side="left" width="wide">
      <div className="mobile-menu">
        <Logo />
        <nav className="mobile-menu__primary" aria-label="Mobile primary navigation">
          <Link to="/shop" onClick={close}><span>01</span> Shop all <ArrowRight size={16} /></Link>
          {categories.map((category, index) => (
            <Link key={category.slug} to={`/category/${category.slug}`} onClick={close}>
              <span>{String(index + 2).padStart(2, '0')}</span> {category.name} <ArrowRight size={16} />
            </Link>
          ))}
          <Link to="/skincare-guides" onClick={close}><span>07</span> Skin Studies <ArrowRight size={16} /></Link>
          <Link to="/brands" onClick={close}><span>08</span> The Houses <ArrowRight size={16} /></Link>
          <Link to="/collections" onClick={close}><span>09</span> Collections <ArrowRight size={16} /></Link>
          <Link to="/about" onClick={close}><span>10</span> About Glowvia <ArrowRight size={16} /></Link>
        </nav>

        <div className="mobile-menu__utilities">
          <button type="button" onClick={() => { close(); openSearch(); }}>
            <Search size={17} /> Search the catalogue
          </button>
          <Link to={session ? '/account' : '/login'} onClick={close}>
            <User size={17} /> {session ? `Hello, ${session.name.split(' ')[0]}` : 'Sign in to your account'}
          </Link>
          <Link to="/wishlist" onClick={close}>
            <Heart size={17} /> Wishlist {wishlistCount > 0 && <span className="count-badge count-badge--inline">{wishlistCount}</span>}
          </Link>
          <button type="button" onClick={() => { close(); openCart(); }}>
            <ShoppingBag size={17} /> Shopping bag {cartCount > 0 && <span className="count-badge count-badge--inline">{cartCount}</span>}
          </button>
        </div>

        <div className="mobile-menu__houses">
          <p className="eyebrow">The six houses</p>
          {brands.map((brand) => (
            <Link key={brand.slug} to={`/brands/${brand.slug}`} onClick={close}>
              {brand.name} <span>{brand.number}</span>
            </Link>
          ))}
        </div>

        <div className="mobile-menu__newsletter">
          <p className="eyebrow">Notes from the studio</p>
          <NewsletterForm />
        </div>

        <div className="mobile-menu__footer">
          <Link to="/contact" onClick={close}>Contact</Link>
          <Link to="/faqs" onClick={close}>FAQs</Link>
          <Link to="/order-tracking" onClick={close}>Track an order</Link>
          <Link to="/free-ecommerce-website-template" onClick={close}>Free template download</Link>
          <Link to="/admin" onClick={close}>Admin demo</Link>
        </div>
      </div>
    </Drawer>
  );
};
