
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { ShoppingCart, User, Dumbbell, Heart } from 'lucide-react';
import { useAuth } from '@/contexts/auth-context';
import { useCart } from '@/contexts/CartContext';
import { useWishlist } from '@/contexts/WishlistContext';
import { Button } from './ui/button';

const Navbar = () => {
  const location = useLocation();
  const navigate = useNavigate();
  const { user, logout } = useAuth();
  const { cart } = useCart();
  const { wishlist } = useWishlist();

  const navItems = [
    { name: 'Products', path: '/products' },
    { name: 'Calculator', path: '/calculator' },
    { name: 'Diet Recommendation', path: '/diet' },
    { name: 'Wishlist', path: '/wishlist' },
    { name: 'Order History', path: '/orders' },
  ];

  const isActive = (path) => location.pathname === path;

  return (
    <nav className="sticky top-0 z-50 w-full border-b border-border bg-card/80 backdrop-blur-lg">
      <div className="container mx-auto px-4">
        <div className="flex h-16 items-center justify-between">
          <Link to="/" className="flex items-center gap-2 text-xl font-bold text-primary hover:opacity-80 transition-opacity">
            <Dumbbell className="h-6 w-6" />
            <span className="bg-gradient-primary bg-clip-text text-transparent">NewGen Fitness</span>
          </Link>

          {user && (
            <div className="hidden md:flex items-center gap-1">
              {navItems.map((item) => (
                <Link
                  key={item.path}
                  to={item.path}
                  className={`px-4 py-2 rounded-lg transition-all duration-200 ${
                    isActive(item.path)
                      ? 'bg-primary text-primary-foreground font-medium'
                      : 'text-foreground hover:bg-secondary/50'
                  }`}
                >
                  {item.name}
                </Link>
              ))}
            </div>
          )}

          <div className="flex items-center gap-3">
            {user && (
              <Link to="/wishlist" className="relative">
                <Button variant="ghost" size="icon" className="hover:bg-secondary/50">
                  <Heart className="h-5 w-5" />
                  {wishlist.length > 0 && (
                    <span className="absolute -top-1 -right-1 bg-primary text-primary-foreground text-xs rounded-full h-5 w-5 flex items-center justify-center font-medium">
                      {wishlist.length}
                    </span>
                  )}
                </Button>
              </Link>
            )}
            {user && (
              <Link to="/cart" className="relative">
                <Button variant="ghost" size="icon" className="hover:bg-secondary/50">
                  <ShoppingCart className="h-5 w-5" />
                  {cart.length > 0 && (
                    <span className="absolute -top-1 -right-1 bg-primary text-primary-foreground text-xs rounded-full h-5 w-5 flex items-center justify-center font-medium">
                      {cart.length}
                    </span>
                  )}
                </Button>
              </Link>
            )}

            {user ? (
              <div className="flex items-center gap-2">
                <Link to="/profile">
                  <Button variant="ghost" size="icon" className="hover:bg-secondary/50">
                    <User className="h-5 w-5" />
                  </Button>
                </Link>
                <Button onClick={() => logout(navigate)} variant="outline" size="sm" className="hidden sm:flex">
                  Logout
                </Button>
              </div>
            ) : (
              <Link to="/auth">
                <Button className="bg-gradient-primary hover:opacity-90 transition-opacity">
                  Sign In
                </Button>
              </Link>
            )}
          </div>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
