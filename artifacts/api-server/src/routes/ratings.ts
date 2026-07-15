import { Router, type IRouter } from "express";
import { eq } from "drizzle-orm";
import { db, itemRatingsTable, menuItemsTable } from "@workspace/db";
import {
  ListItemRatingsParams,
  ListItemRatingsResponse,
  CreateItemRatingParams,
  CreateItemRatingBody,
  CreateItemRatingResponse,
} from "@workspace/api-zod";

const router: IRouter = Router();

// GET /menu/items/:id/ratings
router.get("/menu/items/:id/ratings", async (req, res): Promise<void> => {
  const raw = Array.isArray(req.params.id) ? req.params.id[0] : req.params.id;
  const params = ListItemRatingsParams.safeParse({ id: parseInt(raw, 10) });
  if (!params.success) {
    res.status(400).json({ error: params.error.message });
    return;
  }

  const ratings = await db
    .select()
    .from(itemRatingsTable)
    .where(eq(itemRatingsTable.menuItemId, params.data.id))
    .orderBy(itemRatingsTable.createdAt);

  const mapped = ratings.map((r) => ({
    ...r,
    createdAt: r.createdAt.toISOString(),
  }));

  res.json(ListItemRatingsResponse.parse(mapped));
});

// POST /menu/items/:id/ratings
router.post("/menu/items/:id/ratings", async (req, res): Promise<void> => {
  const raw = Array.isArray(req.params.id) ? req.params.id[0] : req.params.id;
  const params = CreateItemRatingParams.safeParse({ id: parseInt(raw, 10) });
  if (!params.success) {
    res.status(400).json({ error: params.error.message });
    return;
  }

  const body = CreateItemRatingBody.safeParse(req.body);
  if (!body.success) {
    res.status(400).json({ error: body.error.message });
    return;
  }

  // Verify item exists
  const [item] = await db
    .select({ id: menuItemsTable.id })
    .from(menuItemsTable)
    .where(eq(menuItemsTable.id, params.data.id));

  if (!item) {
    res.status(404).json({ error: "Menu item not found" });
    return;
  }

  const [rating] = await db
    .insert(itemRatingsTable)
    .values({
      menuItemId: params.data.id,
      customerName: body.data.customerName,
      rating: body.data.rating,
      comment: body.data.comment,
    })
    .returning();

  res.status(201).json(
    CreateItemRatingResponse.parse({
      ...rating,
      createdAt: rating.createdAt.toISOString(),
    }),
  );
});

export default router;
