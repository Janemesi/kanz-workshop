import { useState } from 'react';
import { motion } from 'framer-motion';
import { useListCategories, useListMenuItems, getListMenuItemsQueryKey } from '@workspace/api-client-react';
import { Header } from '@/components/header';
import { Footer } from '@/components/footer';
import { MenuItemCard } from '@/components/menu-item-card';
import { Tabs, TabsList, TabsTrigger } from '@/components/ui/tabs';

export default function Menu() {
  const [selectedCategory, setSelectedCategory] = useState<number | null>(null);

  const { data: categories, isLoading: loadingCategories } = useListCategories();
  const { data: items, isLoading: loadingItems } = useListMenuItems(
    selectedCategory ? { categoryId: selectedCategory } : undefined,
    {
      query: {
        queryKey: getListMenuItemsQueryKey(
          selectedCategory ? { categoryId: selectedCategory } : undefined
        ),
      },
    }
  );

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
                Our Menu
              </h1>
              <p className="text-lg md:text-xl text-muted-foreground max-w-2xl mx-auto">
                Handcrafted daily with premium ingredients and traditional techniques
              </p>
            </motion.div>
          </div>
        </section>

        {/* Category Filter */}
        <section className="py-8 border-b border-border bg-card/50 sticky top-16 md:top-20 z-40 backdrop-blur-sm">
          <div className="container mx-auto px-4">
            {loadingCategories ? (
              <div className="flex gap-2 justify-center">
                {[1, 2, 3, 4].map((i) => (
                  <div key={i} className="h-10 w-24 bg-muted rounded-md animate-pulse" />
                ))}
              </div>
            ) : categories && categories.length > 0 ? (
              <Tabs value={selectedCategory?.toString() || 'all'} className="w-full">
                <TabsList className="w-full justify-start overflow-x-auto flex-nowrap">
                  <TabsTrigger
                    value="all"
                    onClick={() => setSelectedCategory(null)}
                    data-testid="tab-category-all"
                  >
                    All Items
                  </TabsTrigger>
                  {categories.map((category) => (
                    <TabsTrigger
                      key={category.id}
                      value={category.id.toString()}
                      onClick={() => setSelectedCategory(category.id)}
                      data-testid={`tab-category-${category.id}`}
                    >
                      {category.name}
                    </TabsTrigger>
                  ))}
                </TabsList>
              </Tabs>
            ) : null}
          </div>
        </section>

        {/* Menu Items Grid */}
        <section className="py-12 md:py-16">
          <div className="container mx-auto px-4">
            {loadingItems ? (
              <div className="grid md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
                {[1, 2, 3, 4, 5, 6, 7, 8].map((i) => (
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
            ) : items && items.length > 0 ? (
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ duration: 0.3 }}
                className="grid md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6"
              >
                {items.map((item, index) => (
                  <MenuItemCard key={item.id} item={item} delay={index * 0.05} />
                ))}
              </motion.div>
            ) : (
              <div className="text-center py-16">
                <p className="text-xl text-muted-foreground">
                  No items found in this category.
                </p>
              </div>
            )}
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
}
