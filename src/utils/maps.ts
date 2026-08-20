/**
 * Maps Utilities for S EVENTS Platform
 * Generates direct Google Maps search & direction links without requiring paid API keys.
 */

export const getMapsSearchUrl = (query: string): string => {
  const encodedQuery = encodeURIComponent(query);
  return `https://www.google.com/maps/search/?api=1&query=${encodedQuery}`;
};

export const getDirectionsUrl = (destination: string, origin?: string): string => {
  const encodedDest = encodeURIComponent(destination);
  if (origin) {
    const encodedOrigin = encodeURIComponent(origin);
    return `https://www.google.com/maps/dir/?api=1&origin=${encodedOrigin}&destination=${encodedDest}`;
  }
  return `https://www.google.com/maps/dir/?api=1&destination=${encodedDest}`;
};
