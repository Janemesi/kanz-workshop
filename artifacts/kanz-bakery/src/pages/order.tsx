import { useState } from 'react';
import { motion } from 'framer-motion';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import * as z from 'zod';
import { useTranslation } from 'react-i18next';
import { useListMenuItems, useCreateOrder, getListMenuItemsQueryKey } from '@workspace/api-client-react';
import { Header } from '@/components/header';
import { Footer } from '@/components/footer';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { useToast } from '@/hooks/use-toast';
import { CheckCircle2, Plus, Minus, X } from 'lucide-react';

const makeSchema = (t: (k: string) => string) =>
  z.object({
    customerName: z.string().min(1, t('order.validation.nameRequired')),
    email: z.string().email(t('order.validation.emailRequired')),
    phone: z.string().min(1, t('order.validation.phoneRequired')),
    eventDate: z.string().min(1, t('order.validation.dateRequired')),
    guestCount: z.coerce.number().min(1, t('order.validation.guestCountMin')).optional(),
    notes: z.string().optional(),
  });

type OrderFormData = {
  customerName: string;
  email: string;
  phone: string;
  eventDate: string;
  guestCount?: number;
  notes?: string;
};

interface CartItem {
  menuItemId: number;
  name: string;
  price: number;
  quantity: number;
}

export default function Order() {
  const { t } = useTranslation();
  const [orderType, setOrderType] = useState<'bulk' | 'catering'>('bulk');
  const [cart, setCart] = useState<CartItem[]>([]);
  const [submitted, setSubmitted] = useState(false);
  const [orderId, setOrderId] = useState<number | null>(null);

  const { toast } = useToast();
  const { data: menuItems } = useListMenuItems(undefined, {
    query: { queryKey: getListMenuItemsQueryKey(undefined) },
  });
  const createOrder = useCreateOrder();

  const form = useForm<OrderFormData>({
    resolver: zodResolver(makeSchema(t)),
    defaultValues: { customerName: '', email: '', phone: '', eventDate: '', guestCount: undefined, notes: '' },
  });

  const addToCart = (itemId: number, itemName: string, itemPrice: number) => {
    setCart((prev) => {
      const existing = prev.find((i) => i.menuItemId === itemId);
      if (existing) return prev.map((i) => i.menuItemId === itemId ? { ...i, quantity: i.quantity + 1 } : i);
      return [...prev, { menuItemId: itemId, name: itemName, price: itemPrice, quantity: 1 }];
    });
  };

  const updateQuantity = (itemId: number, delta: number) => {
    setCart((prev) => prev.map((i) => i.menuItemId === itemId ? { ...i, quantity: Math.max(0, i.quantity + delta) } : i).filter((i) => i.quantity > 0));
  };

  const removeFromCart = (itemId: number) => {
    setCart((prev) => prev.filter((i) => i.menuItemId !== itemId));
  };

  const cartTotal = cart.reduce((sum, i) => sum + i.price * i.quantity, 0);

  const onSubmit = (data: OrderFormData) => {
    if (cart.length === 0) {
      toast({ title: t('order.toast.emptyTitle'), description: t('order.toast.emptyDescription'), variant: 'destructive' });
      return;
    }
    createOrder.mutate(
      {
        data: {
          type: orderType,
          customerName: data.customerName,
          email: data.email,
          phone: data.phone,
          eventDate: data.eventDate,
          guestCount: data.guestCount,
          notes: data.notes,
          items: cart.map((i) => ({ menuItemId: i.menuItemId, quantity: i.quantity })),
        },
      },
      {
        onSuccess: (order) => {
          setSubmitted(true);
          setOrderId(order.id);
          toast({ title: t('order.toast.successTitle'), description: t('order.toast.successDescription') });
        },
        onError: () => {
          toast({ title: t('order.toast.errorTitle'), description: t('order.toast.errorDescription'), variant: 'destructive' });
        },
      }
    );
  };

  if (submitted && orderId) {
    return (
      <div className="min-h-[100dvh] flex flex-col grain-texture">
        <Header />
        <main className="flex-1 flex items-center justify-center py-16 px-4">
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.5 }}
            className="text-center max-w-lg mx-auto"
          >
            <div className="inline-flex items-center justify-center w-16 h-16 sm:w-20 sm:h-20 bg-primary/10 rounded-full mb-6">
              <CheckCircle2 className="w-10 h-10 sm:w-12 sm:h-12 text-primary" />
            </div>
            <h1 className="text-3xl sm:text-4xl font-serif font-bold mb-4" data-testid="text-order-success">
              {t('order.successTitle')}
            </h1>
            <p className="text-base sm:text-lg text-muted-foreground mb-2">
              {t('order.successOrderId', { id: orderId })}
            </p>
            <p className="text-sm sm:text-base text-muted-foreground mb-8">
              {t('order.successNote')}
            </p>
            <Button asChild className="min-h-[44px]">
              <a href="/menu" data-testid="link-back-menu">{t('order.backToMenu')}</a>
            </Button>
          </motion.div>
        </main>
        <Footer />
      </div>
    );
  }

  return (
    <div className="min-h-[100dvh] flex flex-col grain-texture overflow-x-hidden">
      <Header />

      <main className="flex-1">
        {/* Hero */}
        <section className="bg-gradient-to-br from-primary/10 via-accent/5 to-background py-12 md:py-20">
          <div className="container mx-auto px-4 text-center">
            <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6 }}>
              <h1 className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-serif font-bold text-foreground mb-4 sm:mb-6">
                {t('order.title')}
              </h1>
              <p className="text-base sm:text-lg md:text-xl text-muted-foreground max-w-2xl mx-auto">
                {t('order.subtitle')}
              </p>
            </motion.div>
          </div>
        </section>

        {/* Order Form */}
        <section className="py-8 md:py-16">
          <div className="container mx-auto px-4">
            <div className="max-w-5xl mx-auto">
              <Tabs value={orderType} onValueChange={(v) => setOrderType(v as 'bulk' | 'catering')}>
                <TabsList className="grid w-full grid-cols-2 mb-6 sm:mb-8">
                  <TabsTrigger value="bulk" data-testid="tab-bulk-order" className="text-xs sm:text-sm">
                    {t('order.bulk')}
                  </TabsTrigger>
                  <TabsTrigger value="catering" data-testid="tab-catering" className="text-xs sm:text-sm">
                    {t('order.catering')}
                  </TabsTrigger>
                </TabsList>

                <TabsContent value="bulk" className="space-y-8">
                  <div className="bg-card border border-card-border rounded-lg p-4 sm:p-6">
                    <h3 className="text-lg sm:text-xl font-semibold mb-2">{t('order.bulk')}</h3>
                    <p className="text-xs sm:text-sm text-muted-foreground">{t('order.bulkDescription')}</p>
                  </div>
                </TabsContent>
                <TabsContent value="catering" className="space-y-8">
                  <div className="bg-card border border-card-border rounded-lg p-4 sm:p-6">
                    <h3 className="text-lg sm:text-xl font-semibold mb-2">{t('order.catering')}</h3>
                    <p className="text-xs sm:text-sm text-muted-foreground">{t('order.cateringDescription')}</p>
                  </div>
                </TabsContent>
              </Tabs>

              <div className="grid lg:grid-cols-2 gap-6 sm:gap-8 mt-6 sm:mt-8">
                {/* Item Selection */}
                <div>
                  <h3 className="text-xl sm:text-2xl font-serif font-bold mb-4 sm:mb-6">{t('order.selectItems')}</h3>
                  <div className="space-y-2 sm:space-y-3 max-h-[400px] sm:max-h-[600px] overflow-y-auto pr-1">
                    {menuItems?.filter((item) => item.isAvailable).map((item) => (
                      <div key={item.id} className="bg-card border border-card-border rounded-lg p-3 sm:p-4 flex items-center justify-between gap-3" data-testid={`item-select-${item.id}`}>
                        <div className="flex-1 min-w-0">
                          <h4 className="font-semibold text-sm sm:text-base truncate">{item.name}</h4>
                          <p className="text-xs sm:text-sm text-primary font-medium">${item.price.toFixed(2)}</p>
                        </div>
                        <Button size="sm" onClick={() => addToCart(item.id, item.name, item.price)} className="shrink-0 min-h-[36px] min-w-[36px]" data-testid={`button-add-${item.id}`}>
                          <Plus className="w-4 h-4" />
                        </Button>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Cart & Form */}
                <div>
                  <h3 className="text-xl sm:text-2xl font-serif font-bold mb-4 sm:mb-6">{t('order.yourOrder')}</h3>

                  {/* Cart */}
                  <div className="bg-card border border-card-border rounded-lg p-3 sm:p-4 mb-5 sm:mb-6">
                    {cart.length === 0 ? (
                      <p className="text-xs sm:text-sm text-muted-foreground text-center py-4">{t('order.noItemsAdded')}</p>
                    ) : (
                      <div className="space-y-3">
                        {cart.map((item) => (
                          <div key={item.menuItemId} className="flex items-center justify-between gap-2" data-testid={`cart-item-${item.menuItemId}`}>
                            <div className="flex-1 min-w-0">
                              <p className="font-medium text-xs sm:text-sm truncate">{item.name}</p>
                              <p className="text-xs text-muted-foreground">${item.price.toFixed(2)} {t('order.each')}</p>
                            </div>
                            <div className="flex items-center gap-1 sm:gap-2 shrink-0">
                              <Button size="sm" variant="outline" onClick={() => updateQuantity(item.menuItemId, -1)} className="w-7 h-7 p-0" data-testid={`button-decrease-${item.menuItemId}`}>
                                <Minus className="w-3 h-3" />
                              </Button>
                              <span className="text-xs sm:text-sm font-medium w-6 text-center" data-testid={`text-quantity-${item.menuItemId}`}>{item.quantity}</span>
                              <Button size="sm" variant="outline" onClick={() => updateQuantity(item.menuItemId, 1)} className="w-7 h-7 p-0" data-testid={`button-increase-${item.menuItemId}`}>
                                <Plus className="w-3 h-3" />
                              </Button>
                              <Button size="sm" variant="ghost" onClick={() => removeFromCart(item.menuItemId)} className="w-7 h-7 p-0" data-testid={`button-remove-${item.menuItemId}`}>
                                <X className="w-3.5 h-3.5" />
                              </Button>
                            </div>
                          </div>
                        ))}
                        <div className="pt-3 border-t border-border">
                          <div className="flex justify-between items-center font-bold">
                            <span className="text-sm sm:text-base">{t('order.total')}:</span>
                            <span className="text-base sm:text-lg text-primary" data-testid="text-cart-total">${cartTotal.toFixed(2)}</span>
                          </div>
                        </div>
                      </div>
                    )}
                  </div>

                  {/* Contact Form */}
                  <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-4">
                    {[
                      { id: 'customerName', label: t('order.nameLabel'), type: 'text', testid: 'input-customer-name', reg: 'customerName' as const },
                      { id: 'email', label: t('order.emailLabel'), type: 'email', testid: 'input-email', reg: 'email' as const },
                      { id: 'phone', label: t('order.phoneLabel'), type: 'tel', testid: 'input-phone', reg: 'phone' as const },
                      { id: 'eventDate', label: t('order.eventDateLabel'), type: 'date', testid: 'input-event-date', reg: 'eventDate' as const },
                    ].map(({ id, label, type, testid, reg }) => (
                      <div key={id}>
                        <Label htmlFor={id} className="text-sm">{label}</Label>
                        <Input id={id} type={type} {...form.register(reg)} data-testid={testid} className="mt-1 min-h-[44px]" />
                        {form.formState.errors[reg] && (
                          <p className="text-xs sm:text-sm text-destructive mt-1">{form.formState.errors[reg]?.message}</p>
                        )}
                      </div>
                    ))}

                    {orderType === 'catering' && (
                      <div>
                        <Label htmlFor="guestCount" className="text-sm">{t('order.guestCountLabel')}</Label>
                        <Input id="guestCount" type="number" min="1" {...form.register('guestCount')} data-testid="input-guest-count" className="mt-1 min-h-[44px]" />
                        {form.formState.errors.guestCount && (
                          <p className="text-xs sm:text-sm text-destructive mt-1">{form.formState.errors.guestCount.message}</p>
                        )}
                      </div>
                    )}

                    <div>
                      <Label htmlFor="notes" className="text-sm">{t('order.notesLabel')}</Label>
                      <Textarea id="notes" rows={4} {...form.register('notes')} placeholder={t('order.notesPlaceholder')} data-testid="input-notes" className="mt-1" />
                    </div>

                    <Button type="submit" size="lg" className="w-full min-h-[44px]" disabled={createOrder.isPending || cart.length === 0} data-testid="button-submit-order">
                      {createOrder.isPending ? t('order.submitting') : t('order.submitOrder')}
                    </Button>
                  </form>
                </div>
              </div>
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
}
