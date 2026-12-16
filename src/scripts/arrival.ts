// Résolue quand la page est découverte (fin du rideau de transition, ou tout de suite)
export let resolveArrival: () => void = () => {};
export const arrival = new Promise<void>((r) => (resolveArrival = r));
