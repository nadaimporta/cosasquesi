"use client";

import Image from "next/image";
import Link from "next/link";
import type { Product } from "@/lib/types";
import { formatPrice } from "@/lib/utils";
import { CATEGORIES } from "@/lib/categories";
import { StaffPickBadge } from "./StaffPickBadge";

interface ProductCardProps {
  product: Product;
}

export function ProductCard({ product }: ProductCardProps) {
  const detailUrl = `/productos/${product.slug}`;

  return (
    <article className="group flex flex-col gap-4">
      {/* Image */}
      <Link
        href={detailUrl}
        aria-label={`Ver ${product.brand} ${product.name}`}
        className="relative aspect-square bg-white overflow-hidden rounded-2xl block"
      >
        {product.images[0] && (
          <Image
              src={product.images[0].src}
              alt={product.images[0].alt}
              fill
              className={`object-contain transition-transform duration-300 group-hover:scale-105 ${product.slug === "zubi-pouch-sotogrande" ? "p-10 object-center" : product.slug === "marvis-classic-strong-mint" ? "p-[20%]" : product.slug === "despertador-braun-bc02" ? "p-[20%]" : product.slug === "fujifilm-x100vi" ? "p-[15%]" : product.slug === "apple-airpods-pro-3" ? "p-[20%]" : product.slug === "the-koln-concert-keith-jarrett" ? "p-[15%]" : product.slug === "alessi-tetera-9093" ? "p-[15%]" : product.slug === "stanley-termo-cafe-go" ? "p-[20%]" : product.slug === "normann-krenit-skal" ? "p-[25%]" : product.slug === "acne-studios-par-frederic-malle" ? "p-[17%]" : "p-10"}`}
              sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
            />
        )}
        {product.staffPick && (
          <div className="absolute top-3 left-3">
            <StaffPickBadge />
          </div>
        )}
        {product.draft && (
          <span className="absolute top-3 right-3 rounded-full bg-ink px-2.5 py-1 text-[10px] uppercase tracking-widest text-white">
            Borrador
          </span>
        )}
      </Link>

      {/* Meta */}
      <div className="flex flex-col gap-1">
        <div className="flex items-center justify-between gap-2">
          <Link
            href={`/categorias/${product.category}`}
            className="text-[11px] uppercase tracking-widest text-stone hover:text-ink transition-colors"
          >
            {CATEGORIES[product.category]}
          </Link>
          <div className="flex items-center gap-1.5">
            {product.originalPrice && (
              <span className="text-[11px] text-stone line-through">
                {formatPrice(product.originalPrice, product.currency)}
              </span>
            )}
            <span className="text-sm font-medium text-ink">
              {formatPrice(product.price, product.currency)}
            </span>
          </div>
        </div>

        <Link
          href={detailUrl}
          className="text-sm font-medium text-ink leading-snug hover:opacity-70 transition-opacity"
        >
          <span className="text-stone text-[11px] uppercase tracking-widest mr-1">
            {product.brand}
          </span>
          {product.name}
        </Link>
      </div>
    </article>
  );
}
