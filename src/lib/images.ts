export type PlaceholderImage = {
  src: string;
  width: number;
  height: number;
};

/**
 * Deterministic placeholder photography. Same seed always returns the same
 * image, so galleries stay stable across renders/deploys. Swap for real
 * photography later by replacing the `src` on each data entry — width/height
 * stay meaningful either way since they describe the intended crop.
 */
export function placeholder(seed: string, width: number, height: number): PlaceholderImage {
  return {
    src: `https://picsum.photos/seed/${encodeURIComponent(seed)}/${width}/${height}`,
    width,
    height,
  };
}
