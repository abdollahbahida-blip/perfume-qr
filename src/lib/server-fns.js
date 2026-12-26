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
  whatsapp_number: z.string().trim().min(6).max(30),
  city: z.string().max(80).default(""),
  address: z.string().max(200).default(""),
  hours: z.string().max(60).default(""),
  map_url: z.string().max(700).default(""),
  instagram: z.string().max(160).default(""),
  currency: z.enum(["MAD", "EUR", "USD", "GBP", "AED"]).default("MAD"),
});

const productInput = z.object({
  name: z.string().trim().min(1).max(120),
  brand: z.string().max(80).default(""),
  family: z.string().max(40).default(""),
  notes: z.string().max(240).default(""),
  notes_fr: z.string().max(400).default(""),
  notes_ar: z.string().max(400).default(""),
  description: z.string().max(1500).default(""),
  price: z.coerce.number().min(0).max(1000000).optional(),
  old_price: z.number().min(0).max(1000000).nullable().optional(),
  size: z.string().max(40).default(""),
  image_url: z.string().max(700).default(""),
  in_stock: z.boolean().default(true),
  featured: z.boolean().default(false),
  best_seller: z.boolean().default(false),
  new_arrival: z.boolean().optional(),
});

const items = (page) => page?.items ?? (Array.isArray(page) ? page : []);

async function countsByShop(base44, shops, aggregate) {
  const map = {};
  if (aggregate) {
    const result = await base44.entities.Product.aggregate({ query: {}, groupBy: "shop_id" });
    for (const row of result?.rows ?? []) map[row.shop_id] = row.count;
    return map;
  }
  // A store owner's counts stay inside their own boutiques, read through their rules.
  const counts = await Promise.all(
    shops.map((shop) => base44.entities.Product.count({ shop_id: shop.id })),
  );
  shops.forEach((shop, index) => {
    map[shop.id] = counts[index] ?? 0;
  });
  return map;
}

// A boutique belongs to its assigned owner (owner_email) and to whoever created it.
// Super Admins reach every boutique; everyone else only their own.
export function canManageShop(shop, user) {
  return (
    user.role === "admin" ||
    shop.created_by_id === user.id ||
    (Boolean(shop.owner_email) &&
      shop.owner_email.toLowerCase() === String(user.email ?? "").toLowerCase())
  );
}

async function shopForUser(base44, user, shopId) {
  const shop = await base44.entities.Shop.get(shopId);
  if (!canManageShop(shop, user)) {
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
  const counts = await countsByShop(base44, shops, true);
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
    const categories = items(
      await base44.entities.Category.filter({ shop_id: shop.id }, { sort: "position", limit: 100 }),
    );
    return { shop, products, categories };
  });

export const listMyShops = createServerFn({ method: "GET" })
  .middleware([requireUser])
  .handler(async ({ context }) => {
    const base44 = context.getBase44();
    const query =
      context.user.role === "admin"
        ? {}
        : {
            $or: [
              { created_by_id: context.user.id },
              { owner_email: context.user.email },
            ],
          };
    const shops = items(await base44.entities.Shop.filter(query, { sort: "-created_date", limit: 200 }));
    const counts = await countsByShop(base44, shops, context.user.role === "admin");
    return shops.map((shop) => ({ ...shop, product_count: counts[shop.id] ?? 0 }));
  });

export const getShopDetail = createServerFn({ method: "GET" })
  .middleware([requireUser])
  .validator(z.object({ shopId: z.string().min(1) }))
  .handler(async ({ data, context }) => {
    const base44 = context.getBase44();
    // A store owner only ever opens their own boutique. Anyone else gets null, and the
    // route sends them back to their dashboard instead of failing the whole page.
    const shop = await base44.entities.Shop.get(data.shopId).catch((error) => {
      if (error?.status === 404) return null;
      throw error;
    });
    if (!shop || !canManageShop(shop, context.user)) return null;
    const products = items(
      await base44.entities.Product.filter({ shop_id: shop.id }, { limit: 300 }),
    );
    const categories = items(
      await base44.entities.Category.filter({ shop_id: shop.id }, { sort: "position", limit: 100 }),
    );

    const since = new Date(Date.now() - 30 * 24 * 60 * 60 * 1000).toISOString();
    const [visits, whatsapps, visits30, whatsapps30] = await Promise.all([
      base44.entities.StoreEvent.count({ shop_id: shop.id, type: "visit" }),
      base44.entities.StoreEvent.count({ shop_id: shop.id, type: "whatsapp" }),
      base44.entities.StoreEvent.count({
        shop_id: shop.id,
        type: "visit",
        created_date: { $gte: since },
      }),
      base44.entities.StoreEvent.count({
        shop_id: shop.id,
        type: "whatsapp",
        created_date: { $gte: since },
      }),
    ]);

    return {
      shop,
      products,
      categories,
      analytics: { visits, whatsapps, visits30, whatsapps30 },
    };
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
    return await base44.asServiceRole.entities.Shop.update(data.shopId, {
      featured: data.featured,
    });
  });

export const createCategory = createServerFn({ method: "POST" })
  .middleware([requireUser])
  .validator(z.object({ shopId: z.string().min(1), name: z.string().trim().min(1).max(40) }))
  .handler(async ({ data, context }) => {
    const base44 = context.getBase44();
    const shop = await shopForUser(base44, context.user, data.shopId);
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
      owner_email: shop.owner_email || context.user.email,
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
    return await base44.entities.Shop.create({
      ...data,
      owner_email: context.user.email,
      active: true,
      featured: false,
    });
  });

export const updateShop = createServerFn({ method: "POST" })
  .middleware([requireUser])
  .validator(shopInput.extend({ shopId: z.string().min(1), active: z.boolean().default(true) }))
  .handler(async ({ data, context }) => {
    const base44 = context.getBase44();
    await shopForUser(base44, context.user, data.shopId);
    await assertSlugFree(base44, data.slug, data.shopId);
    const { shopId, ...values } = data;
    // Ownership is verified above; the service-role write keeps an assigned owner
    // (who did not create the record) able to edit their own boutique.
    return await base44.asServiceRole.entities.Shop.update(shopId, values);
  });

export const setShopActive = createServerFn({ method: "POST" })
  .middleware([requireUser])
  .validator(z.object({ shopId: z.string().min(1), active: z.boolean() }))
  .handler(async ({ data, context }) => {
    const base44 = context.getBase44();
    await shopForUser(base44, context.user, data.shopId);
    return await base44.asServiceRole.entities.Shop.update(data.shopId, { active: data.active });
  });

export const deleteShop = createServerFn({ method: "POST" })
  .middleware([requireUser])
  .validator(z.object({ shopId: z.string().min(1) }))
  .handler(async ({ data, context }) => {
    const base44 = context.getBase44();
    await shopForUser(base44, context.user, data.shopId);
    const service = base44.asServiceRole;
    await service.entities.Product.deleteMany({ shop_id: data.shopId });
    await service.entities.Category.deleteMany({ shop_id: data.shopId });
    await service.entities.Shop.delete(data.shopId);
    return { ok: true };
  });

export const createProduct = createServerFn({ method: "POST" })
  .middleware([requireUser])
  .validator(productInput.extend({ shopId: z.string().min(1) }))
  .handler(async ({ data, context }) => {
    const base44 = context.getBase44();
    const shop = await shopForUser(base44, context.user, data.shopId);
    const { shopId, ...values } = data;
    return await base44.entities.Product.create({
      ...values,
      shop_id: shopId,
      owner_email: shop.owner_email || context.user.email,
    });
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
    const counts = await countsByShop(base44, shops, true);
    const [visits, whatsapps] = await Promise.all([
      base44.entities.StoreEvent.aggregate({ query: { type: "visit" }, groupBy: "shop_id" }),
      base44.entities.StoreEvent.aggregate({ query: { type: "whatsapp" }, groupBy: "shop_id" }),
    ]);
    const byShop = (rows) =>
      Object.fromEntries((rows ?? []).map((row) => [row.shop_id, row.count]));
    const visitMap = byShop(visits?.rows);
    const whatsappMap = byShop(whatsapps?.rows);
    return shops.map((shop) => ({
      ...shop,
      product_count: counts[shop.id] ?? 0,
      visits: visitMap[shop.id] ?? 0,
      whatsapps: whatsappMap[shop.id] ?? 0,
    }));
  });

/* ------------------------------------------------------------------ *
 * Bulk perfume image import (Super Admin)
 * ------------------------------------------------------------------ */

const clamp01 = (value) => Math.min(1, Math.max(0, Number(value) || 0));

const normalizeName = (value) =>
  String(value ?? "")
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .toLowerCase()
    .replace(/[^a-z0-9\u0600-\u06ff]/g, "");

const SHELF_SCHEMA = {
  type: "object",
  properties: {
    image_width: { type: "number" },
    image_height: { type: "number" },
    perfumes: {
      type: "array",
      items: {
        type: "object",
        properties: {
          name: { type: "string" },
          brand: { type: "string" },
          readable: { type: "boolean" },
          box: {
            type: "object",
            properties: {
              x: { type: "number" },
              y: { type: "number" },
              width: { type: "number" },
              height: { type: "number" },
            },
            required: ["x", "y", "width", "height"],
          },
        },
        required: ["name", "brand", "box"],
      },
    },
  },
  required: ["image_width", "image_height", "perfumes"],
};

const assertAdmin = (user) => {
  if (user.role !== "admin") {
    throw Object.assign(new Error("Admins only."), { status: 403 });
  }
};

// Finds every individual perfume on a shelf photo and returns one tight
// bounding box per product (fractions of the image) plus the label it reads.
export const analyzeShelfPhoto = createServerFn({ method: "POST" })
  .middleware([requireUser])
  .validator(z.object({ image_url: z.string().min(8).max(1200) }))
  .handler(async ({ data, context }) => {
    assertAdmin(context.user);
    const base44 = context.getBase44().asServiceRole;

    const prompt = `You are cataloguing a shelf photograph of a perfume boutique.

Find EVERY individual perfume product that is physically visible and separable on the shelves: each bottle, each flacon, and each perfume box or gift set that stands on its own.

First report the pixel size of the image you are looking at: image_width and image_height.

For each product return:
- box: the bounding box of THAT single product, in the SAME pixel space as image_width and image_height (x and y are the left and top edge, width and height its size). The box must cover the whole product, from the very top of its cap to the very bottom of its base, plus a small margin, and must contain exactly one product: never two products, never an entire shelf, never the whole photo.
- name: the product name printed on the bottle or box, transcribed exactly as printed. If the label is not legible, return an empty string. Never guess, never translate, never invent a name.
- brand: the perfume house or brand printed on the product, exactly as printed; empty string when not legible.
- readable: true only when you could actually read the name on the product.

Rules:
- Do not skip products standing close together: return one entry per distinct product.
- Do not return the same product twice.
- Ignore price stickers, the wooden shelving, reflections, ceiling lights and unrelated objects.
- Order the entries from the top of the image to the bottom, then left to right.
- A photo of 20 to 40 products must return 20 to 40 entries.`;

    const result = await base44.integrations.Core.InvokeLLM({
      prompt,
      file_urls: [data.image_url],
      response_json_schema: SHELF_SCHEMA,
    });

    // Models answer either in fractions or in pixels of the frame they saw; both
    // are normalised to fractions of the photo so the browser can crop it.
    const found = (Array.isArray(result?.perfumes) ? result.perfumes : []).filter((item) => item?.box);
    const frameWidth = Number(result?.image_width) || 0;
    const frameHeight = Number(result?.image_height) || 0;
    const fractional = found.every((item) =>
      [item.box.x, item.box.y, item.box.width, item.box.height].every((n) => Number(n) <= 1),
    );
    const maxX = Math.max(1, ...found.map((item) => (Number(item.box.x) || 0) + (Number(item.box.width) || 0)));
    const maxY = Math.max(1, ...found.map((item) => (Number(item.box.y) || 0) + (Number(item.box.height) || 0)));
    const scaleX = fractional ? 1 : frameWidth || maxX;
    const scaleY = fractional ? 1 : frameHeight || maxY;

    const perfumes = found
      .map((item, index) => {
        const box = {
          x: clamp01((Number(item.box.x) || 0) / scaleX),
          y: clamp01((Number(item.box.y) || 0) / scaleY),
          width: clamp01((Number(item.box.width) || 0) / scaleX),
          height: clamp01((Number(item.box.height) || 0) / scaleY),
        };
        return {
          key: `${index}-${Math.round(box.x * 1000)}-${Math.round(box.y * 1000)}`,
          name: String(item.name ?? "").trim().slice(0, 120),
          brand: String(item.brand ?? "").trim().slice(0, 80),
          readable: item.readable !== false,
          box,
        };
      })
      .filter((item) => item.box.width > 0.005 && item.box.height > 0.005)
      .slice(0, 80);

    return { perfumes };
  });

// Turns one cropped bottle into a clean studio product shot. The crop is passed
// as the reference so the design is preserved; the caller keeps the crop as a
// fallback when this fails.
export const studioProductShot = createServerFn({ method: "POST" })
  .middleware([requireUser])
  .validator(z.object({ image_url: z.string().min(8).max(1200), name: z.string().max(120).default("") }))
  .handler(async ({ data, context }) => {
    assertAdmin(context.user);
    const base44 = context.getBase44().asServiceRole;

    const label = data.name ? ` ("${data.name}")` : "";
    const prompt = `Take the single perfume product${label} shown in this reference image and produce a clean luxury product photograph of exactly that product.

Keep the product identical: same bottle or box shape, same cap, same label text and logo, same colours, same proportions. Do not redesign it, do not change its wording, do not add other products.

Place it centred on a deep charcoal studio backdrop with a soft warm gold glow behind it, standing on a glossy black surface with a subtle reflection, professional commercial perfume photography, soft key light with a delicate gold rim light, sharp focus, the whole product visible with generous margin, vertical 4:5 composition. Remove the shelf, the background clutter and every other object. Single product only, no text overlays, no watermark, no collage.`;

    const result = await base44.integrations.Core.GenerateImage({
      prompt,
      existing_image_urls: [data.image_url],
    });

    return { url: result?.url ?? "" };
  });

// Saves the reviewed perfumes as products of one shop, skipping any name the
// catalogue already holds (case, accents and punctuation ignored).
export const importPerfumes = createServerFn({ method: "POST" })
  .middleware([requireUser])
  .validator(
    z.object({
      shopId: z.string().min(1),
      items: z
        .array(
          z.object({
            name: z.string().trim().min(1).max(120),
            brand: z.string().max(80).default(""),
            image_url: z.string().max(700).default(""),
          }),
        )
        .min(1)
        .max(120),
    }),
  )
  .handler(async ({ data, context }) => {
    const base44 = context.getBase44();
    const shop = await shopForUser(base44, context.user, data.shopId);
    const ownerEmail = shop.owner_email || context.user.email;

    const existing = items(
      await base44.entities.Product.filter({ shop_id: data.shopId }, { limit: 500 }),
    );
    const taken = new Set(existing.map((product) => normalizeName(product.name)));

    const rows = [];
    const skipped = [];
    for (const item of data.items) {
      const key = normalizeName(item.name);
      if (!key || taken.has(key)) {
        skipped.push(item.name);
        continue;
      }
      taken.add(key);
      rows.push({
        shop_id: data.shopId,
        owner_email: ownerEmail,
        name: item.name.trim(),
        brand: item.brand.trim(),
        family: "",
        notes: "",
        description: "",
        price: 0,
        size: "",
        image_url: item.image_url,
        in_stock: true,
        featured: false,
        best_seller: false,
        new_arrival: true,
      });
    }

    const created = rows.length ? await base44.entities.Product.bulkCreate(rows) : [];
    return { created: Array.isArray(created) ? created.length : 0, skipped };
  });

/* ------------------------------------------------------------------ *
 * Two-level roles — Super Admin and store owner
 * ------------------------------------------------------------------ */

// Super Admin only: hand a boutique to a store-owner account. Ownership is copied
// onto the boutique's perfumes and categories so row-level rules isolate them.
export const assignShopOwner = createServerFn({ method: "POST" })
  .middleware([requireUser])
  .validator(
    z.object({
      shopId: z.string().min(1),
      email: z
        .string()
        .trim()
        .max(160)
        .regex(/^[^@\s]+@[^@\s]+\.[^@\s]+$/, "Entrez une adresse e-mail valide."),
      invite: z.boolean().default(true),
    }),
  )
  .handler(async ({ data, context }) => {
    assertAdmin(context.user);
    const service = context.getBase44().asServiceRole;
    const email = data.email.toLowerCase();

    const shop = await service.entities.Shop.get(data.shopId);
    await service.entities.Shop.update(shop.id, { owner_email: email });
    await service.entities.Product.updateMany(
      { shop_id: shop.id },
      { $set: { owner_email: email } },
    );
    await service.entities.Category.updateMany(
      { shop_id: shop.id },
      { $set: { owner_email: email } },
    );

    let invited = false;
    if (data.invite) {
      try {
        await service.users.inviteUser(email, "user");
        invited = true;
      } catch (error) {
        // Already has an account or a pending invite: the assignment still stands.
        if (error?.status !== 400 && error?.status !== 409) throw error;
      }
    }
    return { ok: true, invited };
  });

// Public storefront tracking: visits and WhatsApp clicks, written with the service
// role so visitors need no account. Only the shop's public slug is accepted.
export const recordStoreEvent = createServerFn({ method: "POST" })
  .validator(
    z.object({
      slug: z.string().min(1).max(80),
      type: z.enum(["visit", "whatsapp"]),
    }),
  )
  .handler(async ({ data, context }) => {
    const service = context.getBase44().asServiceRole;
    const shop = items(
      await service.entities.Shop.filter({ slug: data.slug, active: true }, { limit: 1 }),
    )[0];
    if (!shop) return { ok: false };
    await service.entities.StoreEvent.create({
      shop_id: shop.id,
      type: data.type,
      owner_email: shop.owner_email || "",
    });
    return { ok: true };
  });

// Platform-wide figures for the Super Admin dashboard.
export const getPlatformAnalytics = createServerFn({ method: "GET" })
  .middleware([requireUser])
  .handler(async ({ context }) => {
    assertAdmin(context.user);
    const base44 = context.getBase44();
    const [shops, active, products, visits, whatsapps] = await Promise.all([
      base44.entities.Shop.count({}),
      base44.entities.Shop.count({ active: true }),
      base44.entities.Product.count({}),
      base44.entities.StoreEvent.count({ type: "visit" }),
      base44.entities.StoreEvent.count({ type: "whatsapp" }),
    ]);
    return { shops, active, products, visits, whatsapps };
  });

// The store a visitor arrived from on the login page: only its public name, so the
// owner recognises which boutique they are signing in to manage.
export const getShopLabel = createServerFn({ method: "GET" })
  .validator(z.object({ slug: z.string().min(1).max(80) }))
  .handler(async ({ data, context }) => {
    const shop = items(
      await context
        .getBase44()
        .entities.Shop.filter({ slug: data.slug, active: true }, { limit: 1 }),
    )[0];
    return shop ? { id: shop.id, name: shop.name } : null;
  });