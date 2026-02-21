import React from 'react';
import { useWishlist } from '@/contexts/WishlistContext';
import { useCart } from '@/contexts/CartContext';
import { Link } from 'react-router-dom';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { X, ShoppingCart } from 'lucide-react';
import { toast } from 'sonner';

const Wishlist = () => {
  const { wishlist, removeFromWishlist } = useWishlist();
  const { addToCart } = useCart();

  const handleAddToCartFromWishlist = (product) => {
    addToCart(product);
    removeFromWishlist(product.id);
    toast.success(`${product.name} added to cart and removed from wishlist!`);
  };

  return (
    <div className="min-h-screen bg-background py-8">
      <div className="container mx-auto px-4">
        <h1 className="text-4xl font-bold text-foreground mb-8 text-center">Your Wishlist</h1>

        {wishlist.length === 0 ? (
          <div className="text-center text-muted-foreground text-lg">
            <p className="mb-4">Your wishlist is empty.</p>
            <Link to="/products">
              <Button className="bg-gradient-primary hover:opacity-90 transition-opacity">
                Browse Products
              </Button>
            </Link>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {wishlist.map((product) => (
              <Card key={product.id} className="overflow-hidden shadow-lg">
                <Link to={`/products/${product.id}`}>
                  <div className="aspect-square overflow-hidden bg-secondary/20">
                    <img 
                      src={product.image} 
                      alt={product.name}
                      className="w-full h-full object-cover hover:scale-110 transition-transform duration-300"
                    />
                  </div>
                </Link>
                <CardContent className="p-4">
                  <h3 className="font-semibold text-lg text-foreground mb-2">{product.name}</h3>
                  <p className="text-2xl font-bold text-primary mb-4">₹{product.price.toLocaleString()}</p>
                  <div className="flex gap-2">
                    <Button 
                      onClick={() => handleAddToCartFromWishlist(product)} 
                      className="flex-1 bg-gradient-primary hover:opacity-90 transition-opacity"
                    >
                      <ShoppingCart className="mr-2 h-4 w-4" />
                      Add to Cart
                    </Button>
                    <Button 
                      variant="outline" 
                      size="icon" 
                      onClick={() => removeFromWishlist(product.id)}
                      className="border-destructive text-destructive hover:bg-destructive/10"
                    >
                      <X className="h-4 w-4" />
                    </Button>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};

export default Wishlist;
