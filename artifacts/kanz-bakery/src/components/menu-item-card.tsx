import { motion } from 'framer-motion';
import { Link } from 'wouter';
import { Star } from 'lucide-react';
import { Badge } from '@/components/ui/badge';
import type { MenuItem } from '@workspace/api-client-react/src/generated/api.schemas';

interface MenuItemCardProps {
  item: MenuItem;
  delay?: number;
}

export function MenuItemCard({ item, delay = 0 }: MenuItemCardProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, delay }}
    >
      <Link
        href={`/menu/${item.id}`}
        className="block group"
        data-testid={`card-menu-item-${item.id}`}
      >
        <div className="bg-card border border-card-border rounded-lg overflow-hidden shadow-sm hover:shadow-md transition-all duration-300 hover:-translate-y-1">
          <div className="aspect-[4/3] bg-muted relative overflow-hidden">
            {item.imageUrl ? (
              <img
                src={item.imageUrl}
                alt={item.name}
                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
              />
            ) : (
              <div className="w-full h-full flex items-center justify-center text-muted-foreground">
                <span className="text-sm">No image</span>
              </div>
            )}
            {!item.isAvailable && (
              <div className="absolute inset-0 bg-background/80 flex items-center justify-center">
                <Badge variant="secondary" className="text-sm">
                  Sold Out
                </Badge>
              </div>
            )}
          </div>

          <div className="p-4">
            <div className="flex items-start justify-between gap-2 mb-2">
              <h3 className="font-serif font-semibold text-lg text-foreground group-hover:text-primary transition-colors" data-testid={`text-item-name-${item.id}`}>
                {item.name}
              </h3>
              <span className="font-semibold text-primary whitespace-nowrap" data-testid={`text-item-price-${item.id}`}>
                ${item.price.toFixed(2)}
              </span>
            </div>

            {item.description && (
              <p className="text-sm text-muted-foreground line-clamp-2 mb-3">
                {item.description}
              </p>
            )}

            <div className="flex items-center gap-3">
              {item.averageRating !== null && item.averageRating > 0 && (
                <div className="flex items-center gap-1">
                  <Star className="w-4 h-4 fill-accent text-accent" />
                  <span className="text-sm font-medium" data-testid={`text-rating-${item.id}`}>
                    {item.averageRating.toFixed(1)}
                  </span>
                  <span className="text-xs text-muted-foreground">
                    ({item.ratingCount})
                  </span>
                </div>
              )}
              {item.categoryName && (
                <Badge variant="outline" className="text-xs">
                  {item.categoryName}
                </Badge>
              )}
            </div>
          </div>
        </div>
      </Link>
    </motion.div>
  );
}
