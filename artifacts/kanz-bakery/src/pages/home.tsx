import { motion } from 'framer-motion';
import { Link } from 'wouter';
import { ArrowRight, Award, Users, Heart } from 'lucide-react';
import { useListFeaturedItems, useGetMenuStats } from '@workspace/api-client-react';
import { MenuItemCard } from '@/components/menu-item-card';
import { Header } from '@/components/header';
import { Footer } from '@/components/footer';
import breadImage from '@assets/generated_images/bread-sourdough.jpg';

export default function Home() {
  const { data: featuredItems, isLoading: loadingFeatured } = useListFeaturedItems();
  const { data: stats, isLoading: loadingStats } = useGetMenuStats();

  return (
    <div className="min-h-[100dvh] flex flex-col grain-texture">
      <Header />

      <main className="flex-1">
        {/* Hero Section */}
        <section className="relative overflow-hidden bg-gradient-to-br from-primary/5 via-accent/5 to-background">
          <div className="container mx-auto px-4 py-16 md:py-24 lg:py-32">
            <div className="grid lg:grid-cols-2 gap-12 items-center">
              <motion.div
                initial={{ opacity: 0, x: -30 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.8 }}
              >
                <h1 className="text-5xl md:text-6xl lg:text-7xl font-serif font-bold text-foreground mb-6 leading-tight">
                  Baked Fresh,
                  <br />
                  <span className="text-primary">With Love</span>
                </h1>
                <p className="text-lg md:text-xl text-muted-foreground mb-8 leading-relaxed">
                  Artisan breads, handcrafted pastries, and celebration cakes made from the finest ingredients. Every morning brings a new batch of warmth and flavor.
                </p>
                <div className="flex flex-col sm:flex-row gap-4">
                  <Link
                    href="/menu"
                    className="inline-flex items-center justify-center gap-2 px-8 py-4 bg-primary text-primary-foreground font-semibold rounded-lg hover:bg-primary/90 transition-all shadow-md hover:shadow-lg"
                    data-testid="button-hero-menu"
                  >
                    Browse Menu
                    <ArrowRight className="w-5 h-5" />
                  </Link>
                  <Link
                    href="/order"
                    className="inline-flex items-center justify-center gap-2 px-8 py-4 bg-card border-2 border-primary text-primary font-semibold rounded-lg hover:bg-primary/5 transition-all"
                    data-testid="button-hero-order"
                  >
                    Place an Order
                  </Link>
                </div>
              </motion.div>

              <motion.div
                initial={{ opacity: 0, x: 30 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.8, delay: 0.2 }}
                className="relative"
              >
                <div className="relative rounded-2xl overflow-hidden shadow-2xl aspect-[4/3]">
                  <img
                    src={breadImage}
                    alt="Fresh artisan bread"
                    className="w-full h-full object-cover"
                  />
                </div>
                <div className="absolute -bottom-6 -left-6 bg-accent text-accent-foreground px-6 py-4 rounded-lg shadow-lg">
                  <div className="text-3xl font-serif font-bold">20+</div>
                  <div className="text-sm font-medium">Years of Excellence</div>
                </div>
              </motion.div>
            </div>
          </div>
        </section>

        {/* Stats Section */}
        {!loadingStats && stats && (
          <section className="bg-primary text-primary-foreground py-12">
            <div className="container mx-auto px-4">
              <div className="grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: 0.1 }}
                >
                  <div className="text-4xl font-serif font-bold mb-2" data-testid="text-stat-items">
                    {stats.totalItems}+
                  </div>
                  <div className="text-sm font-medium opacity-90">Menu Items</div>
                </motion.div>
                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: 0.2 }}
                >
                  <div className="text-4xl font-serif font-bold mb-2" data-testid="text-stat-categories">
                    {stats.totalCategories}
                  </div>
                  <div className="text-sm font-medium opacity-90">Categories</div>
                </motion.div>
                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: 0.3 }}
                >
                  <div className="text-4xl font-serif font-bold mb-2" data-testid="text-stat-rating">
                    {stats.averageRating ? stats.averageRating.toFixed(1) : '5.0'}
                  </div>
                  <div className="text-sm font-medium opacity-90">Average Rating</div>
                </motion.div>
                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: 0.4 }}
                >
                  <div className="text-4xl font-serif font-bold mb-2" data-testid="text-stat-reviews">
                    {stats.totalRatings}+
                  </div>
                  <div className="text-sm font-medium opacity-90">Happy Reviews</div>
                </motion.div>
              </div>
            </div>
          </section>
        )}

        {/* Featured Items */}
        <section className="py-16 md:py-24">
          <div className="container mx-auto px-4">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="text-center mb-12"
            >
              <h2 className="text-4xl md:text-5xl font-serif font-bold text-foreground mb-4">
                Customer Favorites
              </h2>
              <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
                Our most loved creations, crafted daily with passion and premium ingredients
              </p>
            </motion.div>

            {loadingFeatured ? (
              <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
                {[1, 2, 3].map((i) => (
                  <div key={i} className="bg-card border border-card-border rounded-lg overflow-hidden animate-pulse">
                    <div className="aspect-[4/3] bg-muted" />
                    <div className="p-4 space-y-3">
                      <div className="h-6 bg-muted rounded w-3/4" />
                      <div className="h-4 bg-muted rounded w-full" />
                      <div className="h-4 bg-muted rounded w-1/2" />
                    </div>
                  </div>
                ))}
              </div>
            ) : featuredItems && featuredItems.length > 0 ? (
              <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
                {featuredItems.slice(0, 6).map((item, index) => (
                  <MenuItemCard key={item.id} item={item} delay={index * 0.1} />
                ))}
              </div>
            ) : (
              <div className="text-center py-12 text-muted-foreground">
                No featured items available at the moment.
              </div>
            )}

            <div className="text-center mt-12">
              <Link
                href="/menu"
                className="inline-flex items-center gap-2 px-8 py-3 bg-primary text-primary-foreground font-semibold rounded-lg hover:bg-primary/90 transition-all"
                data-testid="button-view-full-menu"
              >
                View Full Menu
                <ArrowRight className="w-5 h-5" />
              </Link>
            </div>
          </div>
        </section>

        {/* Values Section */}
        <section className="py-16 md:py-24 bg-muted/30">
          <div className="container mx-auto px-4">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="text-center mb-12"
            >
              <h2 className="text-4xl md:text-5xl font-serif font-bold text-foreground mb-4">
                Why Choose Kanz
              </h2>
            </motion.div>

            <div className="grid md:grid-cols-3 gap-8">
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: 0.1 }}
                className="text-center"
              >
                <div className="inline-flex items-center justify-center w-16 h-16 bg-primary/10 rounded-full mb-4">
                  <Award className="w-8 h-8 text-primary" />
                </div>
                <h3 className="text-xl font-serif font-semibold mb-3">Award-Winning</h3>
                <p className="text-muted-foreground">
                  Recognized for excellence in artisan baking and commitment to quality craftsmanship
                </p>
              </motion.div>

              <motion.div
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: 0.2 }}
                className="text-center"
              >
                <div className="inline-flex items-center justify-center w-16 h-16 bg-primary/10 rounded-full mb-4">
                  <Heart className="w-8 h-8 text-primary" />
                </div>
                <h3 className="text-xl font-serif font-semibold mb-3">Made with Love</h3>
                <p className="text-muted-foreground">
                  Every item is handcrafted with care, using traditional techniques passed down through generations
                </p>
              </motion.div>

              <motion.div
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: 0.3 }}
                className="text-center"
              >
                <div className="inline-flex items-center justify-center w-16 h-16 bg-primary/10 rounded-full mb-4">
                  <Users className="w-8 h-8 text-primary" />
                </div>
                <h3 className="text-xl font-serif font-semibold mb-3">Community First</h3>
                <p className="text-muted-foreground">
                  A family-rooted bakery serving our neighbors with warmth and genuine hospitality
                </p>
              </motion.div>
            </div>
          </div>
        </section>

        {/* CTA Section */}
        <section className="py-16 md:py-24 bg-gradient-to-br from-primary to-primary/80 text-primary-foreground">
          <div className="container mx-auto px-4 text-center">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
            >
              <h2 className="text-4xl md:text-5xl font-serif font-bold mb-6">
                Ready to Order?
              </h2>
              <p className="text-lg md:text-xl opacity-90 mb-8 max-w-2xl mx-auto">
                Whether it's a bulk order for your office or catering for your special event, we've got you covered
              </p>
              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <Link
                  href="/order"
                  className="inline-flex items-center justify-center gap-2 px-8 py-4 bg-background text-foreground font-semibold rounded-lg hover:bg-background/90 transition-all shadow-lg"
                  data-testid="button-cta-order"
                >
                  Place an Order
                  <ArrowRight className="w-5 h-5" />
                </Link>
                <Link
                  href="/about"
                  className="inline-flex items-center justify-center gap-2 px-8 py-4 bg-transparent border-2 border-primary-foreground text-primary-foreground font-semibold rounded-lg hover:bg-primary-foreground/10 transition-all"
                  data-testid="button-cta-about"
                >
                  Learn Our Story
                </Link>
              </div>
            </motion.div>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
}
