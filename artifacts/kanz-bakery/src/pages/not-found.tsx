import { Link } from 'wouter';
import { motion } from 'framer-motion';
import { Home } from 'lucide-react';
import { Button } from '@/components/ui/button';

export default function NotFound() {
  return (
    <div className="min-h-[100dvh] flex items-center justify-center bg-background grain-texture">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        className="text-center px-4"
      >
        <h1 className="text-8xl md:text-9xl font-serif font-bold text-primary mb-4">
          404
        </h1>
        <h2 className="text-3xl md:text-4xl font-serif font-bold text-foreground mb-4">
          Page Not Found
        </h2>
        <p className="text-lg text-muted-foreground mb-8 max-w-md mx-auto">
          Looks like this page got baked a bit too long and crumbled away.
        </p>
        <Link href="/" data-testid="link-home">
          <Button size="lg" className="gap-2">
            <Home className="w-5 h-5" />
            Back to Home
          </Button>
        </Link>
      </motion.div>
    </div>
  );
}
