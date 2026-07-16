import { motion } from 'framer-motion';
import { useTranslation } from 'react-i18next';
import { Header } from '@/components/header';
import { Footer } from '@/components/footer';

export default function About() {
  const { t } = useTranslation();

  const values = [
    { key: 'craftFirst' },
    { key: 'realIngredients' },
    { key: 'slowAndNatural' },
    { key: 'zeroWaste' },
    { key: 'shareTheCraft' },
  ] as const;

  return (
    <div className="min-h-[100dvh] flex flex-col grain-texture overflow-x-hidden">
      <Header />

      <main className="flex-1">
        {/* Hero */}
        <section className="bg-gradient-to-br from-primary/10 via-accent/5 to-background py-12 md:py-24">
          <div className="container mx-auto px-4 text-center">
            <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6 }}>
              <p className="text-sm font-semibold text-primary uppercase tracking-widest mb-3">{t('about.label')}</p>
              <h1 className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-serif font-bold text-foreground mb-4 sm:mb-6">
                {t('about.title')}
              </h1>
              <p className="text-base sm:text-lg md:text-xl text-muted-foreground max-w-3xl mx-auto leading-relaxed">
                {t('about.subtitle')}
              </p>
            </motion.div>
          </div>
        </section>

        {/* Story */}
        <section className="py-12 md:py-24">
          <div className="container mx-auto px-4">
            <div className="max-w-4xl mx-auto">
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
              >
                <div className="space-y-5 sm:space-y-6 text-foreground/90 leading-relaxed">
                  <p className="text-lg sm:text-xl font-serif text-foreground">{t('about.p1')}</p>
                  <p className="text-sm sm:text-base">{t('about.p2')}</p>
                  <p className="text-sm sm:text-base">{t('about.p3')}</p>
                  <p className="text-sm sm:text-base">{t('about.p4')}</p>
                  <p className="text-base sm:text-lg font-medium text-primary">{t('about.p5')}</p>
                </div>
              </motion.div>
            </div>
          </div>
        </section>

        {/* Values */}
        <section className="py-12 md:py-24 bg-muted/30">
          <div className="container mx-auto px-4">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="text-center mb-10 md:mb-12"
            >
              <h2 className="text-3xl sm:text-4xl md:text-5xl font-serif font-bold text-foreground mb-3 md:mb-4">
                {t('about.values.title')}
              </h2>
              <p className="text-base sm:text-lg text-muted-foreground max-w-2xl mx-auto">
                {t('about.values.subtitle')}
              </p>
            </motion.div>

            <div className="max-w-5xl mx-auto">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-5 sm:gap-6 mb-5 sm:mb-6">
                {values.slice(0, 2).map(({ key }, i) => (
                  <motion.div
                    key={key}
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: i * 0.1 }}
                    className="bg-card border border-card-border rounded-lg p-6 sm:p-8"
                  >
                    <h3 className="text-xl sm:text-2xl font-serif font-semibold mb-3 sm:mb-4 text-primary">
                      {t(`about.values.${key}.title`)}
                    </h3>
                    <p className="text-sm sm:text-base text-muted-foreground leading-relaxed">
                      {t(`about.values.${key}.description`)}
                    </p>
                  </motion.div>
                ))}
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-5 sm:gap-6">
                {values.slice(2).map(({ key }, i) => (
                  <motion.div
                    key={key}
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: i * 0.1 }}
                    className="bg-card border border-card-border rounded-lg p-6 sm:p-8"
                  >
                    <h3 className="text-xl sm:text-2xl font-serif font-semibold mb-3 sm:mb-4 text-primary">
                      {t(`about.values.${key}.title`)}
                    </h3>
                    <p className="text-sm sm:text-base text-muted-foreground leading-relaxed">
                      {t(`about.values.${key}.description`)}
                    </p>
                  </motion.div>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* Team */}
        <section className="py-12 md:py-24 bg-gradient-to-br from-primary to-primary/80 text-primary-foreground">
          <div className="container mx-auto px-4 text-center">
            <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}>
              <h2 className="text-3xl sm:text-4xl md:text-5xl font-serif font-bold mb-4 sm:mb-6">
                {t('about.team.title')}
              </h2>
              <p className="text-base sm:text-lg md:text-xl opacity-90 mb-6 sm:mb-8 max-w-3xl mx-auto leading-relaxed">
                {t('about.team.description')}
              </p>
              <p className="text-base sm:text-lg opacity-90 max-w-2xl mx-auto">
                {t('about.team.note')}
              </p>
            </motion.div>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
}
