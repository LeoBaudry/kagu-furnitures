// Images optimisées par Astro (src/assets) : on les retrouve par leur nom de fichier
import type { ImageMetadata } from 'astro';

const charger = (files: Record<string, { default: ImageMetadata }>) =>
  Object.fromEntries(Object.entries(files).map(([p, m]) => [p.split('/').pop()!.replace('.webp', ''), m.default]));

const fleurs = charger(import.meta.glob('./assets/fleurs/*.webp', { eager: true }));
const meubles = charger(import.meta.glob('./assets/meubles/*.webp', { eager: true }));

export const fleur = (nom: string) => fleurs[nom];
export const meuble = (nom: string) => meubles[nom];
