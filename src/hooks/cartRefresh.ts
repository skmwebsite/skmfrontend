import type { TProduct, TSpiceLevel } from "../api/type";
import { generateHash, getMaxItemCount, type Item } from "./useCart";

export type CartRefreshResult = {
  items: Item[];
  changed: boolean;
  priceChanges: { title: string; from: number; to: number }[];
  removed: string[];
  capped: { title: string; quantity: number }[];
};

type StoredSpiceLevel = {
  id: number;
  level: number;
  price: number;
  quantity_in_gm: string;
};

const roundPrice = (value: number) => Math.round(value * 100) / 100;

const getSpiceCharge = (price: number, quantityInGm: string | number) =>
  price > 0 && (parseFloat(String(quantityInGm)) || 0) > 0 ? price : 0;

export const refreshCartItems = (
  items: Item[],
  products: TProduct[],
): CartRefreshResult => {
  const productsById = new Map(products.map((product) => [product.id, product]));
  const result: CartRefreshResult = {
    items: [],
    changed: false,
    priceChanges: [],
    removed: [],
    capped: [],
  };

  for (const item of items) {
    if (item.isFreeItem) continue;

    const product = productsById.get(Number(item.id));
    const variant =
      item.variantId === undefined
        ? undefined
        : product?.variants.find((candidate) => candidate.id === item.variantId);
    const spiceLevel = item.spiceLevel as StoredSpiceLevel | undefined;
    const knownSpiceLevels = variant?.spice_levels;
    const currentSpice: TSpiceLevel | undefined =
      spiceLevel && Array.isArray(knownSpiceLevels)
        ? knownSpiceLevels.find((level) => level.id === spiceLevel.id)
        : undefined;

    if (
      !product ||
      (item.variantId !== undefined && !variant) ||
      (spiceLevel && Array.isArray(knownSpiceLevels) && !currentSpice)
    ) {
      result.removed.push(item.title);
      result.changed = true;
      continue;
    }

    const updated: Item = { ...item, max_quantity: product.max_quantity || 15 };

    if (variant) {
      updated.variantBasePrice = variant.price;
      updated.variantName = String(variant.formatted_name || variant.name || "");
      updated.variantUnit = variant.formatted_unit || variant.unit || "";
    }

    if (spiceLevel && currentSpice) {
      updated.spiceLevel = {
        id: currentSpice.id,
        level: currentSpice.level,
        price: currentSpice.price,
        quantity_in_gm: currentSpice.quantity_in_gm || "0",
      };
    }

    if (variant && !item.hasCustomizedIngredients) {
      const isPlainLine = !spiceLevel && item.grinding !== "Yes";
      let nextPrice = item.price;

      if (isPlainLine) {
        nextPrice = variant.price;
      } else if (typeof item.variantBasePrice === "number") {
        const spiceDelta =
          spiceLevel && currentSpice
            ? getSpiceCharge(currentSpice.price, currentSpice.quantity_in_gm) -
              getSpiceCharge(spiceLevel.price, spiceLevel.quantity_in_gm)
            : 0;
        nextPrice = item.price + (variant.price - item.variantBasePrice) + spiceDelta;
      }

      nextPrice = roundPrice(nextPrice);
      if (Math.abs(nextPrice - item.price) >= 0.01) {
        result.priceChanges.push({
          title: item.title,
          from: item.price,
          to: nextPrice,
        });
        updated.price = nextPrice;
      }
    }

    const maxCount = getMaxItemCount(updated);
    if (maxCount > 0 && updated.quantity > maxCount) {
      updated.quantity = maxCount;
      result.capped.push({ title: item.title, quantity: maxCount });
    }

    updated.itemId = generateHash(updated);
    if (JSON.stringify(updated) !== JSON.stringify(item)) {
      result.changed = true;
    }
    result.items.push(updated);
  }

  return result;
};
