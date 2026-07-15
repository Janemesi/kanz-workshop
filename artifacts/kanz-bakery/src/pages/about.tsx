import { motion } from 'framer-motion';
import { Header } from '@/components/header';
import { Footer } from '@/components/footer';
import { Heart, Award, Users, Clock } from 'lucide-react';

export default function About() {
  return (
    <div className="min-h-[100dvh] flex flex-col grain-texture">
      <Header />

      <main className="flex-1">
        {/* Hero */}
        <section className="bg-gradient-to-br from-primary/10 via-accent/5 to-background py-16 md:py-24">
          <div className="container mx-auto px-4 text-center">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
            >
              <h1 className="text-5xl md:text-6xl lg:text-7xl font-serif font-bold text-foreground mb-6">
                Our Story
              </h1>
              <p className="text-lg md:text-xl text-muted-foreground max-w-3xl mx-auto leading-relaxed">
                Where tradition meets passion, and every loaf tells a story of dedication, family, and love for the craft
              </p>
            </motion.div>
          </div>
        </section>

        {/* Story */}
        <section className="py-16 md:py-24">
          <div className="container mx-auto px-4">
            <div className="max-w-4xl mx-auto">
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                className="prose prose-lg max-w-none"
              >
                <div className="space-y-6 text-foreground/90 leading-relaxed">
                  <p className="text-xl font-serif text-foreground">
                    Founded over two decades ago, Kanz Bakery began as a small family operation with a simple mission: bring the warmth of fresh-baked bread to our community.
                  </p>
                  
                  <p>
                    What started in a modest kitchen has grown into a beloved neighborhood institution, but our commitment remains unchanged. Every morning before dawn, our bakers arrive to craft the day's offerings using time-honored techniques passed down through generations.
                  </p>

                  <p>
                    We believe bread is more than sustenance—it's connection. The crackle of a fresh crust, the aroma of sourdough rising, the soft give of a perfectly proofed pastry. These are the sensory memories that bind us to tradition and to each other.
                  </p>

                  <p>
                    Our ingredients are sourced with care. Local flour milled from heritage grains. Butter from nearby dairy farms. Seasonal fruits at their peak ripeness. We take the slow road, favoring natural fermentation and patient rising over shortcuts and additives.
                  </p>

                  <p className="text-lg font-medium text-primary">
                    At Kanz, every item is touched by human hands, shaped with intention, and baked with pride. This is craft, not commodity.
                  </p>
                </div>
              </motion.div>
            </div>
          </div>
        </section>

        {/* Values */}
        <section className="py-16 md:py-24 bg-muted/30">
          <div className="container mx-auto px-4">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="text-center mb-12"
            >
              <h2 className="text-4xl md:text-5xl font-serif font-bold text-foreground mb-4">
                Our Values
              </h2>
              <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
                The principles that guide everything we bake
              </p>
            </motion.div>

            <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8 max-w-6xl mx-auto">
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: 0.1 }}
                className="bg-card border border-card-border rounded-lg p-6 text-center"
              >
                <div className="inline-flex items-center justify-center w-14 h-14 bg-primary/10 rounded-full mb-4">
                  <Heart className="w-7 h-7 text-primary" />
                </div>
                <h3 className="text-xl font-serif font-semibold mb-3">Craft</h3>
                <p className="text-sm text-muted-foreground">
                  Every product is handmade with skill, patience, and attention to detail
                </p>
              </motion.div>

              <motion.div
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: 0.2 }}
                className="bg-card border border-card-border rounded-lg p-6 text-center"
              >
                <div className="inline-flex items-center justify-center w-14 h-14 bg-primary/10 rounded-full mb-4">
                  <Award className="w-7 h-7 text-primary" />
                </div>
                <h3 className="text-xl font-serif font-semibold mb-3">Quality</h3>
                <p className="text-sm text-muted-foreground">
                  We source the finest ingredients and never compromise on standards
                </p>
              </motion.div>

              <motion.div
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: 0.3 }}
                className="bg-card border border-card-border rounded-lg p-6 text-center"
              >
                <div className="inline-flex items-center justify-center w-14 h-14 bg-primary/10 rounded-full mb-4">
                  <Users className="w-7 h-7 text-primary" />
                </div>
                <h3 className="text-xl font-serif font-semibold mb-3">Community</h3>
                <p className="text-sm text-muted-foreground">
                  We're neighbors first, serving our community with warmth and care
                </p>
              </motion.div>

              <motion.div
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: 0.4 }}
                className="bg-card border border-card-border rounded-lg p-6 text-center"
              >
                <div className="inline-flex items-center justify-center w-14 h-14 bg-primary/10 rounded-full mb-4">
                  <Clock className="w-7 h-7 text-primary" />
                </div>
                <h3 className="text-xl font-serif font-semibold mb-3">Tradition</h3>
                <p className="text-sm text-muted-foreground">
                  Time-honored techniques refined over generations of bakers
                </p>
              </motion.div>
            </div>
          </div>
        </section>

        {/* Philosophy */}
        <section className="py-16 md:py-24">
          <div className="container mx-auto px-4">
            <div className="max-w-4xl mx-auto">
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                className="text-center mb-12"
              >
                <h2 className="text-4xl md:text-5xl font-serif font-bold text-foreground mb-6">
                  Our Philosophy
                </h2>
              </motion.div>

              <div className="grid md:grid-cols-2 gap-8">
                <motion.div
                  initial={{ opacity: 0, x: -20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  className="bg-card border border-card-border rounded-lg p-8"
                >
                  <h3 className="text-2xl font-serif font-semibold mb-4 text-primary">
                    Slow Food, Fast Life
                  </h3>
                  <p className="text-muted-foreground leading-relaxed">
                    In a world that rushes, we slow down. Natural fermentation takes days, not hours. Laminated dough requires patience. Good bread can't be hurried. We honor the pace that quality demands.
                  </p>
                </motion.div>

                <motion.div
                  initial={{ opacity: 0, x: 20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  className="bg-card border border-card-border rounded-lg p-8"
                >
                  <h3 className="text-2xl font-serif font-semibold mb-4 text-primary">
                    Local First
                  </h3>
                  <p className="text-muted-foreground leading-relaxed">
                    Our relationships with local farmers and suppliers run deep. We know where our flour is milled, which orchard our fruit comes from, and the names of the people behind our ingredients.
                  </p>
                </motion.div>

                <motion.div
                  initial={{ opacity: 0, x: -20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  className="bg-card border border-card-border rounded-lg p-8"
                >
                  <h3 className="text-2xl font-serif font-semibold mb-4 text-primary">
                    Waste Nothing
                  </h3>
                  <p className="text-muted-foreground leading-relaxed">
                    Day-old bread becomes bread pudding or croutons. Excess dough feeds our sourdough starters. We operate with respect for our resources and our planet.
                  </p>
                </motion.div>

                <motion.div
                  initial={{ opacity: 0, x: 20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  className="bg-card border border-card-border rounded-lg p-8"
                >
                  <h3 className="text-2xl font-serif font-semibold mb-4 text-primary">
                    Share the Craft
                  </h3>
                  <p className="text-muted-foreground leading-relaxed">
                    We host baking workshops, mentor young bakers, and share our knowledge freely. Great bread belongs to everyone, and we believe in passing the torch.
                  </p>
                </motion.div>
              </div>
            </div>
          </div>
        </section>

        {/* Team */}
        <section className="py-16 md:py-24 bg-gradient-to-br from-primary to-primary/80 text-primary-foreground">
          <div className="container mx-auto px-4 text-center">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
            >
              <h2 className="text-4xl md:text-5xl font-serif font-bold mb-6">
                Meet Our Team
              </h2>
              <p className="text-lg md:text-xl opacity-90 mb-8 max-w-3xl mx-auto leading-relaxed">
                Behind every loaf is a team of passionate bakers, decorators, and hospitality professionals who take pride in their craft. We're early risers, perfectionists, and believers in the power of good food to bring people together.
              </p>
              <p className="text-lg opacity-90 max-w-2xl mx-auto">
                Stop by any morning and you'll find us—flour-dusted, smiling, and ready to share what we've made.
              </p>
            </motion.div>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
}
