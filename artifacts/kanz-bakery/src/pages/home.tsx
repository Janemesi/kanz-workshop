import { motion } from 'framer-motion';
import { Link } from 'wouter';
import { ArrowRight, Award, Users, Heart } from 'lucide-react';
import { useTranslation } from 'react-i18next';
import { useListFeaturedItems, useGetMenuStats } from '@workspace/api-client-react';
import { MenuItemCard } from '@/components/menu-item-card';
import { Header } from '@/components/header';
import { Footer } from '@/components/footer';
import breadImage from '@assets/generated_images/bread-sourdough.jpg';

export default function Home() {
  const { t } = useTranslation();
  const { data: featuredItems, isLoading: loadingFeatured } = useListFeaturedItems();
  const { data: stats, isLoading: loadingStats } = useGetMenuStats();

  return (
    <div className="min-h-[100dvh] flex flex-col grain-texture overflow-x-hidden">
      <Header />

      <main className="flex-1">
        {/* Hero Section */}
        <section className="relative overflow-hidden bg-gradient-to-br from-primary/5 via-accent/5 to-background">
          <div className="container mx-auto px-4 py-12 md:py-24 lg:py-32">
            <div className="grid lg:grid-cols-2 gap-8 md:gap-12 items-center">
              <motion.div
                initial={{ opacity: 0, x: -30 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.8 }}
              >
                <h1 className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-serif font-bold text-foreground mb-5 md:mb-6 leading-tight">
                  {t('hero.title1')}
                  <br />
                  <span className="text-primary">{t('hero.title2')}</span>
                </h1>
                <p className="text-base sm:text-lg md:text-xl text-muted-foreground mb-7 md:mb-8 leading-relaxed">
                  {t('hero.description')}
                </p>
                <div className="flex flex-col sm:flex-row gap-3 sm:gap-4">
                  <Link
                    href="/menu"
                    className="inline-flex items-center justify-center gap-2 px-6 sm:px-8 py-3.5 sm:py-4 bg-primary text-primary-foreground font-semibold rounded-lg hover:bg-primary/90 transition-all shadow-md hover:shadow-lg text-sm sm:text-base"
                    data-testid="button-hero-menu"
                  >
                    {t('hero.browseMenu')}
                    <ArrowRight className="w-4 h-4 sm:w-5 sm:h-5" />
                  </Link>
                  <Link
                    href="/order"
                    className="inline-flex items-center justify-center gap-2 px-6 sm:px-8 py-3.5 sm:py-4 bg-card border-2 border-primary text-primary font-semibold rounded-lg hover:bg-primary/5 transition-all text-sm sm:text-base"
                    data-testid="button-hero-order"
                  >
                    {t('hero.placeOrder')}
                  </Link>
                </div>
              </motion.div>

              <motion.div
                initial={{ opacity: 0, x: 30 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.8, delay: 0.2 }}
                className="relative mt-8 lg:mt-0"
              >
                <div className="relative rounded-2xl overflow-hidden shadow-2xl aspect-[4/3]">
                  <img
                    src={breadImage}
                    alt={t('hero.imageAlt')}
                    className="w-full h-full object-cover"
                  />
                </div>
                {/* Badge — tucked inside the card on xs, floated on sm+ */}
                <div className="absolute bottom-3 left-3 sm:-bottom-6 sm:-left-6 bg-accent text-accent-foreground px-4 sm:px-6 py-2.5 sm:py-4 rounded-lg shadow-lg">
                  <div className="text-2xl sm:text-3xl font-serif font-bold">20+</div>
                  <div className="text-xs sm:text-sm font-medium">{t('hero.yearsOfExcellence')}</div>
                </div>
              </motion.div>
            </div>
          </div>
        </section>

        {/* Stats Section */}
        {!loadingStats && stats && (
          <section className="bg-primary text-primary-foreground py-10 sm:py-12">
            <div className="container mx-auto px-4">
              <div className="grid grid-cols-2 md:grid-cols-4 gap-6 sm:gap-8 text-center">
                {[
                  { value: `${stats.totalItems}+`, label: t('stats.menuItems'), testid: 'text-stat-items', delay: 0.1 },
                  { value: stats.totalCategories, label: t('stats.categories'), testid: 'text-stat-categories', delay: 0.2 },
                  { value: stats.averageRating ? stats.averageRating.toFixed(1) : '5.0', label: t('stats.averageRating'), testid: 'text-stat-rating', delay: 0.3 },
                  { value: `${stats.totalRatings}+`, label: t('stats.happyReviews'), testid: 'text-stat-reviews', delay: 0.4 },
                ].map(({ value, label, testid, delay }) => (
                  <motion.div
                    key={testid}
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay }}
                  >
                    <div className="text-3xl sm:text-4xl font-serif font-bold mb-1 sm:mb-2" data-testid={testid}>{value}</div>
                    <div className="text-xs sm:text-sm font-medium opacity-90">{label}</div>
                  </motion.div>
                ))}
              </div>
            </div>
          </section>
        )}

        {/* Featured Items */}
        <section className="py-12 md:py-24">
          <div className="container mx-auto px-4">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="text-center mb-10 md:mb-12"
            >
              <h2 className="text-3xl sm:text-4xl md:text-5xl font-serif font-bold text-foreground mb-3 md:mb-4">
                {t('featured.title')}
              </h2>
              <p className="text-base sm:text-lg text-muted-foreground max-w-2xl mx-auto">
                {t('featured.subtitle')}
              </p>
            </motion.div>

            {loadingFeatured ? (
              <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5 sm:gap-6">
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
              <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5 sm:gap-6">
                {featuredItems.slice(0, 6).map((item, index) => (
                  <MenuItemCard key={item.id} item={item} delay={index * 0.1} />
                ))}
              </div>
            ) : (
              <div className="text-center py-12 text-muted-foreground">{t('featured.noItems')}</div>
            )}

            <div className="text-center mt-10 md:mt-12">
              <Link
                href="/menu"
                className="inline-flex items-center gap-2 px-6 sm:px-8 py-3 bg-primary text-primary-foreground font-semibold rounded-lg hover:bg-primary/90 transition-all text-sm sm:text-base"
                data-testid="button-view-full-menu"
              >
                {t('featured.viewFullMenu')}
                <ArrowRight className="w-4 h-4 sm:w-5 sm:h-5" />
              </Link>
            </div>
          </div>
        </section>

        {/* Why Us Section */}
        <section className="py-12 md:py-24 bg-muted/30">
          <div className="container mx-auto px-4">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="text-center mb-10 md:mb-12"
            >
              <h2 className="text-3xl sm:text-4xl md:text-5xl font-serif font-bold text-foreground mb-3 md:mb-4">
                {t('whyUs.title')}
              </h2>
            </motion.div>

            <div className="grid sm:grid-cols-2 md:grid-cols-3 gap-6 sm:gap-8">
              {[
                { icon: <Award className="w-7 h-7 sm:w-8 sm:h-8 text-primary" />, titleKey: 'whyUs.award.title', descKey: 'whyUs.award.description', delay: 0.1 },
                { icon: <Heart className="w-7 h-7 sm:w-8 sm:h-8 text-primary" />, titleKey: 'whyUs.love.title', descKey: 'whyUs.love.description', delay: 0.2 },
                { icon: <Users className="w-7 h-7 sm:w-8 sm:h-8 text-primary" />, titleKey: 'whyUs.community.title', descKey: 'whyUs.community.description', delay: 0.3 },
              ].map(({ icon, titleKey, descKey, delay }) => (
                <motion.div
                  key={titleKey}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay }}
                  className="text-center"
                >
                  <div className="inline-flex items-center justify-center w-14 h-14 sm:w-16 sm:h-16 bg-primary/10 rounded-full mb-4">
                    {icon}
                  </div>
                  <h3 className="text-lg sm:text-xl font-serif font-semibold mb-2 sm:mb-3">{t(titleKey)}</h3>
                  <p className="text-sm sm:text-base text-muted-foreground">{t(descKey)}</p>
                </motion.div>
              ))}
            </div>
          </div>
        </section>

        {/* CTA Section */}
        <section className="py-12 md:py-24 bg-gradient-to-br from-primary to-primary/80 text-primary-foreground">
          <div className="container mx-auto px-4 text-center">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
            >
              <h2 className="text-3xl sm:text-4xl md:text-5xl font-serif font-bold mb-4 sm:mb-6">
                {t('cta.title')}
              </h2>
              <p className="text-base sm:text-lg md:text-xl opacity-90 mb-6 sm:mb-8 max-w-2xl mx-auto">
                {t('cta.description')}
              </p>
              <div className="flex flex-col sm:flex-row gap-3 sm:gap-4 justify-center">
                <Link
                  href="/order"
                  className="inline-flex items-center justify-center gap-2 px-6 sm:px-8 py-3.5 sm:py-4 bg-background text-foreground font-semibold rounded-lg hover:bg-background/90 transition-all shadow-lg text-sm sm:text-base"
                  data-testid="button-cta-order"
                >
                  {t('cta.placeOrder')}
                  <ArrowRight className="w-4 h-4 sm:w-5 sm:h-5" />
                </Link>
                <Link
                  href="/about"
                  className="inline-flex items-center justify-center gap-2 px-6 sm:px-8 py-3.5 sm:py-4 bg-transparent border-2 border-primary-foreground text-primary-foreground font-semibold rounded-lg hover:bg-primary-foreground/10 transition-all text-sm sm:text-base"
                  data-testid="button-cta-about"
                >
                  {t('cta.learnStory')}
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
