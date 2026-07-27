// Export function to get colors for Tailwind config
export const getTailwindColors = async () => {
  try {
    // Use string concatenation to avoid TypeScript path resolution
    const modulePath = '../build/tailwind/' + 'colors.ts';
    const { colors } = await import(modulePath);
    return colors;
  } catch (error) {
    console.warn('Generated tokens not found. Run `yarn build:tokens` first.');
    return {};
  }
};

// Export generated colors
export const getGeneratedColors = async () => {
  try {
    const modulePath = '../build/tailwind/' + 'colors.ts';
    const { colors } = await import(modulePath);
    return colors;
  } catch (error) {
    return {};
  }
};

// Synchronous version for build-time usage
export const getTailwindColorsSync = () => {
  try {
    // Use eval to avoid TypeScript compilation issues
    const requireFunc = eval('require');
    const modulePath = '../build/tailwind/' + 'colors.ts';
    const colorsModule = requireFunc(modulePath);
    return colorsModule.colors || {};
  } catch (error) {
    console.warn('Generated tokens not found. Run `yarn build:tokens` first.');
    return {};
  }
};

// Export types
export interface ColorToken {
  [key: string]: string | ColorToken;
}

export interface DesignTokens {
  colors: ColorToken;
}
