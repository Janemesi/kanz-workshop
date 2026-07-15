import { Router, type IRouter } from "express";
import { eq, avg, count, desc, sql } from "drizzle-orm";
import { db, menuCategoriesTable, menuItemsTable, itemRatingsTable } from "@workspace/db";
import {
  ListCategoriesResponse,
  ListMenuItemsQueryParams,
  ListMenuItemsResponse,
  GetMenuItemParams,
  GetMenuItemResponse,
  ListFeaturedItemsResponse,
  GetMenuStatsResponse,
} from "@workspace/api-zod";

const router: IRouter = Router();

// GET /menu/categories
router.get("/menu/categories", async (_req, res): Promise<void> => {
  const categories = await db
    .select()
    .from(menuCategoriesTable)
    .orderBy(menuCategoriesTable.sortOrder);
  res.json(ListCategoriesResponse.parse(categories));
});

// GET /menu/featured
router.get("/menu/featured", async (_req, res): Promise<void> => {
  const ratingsSub = db
    .select({
      menuItemId: itemRatingsTable.menuItemId,
      averageRating: avg(itemRatingsTable.rating).as("average_rating"),
      ratingCount: count(itemRatingsTable.id).as("rating_count"),
    })
    .from(itemRatingsTable)
    .groupBy(itemRatingsTable.menuItemId)
    .as("ratings_sub");

  const items = await db
    .select({
      id: menuItemsTable.id,
      categoryId: menuItemsTable.categoryId,
      categoryName: menuCategoriesTable.name,
      name: menuItemsTable.name,
      description: menuItemsTable.description,
      price: menuItemsTable.price,
      imageUrl: menuItemsTable.imageUrl,
      isAvailable: menuItemsTable.isAvailable,
      averageRating: ratingsSub.averageRating,
      ratingCount: ratingsSub.ratingCount,
    })
    .from(menuItemsTable)
    .leftJoin(menuCategoriesTable, eq(menuItemsTable.categoryId, menuCategoriesTable.id))
    .leftJoin(ratingsSub, eq(menuItemsTable.id, ratingsSub.menuItemId))
    .where(eq(menuItemsTable.isAvailable, true))
    .orderBy(desc(ratingsSub.averageRating))
    .limit(6);

  const mapped = items.map((item) => ({
    ...item,
    price: parseFloat(item.price as string),
    averageRating: item.averageRating != null ? parseFloat(item.averageRating as string) : null,
    ratingCount: item.ratingCount != null ? Number(item.ratingCount) : 0,
  }));

  res.json(ListFeaturedItemsResponse.parse(mapped));
});

// GET /menu/stats
router.get("/menu/stats", async (_req, res): Promise<void> => {
  const [itemStats] = await db
    .select({ totalItems: count(menuItemsTable.id) })
    .from(menuItemsTable);

  const [categoryStats] = await db
    .select({ totalCategories: count(menuCategoriesTable.id) })
    .from(menuCategoriesTable);

  const [ratingStats] = await db
    .select({
      averageRating: avg(itemRatingsTable.rating),
      totalRatings: count(itemRatingsTable.id),
    })
    .from(itemRatingsTable);

  res.json(
    GetMenuStatsResponse.parse({
      totalItems: itemStats?.totalItems ?? 0,
      totalCategories: categoryStats?.totalCategories ?? 0,
      averageRating:
        ratingStats?.averageRating != null
          ? parseFloat(ratingStats.averageRating as string)
          : null,
      totalRatings: ratingStats?.totalRatings ?? 0,
    }),
  );
});

// GET /menu/items
router.get("/menu/items", async (req, res): Promise<void> => {
  const queryParams = ListMenuItemsQueryParams.safeParse(req.query);
  if (!queryParams.success) {
    res.status(400).json({ error: queryParams.error.message });
    return;
  }

  const ratingsSub = db
    .select({
      menuItemId: itemRatingsTable.menuItemId,
      averageRating: avg(itemRatingsTable.rating).as("average_rating"),
      ratingCount: count(itemRatingsTable.id).as("rating_count"),
    })
    .from(itemRatingsTable)
    .groupBy(itemRatingsTable.menuItemId)
    .as("ratings_sub");

  const baseQuery = db
    .select({
      id: menuItemsTable.id,
      categoryId: menuItemsTable.categoryId,
      categoryName: menuCategoriesTable.name,
      name: menuItemsTable.name,
      description: menuItemsTable.description,
      price: menuItemsTable.price,
      imageUrl: menuItemsTable.imageUrl,
      isAvailable: menuItemsTable.isAvailable,
      averageRating: ratingsSub.averageRating,
      ratingCount: ratingsSub.ratingCount,
    })
    .from(menuItemsTable)
    .leftJoin(menuCategoriesTable, eq(menuItemsTable.categoryId, menuCategoriesTable.id))
    .leftJoin(ratingsSub, eq(menuItemsTable.id, ratingsSub.menuItemId));

  const items =
    queryParams.data.categoryId != null
      ? await baseQuery.where(eq(menuItemsTable.categoryId, queryParams.data.categoryId))
      : await baseQuery;

  const mapped = items.map((item) => ({
    ...item,
    price: parseFloat(item.price as string),
    averageRating: item.averageRating != null ? parseFloat(item.averageRating as string) : null,
    ratingCount: item.ratingCount != null ? Number(item.ratingCount) : 0,
  }));

  res.json(ListMenuItemsResponse.parse(mapped));
});

// GET /menu/items/:id
router.get("/menu/items/:id", async (req, res): Promise<void> => {
  const raw = Array.isArray(req.params.id) ? req.params.id[0] : req.params.id;
  const params = GetMenuItemParams.safeParse({ id: parseInt(raw, 10) });
  if (!params.success) {
    res.status(400).json({ error: params.error.message });
    return;
  }

  const ratingsSub = db
    .select({
      menuItemId: itemRatingsTable.menuItemId,
      averageRating: avg(itemRatingsTable.rating).as("average_rating"),
      ratingCount: count(itemRatingsTable.id).as("rating_count"),
    })
    .from(itemRatingsTable)
    .groupBy(itemRatingsTable.menuItemId)
    .as("ratings_sub");

  const [item] = await db
    .select({
      id: menuItemsTable.id,
      categoryId: menuItemsTable.categoryId,
      categoryName: menuCategoriesTable.name,
      name: menuItemsTable.name,
      description: menuItemsTable.description,
      price: menuItemsTable.price,
      imageUrl: menuItemsTable.imageUrl,
      isAvailable: menuItemsTable.isAvailable,
      averageRating: ratingsSub.averageRating,
      ratingCount: ratingsSub.ratingCount,
    })
    .from(menuItemsTable)
    .leftJoin(menuCategoriesTable, eq(menuItemsTable.categoryId, menuCategoriesTable.id))
    .leftJoin(ratingsSub, eq(menuItemsTable.id, ratingsSub.menuItemId))
    .where(eq(menuItemsTable.id, params.data.id));

  if (!item) {
    res.status(404).json({ error: "Menu item not found" });
    return;
  }

  res.json(
    GetMenuItemResponse.parse({
      ...item,
      price: parseFloat(item.price as string),
      averageRating: item.averageRating != null ? parseFloat(item.averageRating as string) : null,
      ratingCount: item.ratingCount != null ? Number(item.ratingCount) : 0,
    }),
  );
});

export default router;
