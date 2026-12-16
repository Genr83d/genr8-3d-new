import { products } from "./products";
import type { ProductCategoryId } from "../types/content";

export type GalleryCategory = ProductCategoryId | "other";

export type GalleryImage = {
  id: string;
  category: GalleryCategory;
  src: string;
  alt: string;
};

const categories: { id: GalleryCategory; label: string }[] = [
  { id: "clocks", label: "Clocks" },
  { id: "pins", label: "Pins & badges" },
  { id: "keyrings", label: "Keyrings" },
  { id: "3d-prints", label: "3D prints" },
  { id: "plaques", label: "Plaques" },
  { id: "signs", label: "Signs" },
  { id: "school-furniture", label: "Furniture" },
  { id: "other", label: "Other" },
];

/** Photos of pieces that have no title in the product catalogue. */
const untitledProductImages: GalleryImage[] = [
  {
    id: "photo-panelled-cabinet-detail",
    category: "school-furniture",
    src: "/products/furniture/panelled-cabinet-detail.webp",
    alt: "Close-up of a light panelled cabinet door, dark frame, and open shelves on the original workshop bench",
  },
  {
    id: "photo-cedar-bed-angle",
    category: "school-furniture",
    src: "/products/furniture/cedar-bed-angle.webp",
    alt: "Angled view of a carved Jamaican cedar bed frame in a neutral studio setting",
  },
  {
    id: "photo-cabinet-front",
    category: "other",
    src: "/products/other/cabinet-front.webp",
    alt: "Front view of a wooden twelve-drawer cabinet with engraved values",
  },
  {
    id: "photo-cabinet-angle",
    category: "other",
    src: "/products/other/cabinet-angle.webp",
    alt: "Angled view of a wooden twelve-drawer cabinet with engraved values",
  },
  {
    id: "photo-peer-counsellor-badges",
    category: "pins",
    src: "/products/pins/peer-counsellor-badges.webp",
    alt: "Anchovy Primary School peer counsellor badges",
  },
  {
    id: "photo-lantern-pins",
    category: "pins",
    src: "/products/pins/lantern-pins.webp",
    alt: "Round wooden lantern pins with engraved lettering",
  },
  {
    id: "photo-business-club-badges",
    category: "pins",
    src: "/products/pins/business-club-badges.webp",
    alt: "Business Club member and leadership badges",
  },
  {
    id: "photo-cornwall-crocz-badge",
    category: "pins",
    src: "/products/pins/cornwall-crocz-badge.webp",
    alt: "Cornwall College CROCZ swim club badge",
  },
  {
    id: "photo-technical-design-badges",
    category: "pins",
    src: "/products/pins/technical-design-badges.webp",
    alt: "M.A.H.S Technical Design Society cog-shaped badges",
  },
  {
    id: "photo-prefect-badges",
    category: "pins",
    src: "/products/pins/prefect-badges.webp",
    alt: "John Rollins Success prefect badges",
  },
];

/** Every photo, mixed so neighbouring tiles come from different categories. */
export const galleryImages: GalleryImage[] = (() => {
  const all: GalleryImage[] = [
    ...products.flatMap((product) =>
      product.image
        ? [{ id: product.id, category: product.category, src: product.image, alt: product.name }]
        : [],
    ),
    ...untitledProductImages,
  ];
  const groups = categories.map((category) => all.filter((image) => image.category === category.id));
  const longest = Math.max(...groups.map((group) => group.length));
  return Array.from({ length: longest }, (_, index) => groups.flatMap((group) => group[index] ?? [])).flat();
})();

/** Categories that have at least one photo. */
export const galleryCategories = categories.filter((category) =>
  galleryImages.some((image) => image.category === category.id),
);
