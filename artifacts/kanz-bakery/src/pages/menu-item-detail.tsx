import { useState } from 'react';
import { useParams } from 'wouter';
import { motion } from 'framer-motion';
import { ArrowLeft } from 'lucide-react';
import { Link } from 'wouter';
import { useTranslation } from 'react-i18next';
import { useGetMenuItem, useListItemRatings, useCreateItemRating, getListItemRatingsQueryKey } from '@workspace/api-client-react';
import { Header } from '@/components/header';
import { Footer } from '@/components/footer';
import { RatingStars } from '@/components/rating-stars';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Label } from '@/components/ui/label';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { useToast } from '@/hooks/use-toast';
import { useQueryClient } from '@tanstack/react-query';
import { format } from 'date-fns';

export default function MenuItemDetail() {
  const params = useParams();
  const itemId = params.id ? parseInt(params.id) : 0;
  const { toast } = useToast();
  const { t } = useTranslation();
  const queryClient = useQueryClient();

  const { data: item, isLoading: loadingItem } = useGetMenuItem(itemId);
  const { data: ratings, isLoading: loadingRatings } = useListItemRatings(itemId);
  const createRating = useCreateItemRating();

  const [newRating, setNewRating] = useState(5);
  const [customerName, setCustomerName] = useState('');
  const [comment, setComment] = useState('');

  const handleSubmitRating = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!customerName.trim()) {
      toast({ title: t('menuDetail.toast.nameRequiredTitle'), description: t('menuDetail.toast.nameRequired'), variant: 'destructive' });
      return;
    }
    createRating.mutate(
      { id: itemId, data: { customerName: customerName.trim(), rating: newRating, comment: comment.trim() || undefined } },
      {
        onSuccess: () => {
          toast({ title: t('menuDetail.toast.successTitle'), description: t('menuDetail.toast.success') });
          setCustomerName(''); setComment(''); setNewRating(5);
          queryClient.invalidateQueries({ queryKey: getListItemRatingsQueryKey(itemId) });
        },
        onError: () => {
          toast({ title: t('menuDetail.toast.errorTitle'), description: t('menuDetail.toast.error'), variant: 'destructive' });
        },
      }
    );
  };

  if (loadingItem) {
    return (
      <div className="min-h-[100dvh] flex flex-col">
        <Header />
        <main className="flex-1 flex items-center justify-center">
          <div className="text-center">
            <div className="w-14 h-14 sm:w-16 sm:h-16 border-4 border-primary border-t-transparent rounded-full animate-spin mx-auto mb-4" />
            <p className="text-muted-foreground">{t('menuDetail.loading')}</p>
          </div>
        </main>
        <Footer />
      </div>
    );
  }

  if (!item) {
    return (
      <div className="min-h-[100dvh] flex flex-col">
        <Header />
        <main className="flex-1 flex items-center justify-center px-4">
          <div className="text-center">
            <h2 className="text-2xl font-serif font-bold mb-4">{t('menuDetail.notFound')}</h2>
            <Link href="/menu" className="text-primary hover:underline">{t('menuDetail.backToMenu')}</Link>
          </div>
        </main>
        <Footer />
      </div>
    );
  }

  return (
    <div className="min-h-[100dvh] flex flex-col grain-texture overflow-x-hidden">
      <Header />

      <main className="flex-1">
        {/* Back Button */}
        <section className="py-4 sm:py-6 border-b border-border">
          <div className="container mx-auto px-4">
            <Link href="/menu" className="inline-flex items-center gap-2 text-sm text-muted-foreground hover:text-foreground transition-colors min-h-[44px]" data-testid="link-back-menu">
              <ArrowLeft className="w-4 h-4" />
              {t('menuDetail.backToMenu')}
            </Link>
          </div>
        </section>

        {/* Item Detail */}
        <section className="py-8 md:py-16">
          <div className="container mx-auto px-4">
            <div className="grid lg:grid-cols-2 gap-8 md:gap-12 max-w-6xl mx-auto">
              {/* Image */}
              <motion.div initial={{ opacity: 0, x: -20 }} animate={{ opacity: 1, x: 0 }} transition={{ duration: 0.6 }}>
                <div className="aspect-square rounded-2xl overflow-hidden shadow-lg bg-muted">
                  {item.imageUrl ? (
                    <img src={item.imageUrl} alt={item.name} className="w-full h-full object-cover" />
                  ) : (
                    <div className="w-full h-full flex items-center justify-center text-muted-foreground">
                      <span className="text-sm">{t('menuDetail.noImageAvailable')}</span>
                    </div>
                  )}
                </div>
              </motion.div>

              {/* Details */}
              <motion.div initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} transition={{ duration: 0.6, delay: 0.2 }} className="space-y-5 sm:space-y-6">
                <div>
                  {item.categoryName && <Badge variant="secondary" className="mb-3">{item.categoryName}</Badge>}
                  <h1 className="text-3xl sm:text-4xl md:text-5xl font-serif font-bold text-foreground mb-3 sm:mb-4" data-testid="text-item-name">
                    {item.name}
                  </h1>
                  <div className="flex items-center gap-4 mb-3 sm:mb-4">
                    <span className="text-2xl sm:text-3xl font-bold text-primary" data-testid="text-item-price">
                      ${item.price.toFixed(2)}
                    </span>
                    {!item.isAvailable && <Badge variant="destructive">{t('menuDetail.soldOut')}</Badge>}
                  </div>

                  {item.averageRating !== null && item.averageRating > 0 && (
                    <div className="flex items-center gap-2 mb-5 sm:mb-6">
                      <RatingStars rating={item.averageRating} readonly size="md" />
                      <span className="text-lg font-semibold" data-testid="text-average-rating">{item.averageRating.toFixed(1)}</span>
                      <span className="text-sm text-muted-foreground">
                        ({item.ratingCount} {item.ratingCount === 1 ? t('menuDetail.review') : t('menuDetail.reviews')})
                      </span>
                    </div>
                  )}
                </div>

                {item.description && (
                  <div>
                    <h2 className="text-base sm:text-lg font-semibold mb-2">{t('menuDetail.description')}</h2>
                    <p className="text-sm sm:text-base text-muted-foreground leading-relaxed">{item.description}</p>
                  </div>
                )}

                <div className="pt-5 sm:pt-6 border-t border-border">
                  <p className="text-sm text-muted-foreground mb-4">{t('menuDetail.availableForOrders')}</p>
                  <Link href="/order" data-testid="button-order-item">
                    <Button size="lg" className="w-full sm:w-auto min-h-[44px]">{t('menuDetail.orderThisItem')}</Button>
                  </Link>
                </div>
              </motion.div>
            </div>
          </div>
        </section>

        {/* Reviews Section */}
        <section className="py-8 md:py-16 bg-muted/30">
          <div className="container mx-auto px-4">
            <div className="max-w-4xl mx-auto">
              <h2 className="text-2xl sm:text-3xl md:text-4xl font-serif font-bold mb-6 sm:mb-8">
                {t('menuDetail.customerReviews')}
              </h2>

              {/* Review Form */}
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                className="bg-card border border-card-border rounded-lg p-4 sm:p-6 mb-6 sm:mb-8"
              >
                <h3 className="text-lg sm:text-xl font-semibold mb-4">{t('menuDetail.leaveReview')}</h3>
                <form onSubmit={handleSubmitRating} className="space-y-4">
                  <div>
                    <Label htmlFor="name">{t('menuDetail.yourName')}</Label>
                    <Input id="name" value={customerName} onChange={(e) => setCustomerName(e.target.value)} placeholder={t('menuDetail.namePlaceholder')} required data-testid="input-customer-name" className="mt-1" />
                  </div>
                  <div>
                    <Label>{t('menuDetail.rating')}</Label>
                    <div className="mt-2">
                      <RatingStars rating={newRating} onRatingChange={setNewRating} size="lg" />
                    </div>
                  </div>
                  <div>
                    <Label htmlFor="comment">{t('menuDetail.comment')}</Label>
                    <Textarea id="comment" value={comment} onChange={(e) => setComment(e.target.value)} placeholder={t('menuDetail.commentPlaceholder')} rows={4} data-testid="input-comment" className="mt-1" />
                  </div>
                  <Button type="submit" disabled={createRating.isPending} data-testid="button-submit-rating" className="min-h-[44px]">
                    {createRating.isPending ? t('menuDetail.submitting') : t('menuDetail.submitReview')}
                  </Button>
                </form>
              </motion.div>

              {/* Reviews List */}
              {loadingRatings ? (
                <div className="space-y-4">
                  {[1, 2, 3].map((i) => (
                    <div key={i} className="bg-card border border-card-border rounded-lg p-4 sm:p-6 animate-pulse">
                      <div className="h-5 bg-muted rounded w-1/4 mb-3" />
                      <div className="h-4 bg-muted rounded w-3/4 mb-2" />
                      <div className="h-4 bg-muted rounded w-1/2" />
                    </div>
                  ))}
                </div>
              ) : ratings && ratings.length > 0 ? (
                <div className="space-y-4">
                  {ratings.map((review) => (
                    <motion.div
                      key={review.id}
                      initial={{ opacity: 0, y: 10 }}
                      whileInView={{ opacity: 1, y: 0 }}
                      viewport={{ once: true }}
                      className="bg-card border border-card-border rounded-lg p-4 sm:p-6"
                      data-testid={`review-${review.id}`}
                    >
                      <div className="flex items-start justify-between mb-3 gap-2">
                        <div>
                          <h4 className="font-semibold text-foreground" data-testid={`text-reviewer-${review.id}`}>{review.customerName}</h4>
                          <RatingStars rating={review.rating} readonly size="sm" />
                        </div>
                        <span className="text-xs text-muted-foreground shrink-0">{format(new Date(review.createdAt), 'MMM d, yyyy')}</span>
                      </div>
                      {review.comment && (
                        <p className="text-sm sm:text-base text-muted-foreground" data-testid={`text-review-comment-${review.id}`}>{review.comment}</p>
                      )}
                    </motion.div>
                  ))}
                </div>
              ) : (
                <div className="text-center py-8 text-muted-foreground text-sm sm:text-base">{t('menuDetail.noReviews')}</div>
              )}
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
}
