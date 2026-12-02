import meta from "./photo-meta.json";

// Fotografias HD geradas por scripts/prepare-photos.mjs a partir dos originais.
export type PhotoName = keyof typeof meta;
export type MediaPhoto = { src: string; width: number; height: number; blurDataURL: string };

export const hd = (name: PhotoName): MediaPhoto => meta[name];
export const isPortrait = (photo: { width: number; height: number }) => photo.height > photo.width;
