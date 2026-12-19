import fs from "node:fs";
import path from "node:path";

import { PRODUCTS } from "@/data/products";

export function getAvailableProductImageMap(): Record<string, boolean> {
  const publicDir = path.join(process.cwd(), "public");
  const result: Record<string, boolean> = {};

  for (const product of PRODUCTS) {
    const relativePath = product.image.replace(/^\/+/, "");
    const fullPath = path.join(publicDir, relativePath);
    result[product.id] = fs.existsSync(fullPath);
  }

  return result;
}
