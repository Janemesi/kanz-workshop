import { Link } from 'wouter';
import { motion } from 'framer-motion';
import { Home } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { useTranslation } from 'react-i18next';

export default function NotFound() {
  const { t } = useTranslation();

  return (
    <div className="min-h-[100dvh] flex items-center justify-center bg-background grain-texture px-4">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        className="text-center"
      >
        <h1 className="text-7xl sm:text-8xl md:text-9xl font-serif font-bold text-primary mb-4">404</h1>
        <h2 className="text-2xl sm:text-3xl md:text-4xl font-serif font-bold text-foreground mb-4">
          {t('notFound.title')}
        </h2>
        <p className="text-base sm:text-lg text-muted-foreground mb-8 max-w-md mx-auto">
          {t('notFound.message')}
        </p>
        <Link href="/" data-testid="link-home">
          <Button size="lg" className="gap-2 min-h-[44px]">
            <Home className="w-5 h-5" />
            {t('notFound.backHome')}
          </Button>
        </Link>
      </motion.div>
    </div>
  );
}
