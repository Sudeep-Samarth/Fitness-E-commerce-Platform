import React, { useState, useEffect } from 'react';
import { useParams } from 'react-router-dom';
import { products } from '@/data/products';
import { Button } from '@/components/ui/button';
import { ShoppingCart, Star, Heart } from 'lucide-react';
import { toast } from 'sonner';
import { useCart } from '@/contexts/CartContext';
import { useWishlist } from '@/contexts/WishlistContext';
import { Textarea } from '@/components/ui/textarea';
import { Label } from '@/components/ui/label';

const ProductDetail = () => {
  const { id } = useParams();
  const { addToCart } = useCart();
  const { addToWishlist } = useWishlist();
  const [product, setProduct] = useState(null);
  const [rating, setRating] = useState(0);
  const [comment, setComment] = useState('');
  const [reviews, setReviews] = useState([]); // Mock reviews

  useEffect(() => {
    const foundProduct = products.find(p => p.id === id);
    if (foundProduct) {
      setProduct(foundProduct);
      // In a real app, fetch reviews for this product from a backend
      // For now, mock some reviews
      setReviews([
        { id: 1, user: 'Alice', rating: 5, comment: 'Amazing product, highly recommend!', date: '2023-10-26' },
        { id: 2, user: 'Bob', rating: 4, comment: 'Good quality, but a bit pricey.', date: '2023-10-20' },
      ]);
    } else {
      // Handle product not found, e.g., redirect to 404
      console.error('Product not found');
    }
  }, [id]);

  const handleAddToCart = () => {
    if (product) {
      addToCart({
        id: product.id,
        name: product.name,
        price: product.price,
        image: product.image,
      });
      toast.success(`${product.name} added to cart!`);
    }
  };

  const handleSubmitReview = (e) => {
    e.preventDefault();
    if (rating === 0 || comment.trim() === '') {
      toast.error('Please provide a rating and a comment.');
      return;
    }
    // In a real app, send this to a backend
    const newReview = {
      id: reviews.length + 1,
      user: 'Current User', // Replace with actual user
      rating,
      comment,
      date: new Date().toISOString().split('T')[0],
    };
    setReviews([newReview, ...reviews]);
    setRating(0);
    setComment('');
    toast.success('Review submitted successfully!');
  };

  if (!product) {
    return <div className="container mx-auto px-4 py-8 text-center">Loading product...</div>;
  }

  return (
    <div className="min-h-screen bg-background py-8">
      <div className="container mx-auto px-4">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          <div className="lg:col-span-1">
            <img src={product.image} alt={product.name} className="w-full h-auto object-cover rounded-lg shadow-lg" />
          </div>
          <div className="lg:col-span-1">
            <h1 className="text-4xl font-bold text-foreground mb-4">{product.name}</h1>
            <p className="text-lg text-muted-foreground mb-4">{product.description}</p>
            <div className="text-3xl font-bold text-primary mb-6">₹{product.price.toLocaleString()}</div>
            <Button 
              onClick={handleAddToCart} 
              className="w-full bg-gradient-primary hover:opacity-90 transition-opacity py-3 text-lg"
            >
              <ShoppingCart className="mr-3 h-5 w-5" />
              Add to Cart
            </Button>
            <Button 
              onClick={() => product && addToWishlist(product)} 
              variant="outline" 
              className="w-full mt-2 py-3 text-lg border-primary text-primary hover:bg-primary/10"
            >
              <Heart className="mr-3 h-5 w-5" />
              Add to Wishlist
            </Button>
          </div>
        </div>

        <div className="mt-12">
          <h2 className="text-3xl font-bold text-foreground mb-6">Customer Reviews</h2>

          {/* Review Submission Form */}
          <div className="bg-card p-6 rounded-lg shadow-md mb-8">
            <h3 className="text-xl font-semibold text-foreground mb-4">Write a Review</h3>
            <form onSubmit={handleSubmitReview}>
              <div className="mb-4">
                <Label htmlFor="rating" className="block text-sm font-medium text-foreground mb-2">Your Rating</Label>
                <div className="flex items-center gap-1">
                  {[1, 2, 3, 4, 5].map((star) => (
                    <Star
                      key={star}
                      className={`cursor-pointer ${star <= rating ? 'text-yellow-400' : 'text-gray-300'}`}
                      onClick={() => setRating(star)}
                      size={24}
                      fill={star <= rating ? 'currentColor' : 'none'}
                    />
                  ))}
                </div>
              </div>
              <div className="mb-4">
                <Label htmlFor="comment" className="block text-sm font-medium text-foreground mb-2">Your Comment</Label>
                <Textarea
                  id="comment"
                  value={comment}
                  onChange={(e) => setComment(e.target.value)}
                  placeholder="Share your thoughts on this product..."
                  rows={4}
                  className="w-full p-3 border rounded-md bg-background text-foreground focus:ring-primary focus:border-primary"
                />
              </div>
              <Button type="submit" className="bg-primary text-primary-foreground hover:bg-primary/90">
                Submit Review
              </Button>
            </form>
          </div>

          {/* Display Existing Reviews */}
          <div className="space-y-6">
            {reviews.length === 0 ? (
              <p className="text-muted-foreground">No reviews yet. Be the first to review this product!</p>
            ) : (
              reviews.map((review) => (
                <div key={review.id} className="bg-card p-6 rounded-lg shadow-md">
                  <div className="flex items-center mb-2">
                    <div className="flex items-center gap-1 mr-4">
                      {[1, 2, 3, 4, 5].map((star) => (
                        <Star
                          key={star}
                          className={`${star <= review.rating ? 'text-yellow-400' : 'text-gray-300'}`}
                          size={18}
                          fill={star <= review.rating ? 'currentColor' : 'none'}
                        />
                      ))}
                    </div>
                    <p className="text-sm text-muted-foreground">by {review.user} on {review.date}</p>
                  </div>
                  <p className="text-foreground leading-relaxed">{review.comment}</p>
                </div>
              ))
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default ProductDetail;
