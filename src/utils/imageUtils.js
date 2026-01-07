// Utility function to get image path for Vite
export const getImagePath = (imageSrc) => {
  if (!imageSrc) return null;
  
  try {
    // For Vite, we need to use dynamic import or construct the path correctly
    // Using a relative path from the public/assets or src/assets
    // In Vite, assets in src/assets need to be imported or accessed via /src/assets/
    const basePath = import.meta.env.BASE_URL || '/';
    // Remove leading slash if present and construct path
    const cleanPath = imageSrc.startsWith('/') ? imageSrc.slice(1) : imageSrc;
    return `${basePath}src/assets/img/${cleanPath}`;
  } catch (error) {
    console.error("Error loading image:", imageSrc, error);
    return null;
  }
};

// Alternative: Use dynamic import (better for Vite)
export const getImagePathVite = async (imageSrc) => {
  if (!imageSrc) return null;
  
  try {
    // This approach uses dynamic import which works better with Vite
    const imageModule = await import(`../assets/img/${imageSrc}`);
    return imageModule.default;
  } catch (error) {
    console.error("Error loading image:", imageSrc, error);
    return null;
  }
};

