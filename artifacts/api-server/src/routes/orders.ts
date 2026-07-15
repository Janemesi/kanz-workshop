import { Router, type IRouter } from "express";
import { eq } from "drizzle-orm";
import { db, ordersTable, orderItemsTable, menuItemsTable } from "@workspace/db";
import {
  CreateOrderBody,
  CreateOrderResponse,
  GetOrderParams,
  GetOrderResponse,
} from "@workspace/api-zod";

const router: IRouter = Router();

// POST /orders
router.post("/orders", async (req, res): Promise<void> => {
  const body = CreateOrderBody.safeParse(req.body);
  if (!body.success) {
    res.status(400).json({ error: body.error.message });
    return;
  }

  // Fetch all requested menu items to validate and get prices
  const menuItemIds = body.data.items.map((i) => i.menuItemId);
  const menuItems = await db
    .select()
    .from(menuItemsTable)
    .where(
      menuItemIds.length === 1
        ? eq(menuItemsTable.id, menuItemIds[0])
        : eq(menuItemsTable.id, menuItemIds[0]), // fallback; will use in-clause below
    );

  // Fetch all items individually for simplicity
  const itemMap = new Map<number, { name: string; price: string }>();
  for (const id of menuItemIds) {
    const [item] = await db
      .select({ id: menuItemsTable.id, name: menuItemsTable.name, price: menuItemsTable.price })
      .from(menuItemsTable)
      .where(eq(menuItemsTable.id, id));
    if (item) {
      itemMap.set(item.id, { name: item.name, price: item.price as string });
    }
  }

  // Validate all items exist
  for (const orderItem of body.data.items) {
    if (!itemMap.has(orderItem.menuItemId)) {
      res.status(400).json({ error: `Menu item ${orderItem.menuItemId} not found` });
      return;
    }
  }

  // Calculate total
  let totalAmount = 0;
  for (const orderItem of body.data.items) {
    const menuItem = itemMap.get(orderItem.menuItemId)!;
    totalAmount += parseFloat(menuItem.price) * orderItem.quantity;
  }

  // Insert order
  const [order] = await db
    .insert(ordersTable)
    .values({
      type: body.data.type,
      customerName: body.data.customerName,
      email: body.data.email,
      phone: body.data.phone,
      eventDate: body.data.eventDate,
      guestCount: body.data.guestCount,
      notes: body.data.notes,
      status: "pending",
      totalAmount: totalAmount.toFixed(2),
    })
    .returning();

  // Insert order items
  const insertedItems = [];
  for (const orderItem of body.data.items) {
    const menuItem = itemMap.get(orderItem.menuItemId)!;
    const [inserted] = await db
      .insert(orderItemsTable)
      .values({
        orderId: order.id,
        menuItemId: orderItem.menuItemId,
        name: menuItem.name,
        quantity: orderItem.quantity,
        priceAtOrder: menuItem.price,
      })
      .returning();
    insertedItems.push({
      menuItemId: inserted.menuItemId,
      name: inserted.name,
      quantity: inserted.quantity,
      priceAtOrder: parseFloat(inserted.priceAtOrder as string),
    });
  }

  res.status(201).json(
    CreateOrderResponse.parse({
      ...order,
      totalAmount: parseFloat(order.totalAmount as string),
      eventDate: order.eventDate,
      createdAt: order.createdAt.toISOString(),
      items: insertedItems,
    }),
  );
});

// GET /orders/:id
router.get("/orders/:id", async (req, res): Promise<void> => {
  const raw = Array.isArray(req.params.id) ? req.params.id[0] : req.params.id;
  const params = GetOrderParams.safeParse({ id: parseInt(raw, 10) });
  if (!params.success) {
    res.status(400).json({ error: params.error.message });
    return;
  }

  const [order] = await db
    .select()
    .from(ordersTable)
    .where(eq(ordersTable.id, params.data.id));

  if (!order) {
    res.status(404).json({ error: "Order not found" });
    return;
  }

  const orderItems = await db
    .select()
    .from(orderItemsTable)
    .where(eq(orderItemsTable.orderId, order.id));

  res.json(
    GetOrderResponse.parse({
      ...order,
      totalAmount: parseFloat(order.totalAmount as string),
      eventDate: order.eventDate,
      createdAt: order.createdAt.toISOString(),
      items: orderItems.map((oi) => ({
        menuItemId: oi.menuItemId,
        name: oi.name,
        quantity: oi.quantity,
        priceAtOrder: parseFloat(oi.priceAtOrder as string),
      })),
    }),
  );
});

export default router;
