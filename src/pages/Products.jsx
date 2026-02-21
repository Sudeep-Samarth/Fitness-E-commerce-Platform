import { Link } from 'react-router-dom';
import { useState } from 'react';
import { ShoppingCart } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardFooter } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { products } from '@/data/products';
import { useCart } from '@/contexts/CartContext';
import { toast } from 'sonner';
import { Tabs, TabsList, TabsTrigger } from '@/components/ui/tabs';

const Products = () => {
  const { addToCart, cart } = useCart();
  const [selectedCategory, setSelectedCategory] = useState('All');

  console.log("🛒 Current cart in Products:", cart);

  const categories = ['All', ...Array.from(new Set(products.map(p => p.category)))];

  const filteredProducts = selectedCategory === 'All' 
    ? products 
    : products.filter(p => p.category === selectedCategory);

  const handleAddToCart = (e, product) => {
    e.preventDefault();
    e.stopPropagation();
    
    console.log("🎯 Add to cart clicked for:", product);
    
    const cartItem = {
      id: product.id,
      name: product.name,
      price: product.price,
      image: product.image,
    };
    
    console.log("📦 Cart item to add:", cartItem);
    
    addToCart(cartItem);
    toast.success(`${product.name} added to cart!`);
  };

  return (
    <div className="min-h-screen bg-background py-8">
      <div className="container mx-auto px-4">
        <div className="text-center mb-8">
          <h1 className="text-4xl font-bold text-foreground mb-4">Our Products</h1>
          <p className="text-lg text-muted-foreground">Premium fitness equipment and supplements</p>
        </div>

        <div className="mb-8 flex justify-center">
          <Tabs value={selectedCategory} onValueChange={setSelectedCategory} className="w-full max-w-2xl">
            <TabsList className="grid w-full grid-cols-4">
              {categories.map((category) => (
                <TabsTrigger key={category} value={category}>
                  {category}
                </TabsTrigger>
              ))}
            </TabsList>
          </Tabs>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
          {filteredProducts.map((product, index) => (
            <Card 
              key={product.id}
              className="overflow-hidden hover:shadow-card transition-all duration-300 hover:-translate-y-1 animate-fade-in"
              style={{ animationDelay: `${index * 0.05}s` }}
            >
              <Link to={`/products/${product.id}`} className="block">
                <div className="aspect-square overflow-hidden bg-secondary/20">
                  <img 
                    src={product.image} 
                    alt={product.name}
                    className="w-full h-full object-cover hover:scale-110 transition-transform duration-300"
                  />
                </div>
                <CardContent className="p-4">
                  <Badge className="mb-2 bg-accent text-accent-foreground">{product.category}</Badge>
                  <h3 className="font-semibold text-lg text-foreground mb-2">{product.name}</h3>
                  <p className="text-sm text-muted-foreground mb-3">{product.description}</p>
                  <div className="text-2xl font-bold text-primary">₹{product.price.toLocaleString()}</div>
                </CardContent>
              </Link>
              <CardFooter className="p-4 pt-0">
                <Button 
                  onClick={(e) => handleAddToCart(e, product)} 
                  className="w-full bg-gradient-primary hover:opacity-90 transition-opacity"
                >
                  <ShoppingCart className="mr-2 h-4 w-4" />
                  Add to Cart
                </Button>
              </CardFooter>
            </Card>
          ))}
        </div>
      </div>
    </div>
  );
};

export default Products;