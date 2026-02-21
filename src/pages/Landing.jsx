
import { Link } from 'react-router-dom';
import { ShoppingBag, Calculator, Apple, MapPin, Dumbbell, Heart, Zap } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import heroImage from '@/assets/hero-fitness.jpg';
import productsImage from '@/assets/products-hero.jpg';
import gymImage from '@/assets/gym-feature.jpg';

const Landing = () => {
  const features = [
    {
      icon: ShoppingBag,
      title: 'Premium Fitness Products',
      description: 'Shop from our curated collection of high-quality gym equipment, supplements, and fitness accessories.',
      link: '/products'
    },
    {
      icon: Calculator,
      title: 'Health Calculators',
      description: 'Calculate your BMI and daily calorie needs with our easy-to-use calculators for better fitness planning.',
      link: '/calculator'
    },
    {
      icon: Apple,
      title: 'Personalized Diet Plans',
      description: 'Get AI-powered diet recommendations tailored to your fitness goals and lifestyle preferences.',
      link: '/diet'
    },
    {
      icon: MapPin,
      title: 'Find Nearby Gyms',
      description: 'Discover gyms and fitness centers near you with our interactive map feature.',
      link: '/gyms'
    }
  ];

  const stats = [
    { icon: Dumbbell, value: '500+', label: 'Premium Products' },
    { icon: Heart, value: '10k+', label: 'Happy Customers' },
    { icon: Zap, value: '24/7', label: 'Support Available' }
  ];

  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="relative overflow-hidden bg-gradient-hero py-20 md:py-32">
        <div className="container mx-auto px-4">
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <div className="space-y-6 animate-fade-in">
              <h1 className="text-4xl md:text-6xl font-bold text-foreground leading-tight">
                Transform Your Fitness Journey
              </h1>
              <p className="text-lg md:text-xl text-muted-foreground">
                Your one-stop destination for premium fitness products, personalized diet plans, 
                health calculators, and gym discovery. Start your transformation today!
              </p>
              <div className="flex flex-wrap gap-4">
                <Link to="/auth">
                  <Button size="lg" className="bg-primary hover:bg-primary/90 text-primary-foreground shadow-card">
                    Shop Now
                  </Button>
                </Link>
                <Link to="/auth">
                  <Button size="lg" variant="outline" className="border-primary text-primary hover:bg-primary/10">
                    Try Calculator
                  </Button>
                </Link>
              </div>
            </div>
            <div className="relative animate-float">
              <img 
                src={heroImage} 
                alt="Fitness Equipment" 
                className="rounded-2xl shadow-card w-full"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-12 bg-card border-y border-border">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {stats.map((stat, index) => (
              <div key={index} className="flex items-center justify-center gap-4 animate-fade-in" style={{ animationDelay: `${index * 0.1}s` }}>
                <stat.icon className="h-12 w-12 text-primary" />
                <div>
                  <div className="text-3xl font-bold text-foreground">{stat.value}</div>
                  <div className="text-muted-foreground">{stat.label}</div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-20 bg-background">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4">
              Everything You Need for Your Fitness Goals
            </h2>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
              Explore our comprehensive platform designed to support every aspect of your fitness journey
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {features.map((feature, index) => (
              <Link key={index} to="/auth" className="group">
                <Card className="h-full transition-all duration-300 hover:shadow-card hover:-translate-y-1 border-2 hover:border-primary/50 animate-fade-in" style={{ animationDelay: `${index * 0.1}s` }}>
                  <CardContent className="p-6 space-y-4">
                    <div className="h-12 w-12 rounded-lg bg-gradient-primary flex items-center justify-center group-hover:scale-110 transition-transform">
                      <feature.icon className="h-6 w-6 text-white" />
                    </div>
                    <h3 className="text-xl font-semibold text-foreground">
                      {feature.title}
                    </h3>
                    <p className="text-muted-foreground">
                      {feature.description}
                    </p>
                  </CardContent>
                </Card>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Product Showcase */}
      <section className="py-20 bg-secondary/20">
        <div className="container mx-auto px-4">
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <div className="order-2 md:order-1">
              <img 
                src={productsImage} 
                alt="Fitness Products" 
                className="rounded-2xl shadow-card w-full"
              />
            </div>
            <div className="space-y-6 order-1 md:order-2">
              <h2 className="text-3xl md:text-4xl font-bold text-foreground">
                Premium Quality Products
              </h2>
              <p className="text-lg text-muted-foreground">
                Browse through our extensive collection of fitness equipment, supplements, and accessories. 
                From dumbbells to yoga mats, protein powders to resistance bands - we have everything you need 
                to achieve your fitness goals.
              </p>
              <Link to="/auth">
                <Button size="lg" className="bg-primary hover:bg-primary/90">
                  Browse Products
                </Button>
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Gym Finder Section */}
      <section className="py-20 bg-background">
        <div className="container mx-auto px-4">
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <div className="space-y-6">
              <h2 className="text-3xl md:text-4xl font-bold text-foreground">
                Find Gyms Near You
              </h2>
              <p className="text-lg text-muted-foreground">
                Discover the best gyms and fitness centers in your area. Our interactive map helps you 
                find the perfect workout spot based on your location, preferences, and fitness goals.
              </p>
              <Link to="/auth">
                <Button size="lg" className="bg-accent hover:bg-accent/90">
                  Explore Gyms
                </Button>
              </Link>
            </div>
            <div>
              <img 
                src={gymImage} 
                alt="Modern Gym" 
                className="rounded-2xl shadow-card w-full"
              />
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-gradient-primary">
        <div className="container mx-auto px-4 text-center">
          <h2 className="text-3xl md:text-4xl font-bold text-white mb-6">
            Ready to Start Your Fitness Journey?
          </h2>
          <p className="text-lg text-white/90 mb-8 max-w-2xl mx-auto">
            Join thousands of fitness enthusiasts who trust New Gen Fitness for their health and wellness needs.
          </p>
          <Link to="/auth">
            <Button size="lg" variant="secondary" className="shadow-lg">
              Get Started Today
            </Button>
          </Link>
        </div>
      </section>
    </div>
  );
};

export default Landing;
