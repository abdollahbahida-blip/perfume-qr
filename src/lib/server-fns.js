import { createServerFn } from "@tanstack/react-start";
import { z } from "zod";
import { requireUser } from "@/lib/auth-middleware";

const slugRegex = /^[a-z0-9]+(?:-[a-z0-9]+)*$/;

const shopInput = z.object({
  name: z.string().trim().min(2).max(80),
  slug: z.string().trim().min(2).max(60).regex(slugRegex, "Use lowercase letters, numbers and dashes"),
  tagline: z.string().max(160).default(""),
  description: z.string().max(2000).default(""),
  logo_url: z.string().max(700).default(""),
  cover_url: z.string().max(700).default(""),
  gallery_urls: z.array(z.string().max(700)).max(8).default([]),
  whatsapp_number: z.string().trim().min(6).max(30),
  city: z.string().max(80).default(""),
  address: z.string().max(200).default(""),
  hours: z.string().max(60).default(""),
  instagram: z.string().max(160).default(""),
  currency: z.enum(["MAD", "EUR", "USD", "GBP", "AED"]).default("MAD"),
});

const productInput = z.object({
  name: z.string().trim().min(1).max(120),
  brand: z.string().max(80).default(""),
  family: z.string().max(40).default(""),
  notes: z.string().max(240).default(""),
  description: z.string().max(1500).default(""),
  price: z.coerce.number().min(0).max(1000000),
  old_price: z.number().min(0).max(1000000).nullable().optional(),
  size: z.string().max(40).default(""),
  image_url: z.string().max(700).default(""),
  in_stock: z.boolean().default(true),
  featured: z.boolean().default(false),
  best_seller: z.boolean().default(false),
  new_arrival: z.boolean().optional(),
});

const items = (page) => page?.items ?? (Array.isArray(page) ? page : []);

async function countsByShop(base44) {
  const result = await base44.entities.Product.aggregate({ query: {}, groupBy: "shop_id" });
  const map = {};
  for (const row of result?.rows ?? []) map[row.shop_id] = row.count;
  return map;
}

async function shopForUser(base44, user, shopId) {
  const shop = await base44.entities.Shop.get(shopId);
  if (shop.created_by_id !== user.id && user.role !== "admin") {
    throw Object.assign(new Error("You do not have access to this boutique."), { status: 403 });
  }
  return shop;
}

async function assertSlugFree(base44, slug, exceptId) {
  const taken = items(await base44.entities.Shop.filter({ slug }, { limit: 2 })).find(
    (shop) => shop.id !== exceptId,
  );
  if (taken) {
    throw Object.assign(new Error("That boutique link is already taken."), { status: 409 });
  }
}

export const listPublicShops = createServerFn({ method: "GET" }).handler(async ({ context }) => {
  const base44 = context.getBase44();
  const shops = items(
    await base44.entities.Shop.filter({ active: true }, { sort: "-created_date", limit: 120 }),
  );
  if (!shops.length) return [];
  const counts = await countsByShop(base44);
  return shops.map((shop) => ({
    id: shop.id,
    name: shop.name,
    slug: shop.slug,
    tagline: shop.tagline ?? "",
    logo_url: shop.logo_url ?? "",
    cover_url: shop.cover_url ?? "",
    city: shop.city ?? "",
    product_count: counts[shop.id] ?? 0,
  }));
});

export const getStorefront = createServerFn({ method: "GET" })
  .validator(z.object({ slug: z.string().min(1).max(80) }))
  .handler(async ({ data, context }) => {
    const base44 = context.getBase44();
    const shop = items(
      await base44.entities.Shop.filter({ slug: data.slug, active: true }, { limit: 1 }),
    )[0];
    if (!shop) return null;
    const products = items(
      await base44.entities.Product.filter({ shop_id: shop.id }, { limit: 300 }),
    );
    return { shop, products };
  });

export const listMyShops = createServerFn({ method: "GET" })
  .middleware([requireUser])
  .handler(async ({ context }) => {
    const base44 = context.getBase44();
    const query = context.user.role === "admin" ? {} : { created_by_id: context.user.id };
    const shops = items(await base44.entities.Shop.filter(query, { sort: "-created_date", limit: 200 }));
    const counts = await countsByShop(base44);
    return shops.map((shop) => ({ ...shop, product_count: counts[shop.id] ?? 0 }));
  });

export const getShopDetail = createServerFn({ method: "GET" })
  .middleware([requireUser])
  .validator(z.object({ shopId: z.string().min(1) }))
  .handler(async ({ data, context }) => {
    const base44 = context.getBase44();
    const shop = await shopForUser(base44, context.user, data.shopId);
    const products = items(
      await base44.entities.Product.filter({ shop_id: shop.id }, { limit: 300 }),
    );
    const categories = items(
      await base44.entities.Category.filter({ shop_id: shop.id }, { sort: "position", limit: 100 }),
    );
    return { shop, products, categories };
  });

export const getPrimaryStorefront = createServerFn({ method: "GET" }).handler(async ({ context }) => {
  const base44 = context.getBase44();
  const shops = items(
    await base44.entities.Shop.filter({ active: true }, { sort: "-created_date", limit: 50 }),
  );
  if (!shops.length) return null;
  const shop = shops.find((item) => item.featured) ?? shops[0];
  const products = items(
    await base44.entities.Product.filter({ shop_id: shop.id }, { limit: 300 }),
  );
  return { shop, products };
});

export const setShopFeatured = createServerFn({ method: "POST" })
  .middleware([requireUser])
  .validator(z.object({ shopId: z.string().min(1), featured: z.boolean() }))
  .handler(async ({ data, context }) => {
    const base44 = context.getBase44();
    await shopForUser(base44, context.user, data.shopId);
    return await base44.entities.Shop.update(data.shopId, { featured: data.featured });
  });

export const createCategory = createServerFn({ method: "POST" })
  .middleware([requireUser])
  .validator(z.object({ shopId: z.string().min(1), name: z.string().trim().min(1).max(40) }))
  .handler(async ({ data, context }) => {
    const base44 = context.getBase44();
    await shopForUser(base44, context.user, data.shopId);
    const existing = items(
      await base44.entities.Category.filter({ shop_id: data.shopId }, { limit: 100 }),
    );
    const taken = existing.some(
      (category) => category.name.toLowerCase() === data.name.toLowerCase(),
    );
    if (taken) {
      throw Object.assign(new Error("Cette catégorie existe déjà."), { status: 409 });
    }
    return await base44.entities.Category.create({
      shop_id: data.shopId,
      name: data.name,
      position: existing.length,
    });
  });

export const renameCategory = createServerFn({ method: "POST" })
  .middleware([requireUser])
  .validator(z.object({ categoryId: z.string().min(1), name: z.string().trim().min(1).max(40) }))
  .handler(async ({ data, context }) => {
    const base44 = context.getBase44();
    const category = await base44.entities.Category.get(data.categoryId);
    await shopForUser(base44, context.user, category.shop_id);
    await base44.entities.Category.update(category.id, { name: data.name });
    await base44.entities.Product.updateMany(
      { shop_id: category.shop_id, family: category.name },
      { $set: { family: data.name } },
    );
    return { ok: true };
  });

export const deleteCategory = createServerFn({ method: "POST" })
  .middleware([requireUser])
  .validator(z.object({ categoryId: z.string().min(1) }))
  .handler(async ({ data, context }) => {
    const base44 = context.getBase44();
    const category = await base44.entities.Category.get(data.categoryId);
    await shopForUser(base44, context.user, category.shop_id);
    await base44.entities.Category.delete(category.id);
    return { ok: true };
  });

export const createShop = createServerFn({ method: "POST" })
  .middleware([requireUser])
  .validator(shopInput)
  .handler(async ({ data, context }) => {
    const base44 = context.getBase44();
    await assertSlugFree(base44, data.slug);
    return await base44.entities.Shop.create({ ...data, active: true, featured: false });
  });

export const updateShop = createServerFn({ method: "POST" })
  .middleware([requireUser])
  .validator(shopInput.extend({ shopId: z.string().min(1), active: z.boolean().default(true) }))
  .handler(async ({ data, context }) => {
    const base44 = context.getBase44();
    await shopForUser(base44, context.user, data.shopId);
    await assertSlugFree(base44, data.slug, data.shopId);
    const { shopId, ...values } = data;
    return await base44.entities.Shop.update(shopId, values);
  });

export const setShopActive = createServerFn({ method: "POST" })
  .middleware([requireUser])
  .validator(z.object({ shopId: z.string().min(1), active: z.boolean() }))
  .handler(async ({ data, context }) => {
    const base44 = context.getBase44();
    await shopForUser(base44, context.user, data.shopId);
    return await base44.entities.Shop.update(data.shopId, { active: data.active });
  });

export const deleteShop = createServerFn({ method: "POST" })
  .middleware([requireUser])
  .validator(z.object({ shopId: z.string().min(1) }))
  .handler(async ({ data, context }) => {
    const base44 = context.getBase44();
    await shopForUser(base44, context.user, data.shopId);
    await base44.entities.Product.deleteMany({ shop_id: data.shopId });
    await base44.entities.Shop.delete(data.shopId);
    return { ok: true };
  });

export const createProduct = createServerFn({ method: "POST" })
  .middleware([requireUser])
  .validator(productInput.extend({ shopId: z.string().min(1) }))
  .handler(async ({ data, context }) => {
    const base44 = context.getBase44();
    await shopForUser(base44, context.user, data.shopId);
    const { shopId, ...values } = data;
    return await base44.entities.Product.create({ ...values, shop_id: shopId });
  });

export const updateProduct = createServerFn({ method: "POST" })
  .middleware([requireUser])
  .validator(productInput.extend({ productId: z.string().min(1) }))
  .handler(async ({ data, context }) => {
    const base44 = context.getBase44();
    const product = await base44.entities.Product.get(data.productId);
    await shopForUser(base44, context.user, product.shop_id);
    const { productId, ...values } = data;
    return await base44.entities.Product.update(productId, values);
  });

export const setProductStock = createServerFn({ method: "POST" })
  .middleware([requireUser])
  .validator(z.object({ productId: z.string().min(1), in_stock: z.boolean() }))
  .handler(async ({ data, context }) => {
    const base44 = context.getBase44();
    const product = await base44.entities.Product.get(data.productId);
    await shopForUser(base44, context.user, product.shop_id);
    return await base44.entities.Product.update(data.productId, { in_stock: data.in_stock });
  });

export const setProductImage = createServerFn({ method: "POST" })
  .middleware([requireUser])
  .validator(z.object({ productId: z.string().min(1), image_url: z.string().max(700).default("") }))
  .handler(async ({ data, context }) => {
    const base44 = context.getBase44();
    const product = await base44.entities.Product.get(data.productId);
    await shopForUser(base44, context.user, product.shop_id);
    return await base44.entities.Product.update(data.productId, { image_url: data.image_url });
  });

export const deleteProduct = createServerFn({ method: "POST" })
  .middleware([requireUser])
  .validator(z.object({ productId: z.string().min(1) }))
  .handler(async ({ data, context }) => {
    const base44 = context.getBase44();
    const product = await base44.entities.Product.get(data.productId);
    await shopForUser(base44, context.user, product.shop_id);
    await base44.entities.Product.delete(data.productId);
    return { ok: true };
  });

export const listAllShops = createServerFn({ method: "GET" })
  .middleware([requireUser])
  .handler(async ({ context }) => {
    if (context.user.role !== "admin") {
      throw Object.assign(new Error("Admins only."), { status: 403 });
    }
    const base44 = context.getBase44();
    const shops = items(await base44.entities.Shop.list({ sort: "-created_date", limit: 300 }));
    const counts = await countsByShop(base44);
    return shops.map((shop) => ({ ...shop, product_count: counts[shop.id] ?? 0 }));
  });