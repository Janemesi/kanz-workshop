import { useState } from 'react';
import { useParams } from 'wouter';
import { motion } from 'framer-motion';
import { ArrowLeft, Star } from 'lucide-react';
import { Link } from 'wouter';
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
      toast({
        title: 'Name required',
        description: 'Please enter your name',
        variant: 'destructive',
      });
      return;
    }

    createRating.mutate(
      {
        id: itemId,
        data: {
          customerName: customerName.trim(),
          rating: newRating,
          comment: comment.trim() || undefined,
        },
      },
      {
        onSuccess: () => {
          toast({
            title: 'Thank you!',
            description: 'Your rating has been submitted',
          });
          setCustomerName('');
          setComment('');
          setNewRating(5);
          queryClient.invalidateQueries({ queryKey: getListItemRatingsQueryKey(itemId) });
        },
        onError: () => {
          toast({
            title: 'Error',
            description: 'Failed to submit rating. Please try again.',
            variant: 'destructive',
          });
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
            <div className="w-16 h-16 border-4 border-primary border-t-transparent rounded-full animate-spin mx-auto mb-4" />
            <p className="text-muted-foreground">Loading item details...</p>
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
        <main className="flex-1 flex items-center justify-center">
          <div className="text-center">
            <h2 className="text-2xl font-serif font-bold mb-4">Item not found</h2>
            <Link href="/menu" className="text-primary hover:underline">
              Back to Menu
            </Link>
          </div>
        </main>
        <Footer />
      </div>
    );
  }

  return (
    <div className="min-h-[100dvh] flex flex-col grain-texture">
      <Header />

      <main className="flex-1">
        {/* Back Button */}
        <section className="py-6 border-b border-border">
          <div className="container mx-auto px-4">
            <Link
              href="/menu"
              className="inline-flex items-center gap-2 text-sm text-muted-foreground hover:text-foreground transition-colors"
              data-testid="link-back-menu"
            >
              <ArrowLeft className="w-4 h-4" />
              Back to Menu
            </Link>
          </div>
        </section>

        {/* Item Detail */}
        <section className="py-12 md:py-16">
          <div className="container mx-auto px-4">
            <div className="grid lg:grid-cols-2 gap-12 max-w-6xl mx-auto">
              {/* Image */}
              <motion.div
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.6 }}
              >
                <div className="aspect-square rounded-2xl overflow-hidden shadow-lg bg-muted">
                  {item.imageUrl ? (
                    <img
                      src={item.imageUrl}
                      alt={item.name}
                      className="w-full h-full object-cover"
                    />
                  ) : (
                    <div className="w-full h-full flex items-center justify-center text-muted-foreground">
                      <span>No image available</span>
                    </div>
                  )}
                </div>
              </motion.div>

              {/* Details */}
              <motion.div
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.6, delay: 0.2 }}
                className="space-y-6"
              >
                <div>
                  {item.categoryName && (
                    <Badge variant="secondary" className="mb-3">
                      {item.categoryName}
                    </Badge>
                  )}
                  <h1 className="text-4xl md:text-5xl font-serif font-bold text-foreground mb-4" data-testid="text-item-name">
                    {item.name}
                  </h1>
                  <div className="flex items-center gap-4 mb-4">
                    <span className="text-3xl font-bold text-primary" data-testid="text-item-price">
                      ${item.price.toFixed(2)}
                    </span>
                    {!item.isAvailable && (
                      <Badge variant="destructive">Sold Out</Badge>
                    )}
                  </div>

                  {item.averageRating !== null && item.averageRating > 0 && (
                    <div className="flex items-center gap-2 mb-6">
                      <RatingStars rating={item.averageRating} readonly size="md" />
                      <span className="text-lg font-semibold" data-testid="text-average-rating">
                        {item.averageRating.toFixed(1)}
                      </span>
                      <span className="text-sm text-muted-foreground">
                        ({item.ratingCount} {item.ratingCount === 1 ? 'review' : 'reviews'})
                      </span>
                    </div>
                  )}
                </div>

                {item.description && (
                  <div>
                    <h2 className="text-lg font-semibold mb-2">Description</h2>
                    <p className="text-muted-foreground leading-relaxed">
                      {item.description}
                    </p>
                  </div>
                )}

                <div className="pt-6 border-t border-border">
                  <p className="text-sm text-muted-foreground mb-4">
                    Available for bulk orders and catering. Contact us to place your order.
                  </p>
                  <Link href="/order" data-testid="button-order-item">
                    <Button size="lg" className="w-full md:w-auto">
                      Order This Item
                    </Button>
                  </Link>
                </div>
              </motion.div>
            </div>
          </div>
        </section>

        {/* Reviews Section */}
        <section className="py-12 md:py-16 bg-muted/30">
          <div className="container mx-auto px-4">
            <div className="max-w-4xl mx-auto">
              <h2 className="text-3xl md:text-4xl font-serif font-bold mb-8">
                Customer Reviews
              </h2>

              {/* Review Form */}
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                className="bg-card border border-card-border rounded-lg p-6 mb-8"
              >
                <h3 className="text-xl font-semibold mb-4">Leave a Review</h3>
                <form onSubmit={handleSubmitRating} className="space-y-4">
                  <div>
                    <Label htmlFor="name">Your Name</Label>
                    <Input
                      id="name"
                      value={customerName}
                      onChange={(e) => setCustomerName(e.target.value)}
                      placeholder="Enter your name"
                      required
                      data-testid="input-customer-name"
                    />
                  </div>

                  <div>
                    <Label>Rating</Label>
                    <div className="mt-2">
                      <RatingStars
                        rating={newRating}
                        onRatingChange={setNewRating}
                        size="lg"
                      />
                    </div>
                  </div>

                  <div>
                    <Label htmlFor="comment">Comment (optional)</Label>
                    <Textarea
                      id="comment"
                      value={comment}
                      onChange={(e) => setComment(e.target.value)}
                      placeholder="Tell us what you think..."
                      rows={4}
                      data-testid="input-comment"
                    />
                  </div>

                  <Button
                    type="submit"
                    disabled={createRating.isPending}
                    data-testid="button-submit-rating"
                  >
                    {createRating.isPending ? 'Submitting...' : 'Submit Review'}
                  </Button>
                </form>
              </motion.div>

              {/* Reviews List */}
              {loadingRatings ? (
                <div className="space-y-4">
                  {[1, 2, 3].map((i) => (
                    <div key={i} className="bg-card border border-card-border rounded-lg p-6 animate-pulse">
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
                      className="bg-card border border-card-border rounded-lg p-6"
                      data-testid={`review-${review.id}`}
                    >
                      <div className="flex items-start justify-between mb-3">
                        <div>
                          <h4 className="font-semibold text-foreground" data-testid={`text-reviewer-${review.id}`}>
                            {review.customerName}
                          </h4>
                          <RatingStars rating={review.rating} readonly size="sm" />
                        </div>
                        <span className="text-xs text-muted-foreground">
                          {format(new Date(review.createdAt), 'MMM d, yyyy')}
                        </span>
                      </div>
                      {review.comment && (
                        <p className="text-muted-foreground" data-testid={`text-review-comment-${review.id}`}>
                          {review.comment}
                        </p>
                      )}
                    </motion.div>
                  ))}
                </div>
              ) : (
                <div className="text-center py-8 text-muted-foreground">
                  No reviews yet. Be the first to review this item!
                </div>
              )}
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
}
