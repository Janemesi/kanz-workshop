import { useState } from 'react';
import { motion } from 'framer-motion';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import * as z from 'zod';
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

const orderSchema = z.object({
  customerName: z.string().min(1, 'Name is required'),
  email: z.string().email('Valid email is required'),
  phone: z.string().min(1, 'Phone is required'),
  eventDate: z.string().min(1, 'Event date is required'),
  guestCount: z.coerce.number().min(1, 'Guest count must be at least 1').optional(),
  notes: z.string().optional(),
});

type OrderFormData = z.infer<typeof orderSchema>;

interface CartItem {
  menuItemId: number;
  name: string;
  price: number;
  quantity: number;
}

export default function Order() {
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
    resolver: zodResolver(orderSchema),
    defaultValues: {
      customerName: '',
      email: '',
      phone: '',
      eventDate: '',
      guestCount: undefined,
      notes: '',
    },
  });

  const addToCart = (itemId: number, itemName: string, itemPrice: number) => {
    setCart((prev) => {
      const existing = prev.find((item) => item.menuItemId === itemId);
      if (existing) {
        return prev.map((item) =>
          item.menuItemId === itemId
            ? { ...item, quantity: item.quantity + 1 }
            : item
        );
      }
      return [...prev, { menuItemId: itemId, name: itemName, price: itemPrice, quantity: 1 }];
    });
  };

  const updateQuantity = (itemId: number, delta: number) => {
    setCart((prev) =>
      prev
        .map((item) =>
          item.menuItemId === itemId
            ? { ...item, quantity: Math.max(0, item.quantity + delta) }
            : item
        )
        .filter((item) => item.quantity > 0)
    );
  };

  const removeFromCart = (itemId: number) => {
    setCart((prev) => prev.filter((item) => item.menuItemId !== itemId));
  };

  const cartTotal = cart.reduce((sum, item) => sum + item.price * item.quantity, 0);

  const onSubmit = (data: OrderFormData) => {
    if (cart.length === 0) {
      toast({
        title: 'Cart is empty',
        description: 'Please add items to your order',
        variant: 'destructive',
      });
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
          items: cart.map((item) => ({
            menuItemId: item.menuItemId,
            quantity: item.quantity,
          })),
        },
      },
      {
        onSuccess: (order) => {
          setSubmitted(true);
          setOrderId(order.id);
          toast({
            title: 'Order submitted!',
            description: 'We will contact you shortly to confirm',
          });
        },
        onError: () => {
          toast({
            title: 'Error',
            description: 'Failed to submit order. Please try again.',
            variant: 'destructive',
          });
        },
      }
    );
  };

  if (submitted && orderId) {
    return (
      <div className="min-h-[100dvh] flex flex-col grain-texture">
        <Header />
        <main className="flex-1 flex items-center justify-center py-16">
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.5 }}
            className="text-center max-w-lg mx-auto px-4"
          >
            <div className="inline-flex items-center justify-center w-20 h-20 bg-primary/10 rounded-full mb-6">
              <CheckCircle2 className="w-12 h-12 text-primary" />
            </div>
            <h1 className="text-4xl font-serif font-bold mb-4" data-testid="text-order-success">
              Order Submitted!
            </h1>
            <p className="text-lg text-muted-foreground mb-2">
              Your order #{orderId} has been received.
            </p>
            <p className="text-muted-foreground mb-8">
              We'll contact you shortly to confirm the details and finalize your order.
            </p>
            <Button asChild>
              <a href="/menu" data-testid="link-back-menu">
                Back to Menu
              </a>
            </Button>
          </motion.div>
        </main>
        <Footer />
      </div>
    );
  }

  return (
    <div className="min-h-[100dvh] flex flex-col grain-texture">
      <Header />

      <main className="flex-1">
        {/* Hero */}
        <section className="bg-gradient-to-br from-primary/10 via-accent/5 to-background py-16 md:py-20">
          <div className="container mx-auto px-4 text-center">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
            >
              <h1 className="text-5xl md:text-6xl lg:text-7xl font-serif font-bold text-foreground mb-6">
                Place an Order
              </h1>
              <p className="text-lg md:text-xl text-muted-foreground max-w-2xl mx-auto">
                Bulk orders for your office or catering for your special event
              </p>
            </motion.div>
          </div>
        </section>

        {/* Order Form */}
        <section className="py-12 md:py-16">
          <div className="container mx-auto px-4">
            <div className="max-w-5xl mx-auto">
              <Tabs value={orderType} onValueChange={(v) => setOrderType(v as 'bulk' | 'catering')}>
                <TabsList className="grid w-full grid-cols-2 mb-8">
                  <TabsTrigger value="bulk" data-testid="tab-bulk-order">
                    Bulk Order
                  </TabsTrigger>
                  <TabsTrigger value="catering" data-testid="tab-catering">
                    Catering Request
                  </TabsTrigger>
                </TabsList>

                <TabsContent value="bulk" className="space-y-8">
                  <div className="bg-card border border-card-border rounded-lg p-6">
                    <h3 className="text-xl font-semibold mb-2">Bulk Order</h3>
                    <p className="text-sm text-muted-foreground">
                      Order multiple items for your team, office event, or gathering
                    </p>
                  </div>
                </TabsContent>

                <TabsContent value="catering" className="space-y-8">
                  <div className="bg-card border border-card-border rounded-lg p-6">
                    <h3 className="text-xl font-semibold mb-2">Catering Request</h3>
                    <p className="text-sm text-muted-foreground">
                      Custom catering for weddings, corporate events, and celebrations
                    </p>
                  </div>
                </TabsContent>
              </Tabs>

              <div className="grid lg:grid-cols-2 gap-8 mt-8">
                {/* Item Selection */}
                <div>
                  <h3 className="text-2xl font-serif font-bold mb-6">Select Items</h3>
                  <div className="space-y-3 max-h-[600px] overflow-y-auto pr-2">
                    {menuItems?.filter(item => item.isAvailable).map((item) => (
                      <div
                        key={item.id}
                        className="bg-card border border-card-border rounded-lg p-4 flex items-center justify-between"
                        data-testid={`item-select-${item.id}`}
                      >
                        <div className="flex-1">
                          <h4 className="font-semibold">{item.name}</h4>
                          <p className="text-sm text-primary font-medium">
                            ${item.price.toFixed(2)}
                          </p>
                        </div>
                        <Button
                          size="sm"
                          onClick={() => addToCart(item.id, item.name, item.price)}
                          data-testid={`button-add-${item.id}`}
                        >
                          <Plus className="w-4 h-4" />
                        </Button>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Cart & Form */}
                <div>
                  <h3 className="text-2xl font-serif font-bold mb-6">Your Order</h3>

                  {/* Cart */}
                  <div className="bg-card border border-card-border rounded-lg p-4 mb-6">
                    {cart.length === 0 ? (
                      <p className="text-sm text-muted-foreground text-center py-4">
                        No items added yet
                      </p>
                    ) : (
                      <div className="space-y-3">
                        {cart.map((item) => (
                          <div
                            key={item.menuItemId}
                            className="flex items-center justify-between gap-3"
                            data-testid={`cart-item-${item.menuItemId}`}
                          >
                            <div className="flex-1">
                              <p className="font-medium text-sm">{item.name}</p>
                              <p className="text-xs text-muted-foreground">
                                ${item.price.toFixed(2)} each
                              </p>
                            </div>
                            <div className="flex items-center gap-2">
                              <Button
                                size="sm"
                                variant="outline"
                                onClick={() => updateQuantity(item.menuItemId, -1)}
                                data-testid={`button-decrease-${item.menuItemId}`}
                              >
                                <Minus className="w-3 h-3" />
                              </Button>
                              <span className="text-sm font-medium w-8 text-center" data-testid={`text-quantity-${item.menuItemId}`}>
                                {item.quantity}
                              </span>
                              <Button
                                size="sm"
                                variant="outline"
                                onClick={() => updateQuantity(item.menuItemId, 1)}
                                data-testid={`button-increase-${item.menuItemId}`}
                              >
                                <Plus className="w-3 h-3" />
                              </Button>
                              <Button
                                size="sm"
                                variant="ghost"
                                onClick={() => removeFromCart(item.menuItemId)}
                                data-testid={`button-remove-${item.menuItemId}`}
                              >
                                <X className="w-4 h-4" />
                              </Button>
                            </div>
                          </div>
                        ))}
                        <div className="pt-3 border-t border-border">
                          <div className="flex justify-between items-center font-bold">
                            <span>Total:</span>
                            <span className="text-lg text-primary" data-testid="text-cart-total">
                              ${cartTotal.toFixed(2)}
                            </span>
                          </div>
                        </div>
                      </div>
                    )}
                  </div>

                  {/* Contact Form */}
                  <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-4">
                    <div>
                      <Label htmlFor="customerName">Name *</Label>
                      <Input
                        id="customerName"
                        {...form.register('customerName')}
                        data-testid="input-customer-name"
                      />
                      {form.formState.errors.customerName && (
                        <p className="text-sm text-destructive mt-1">
                          {form.formState.errors.customerName.message}
                        </p>
                      )}
                    </div>

                    <div>
                      <Label htmlFor="email">Email *</Label>
                      <Input
                        id="email"
                        type="email"
                        {...form.register('email')}
                        data-testid="input-email"
                      />
                      {form.formState.errors.email && (
                        <p className="text-sm text-destructive mt-1">
                          {form.formState.errors.email.message}
                        </p>
                      )}
                    </div>

                    <div>
                      <Label htmlFor="phone">Phone *</Label>
                      <Input
                        id="phone"
                        type="tel"
                        {...form.register('phone')}
                        data-testid="input-phone"
                      />
                      {form.formState.errors.phone && (
                        <p className="text-sm text-destructive mt-1">
                          {form.formState.errors.phone.message}
                        </p>
                      )}
                    </div>

                    <div>
                      <Label htmlFor="eventDate">Event Date *</Label>
                      <Input
                        id="eventDate"
                        type="date"
                        {...form.register('eventDate')}
                        data-testid="input-event-date"
                      />
                      {form.formState.errors.eventDate && (
                        <p className="text-sm text-destructive mt-1">
                          {form.formState.errors.eventDate.message}
                        </p>
                      )}
                    </div>

                    {orderType === 'catering' && (
                      <div>
                        <Label htmlFor="guestCount">Guest Count</Label>
                        <Input
                          id="guestCount"
                          type="number"
                          min="1"
                          {...form.register('guestCount')}
                          data-testid="input-guest-count"
                        />
                        {form.formState.errors.guestCount && (
                          <p className="text-sm text-destructive mt-1">
                            {form.formState.errors.guestCount.message}
                          </p>
                        )}
                      </div>
                    )}

                    <div>
                      <Label htmlFor="notes">Special Requests (optional)</Label>
                      <Textarea
                        id="notes"
                        rows={4}
                        {...form.register('notes')}
                        placeholder="Dietary restrictions, delivery instructions, etc."
                        data-testid="input-notes"
                      />
                    </div>

                    <Button
                      type="submit"
                      size="lg"
                      className="w-full"
                      disabled={createOrder.isPending || cart.length === 0}
                      data-testid="button-submit-order"
                    >
                      {createOrder.isPending ? 'Submitting...' : 'Submit Order'}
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
