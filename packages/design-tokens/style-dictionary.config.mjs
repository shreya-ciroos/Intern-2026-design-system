import StyleDictionary from 'style-dictionary';
import fs from 'fs';
import path from 'path';

// Helper function to extract color value from mode metadata
function getColorValue(token, mode = 'light') {
  // Check if token has mode metadata
  if (token.$variable_metadata?.modes) {
    const modeValue = token.$variable_metadata.modes[mode];
    if (modeValue) {
      // Convert rgba string to hex if needed
      if (modeValue.startsWith('rgba(')) {
        // Simple rgba to hex conversion for the format rgba(r,g,b,a)
        const matches = modeValue.match(/rgba\((\d+),(\d+),(\d+),[\d.]+\)/);
        if (matches) {
          const r = parseInt(matches[1]);
          const g = parseInt(matches[2]);
          const b = parseInt(matches[3]);
          return `#${r.toString(16).padStart(2, '0')}${g.toString(16).padStart(2, '0')}${b
            .toString(16)
            .padStart(2, '0')}`;
        }
      }
      return modeValue;
    }
  }

  // Fallback to standard value/content
  return token.value || token.$value || token;
}

// Helper function to clean token path names
function cleanTokenPath(path) {
  return path.map((part) => part.replace(/^\$/, '').toLowerCase().replace(/_/g, '-'));
}

// Custom transform to convert token names to kebab-case for Tailwind
StyleDictionary.registerTransform({
  name: 'name/cti/tailwind',
  type: 'name',
  transform: (token) => {
    return cleanTokenPath(token.path).join('-');
  },
});

// Custom format for Tailwind config (ES modules) - using light mode values
StyleDictionary.registerFormat({
  name: 'tailwind/colors',
  format: ({ dictionary }) => {
    const colors = {};

    dictionary.allTokens.forEach((token) => {
      // Process color tokens (including those with mode metadata)
      if (token.type === 'color' || token.$type === 'color' || token.$variable_metadata?.modes) {
        const pathArray = cleanTokenPath(token.path);
        const colorValue = getColorValue(token, 'light');

        // Create nested object structure
        let current = colors;
        for (let i = 0; i < pathArray.length - 1; i++) {
          if (!current[pathArray[i]]) {
            current[pathArray[i]] = {};
          }
          current = current[pathArray[i]];
        }
        current[pathArray[pathArray.length - 1]] = colorValue;
      }
    });

    return `export const colors = ${JSON.stringify(colors, null, 2)};`;
  },
});

// Custom format for Tailwind config (CommonJS) - using light mode values
StyleDictionary.registerFormat({
  name: 'tailwind/colors-cjs',
  format: ({ dictionary }) => {
    const colors = {};

    dictionary.allTokens.forEach((token) => {
      // Process color tokens (including those with mode metadata)
      if (token.type === 'color' || token.$type === 'color' || token.$variable_metadata?.modes) {
        const pathArray = cleanTokenPath(token.path);
        const colorValue = getColorValue(token, 'light');

        // Create nested object structure
        let current = colors;
        for (let i = 0; i < pathArray.length - 1; i++) {
          if (!current[pathArray[i]]) {
            current[pathArray[i]] = {};
          }
          current = current[pathArray[i]];
        }
        current[pathArray[pathArray.length - 1]] = colorValue;
      }
    });

    return `module.exports = { colors: ${JSON.stringify(colors, null, 2)} };`;
  },
});

// Custom format for CSS custom properties with theme support
StyleDictionary.registerFormat({
  name: 'css/custom-properties-theme',
  format: ({ dictionary, options }) => {
    const theme = options?.theme || 'light';
    const selector = theme === 'dark' ? '.dark' : ':root';

    const cssVars = dictionary.allTokens
      .filter(
        (token) =>
          token.type === 'color' || token.$type === 'color' || token.$variable_metadata?.modes
      )
      .map((token) => {
        const name = cleanTokenPath(token.path).join('-');
        const colorValue = getColorValue(token, theme);
        return `  --color-${name}: ${colorValue};`;
      })
      .join('\n');

    return `${selector} {\n${cssVars}\n}`;
  },
});

// Custom format for Tailwind v4 @theme CSS with light/dark mode support
StyleDictionary.registerFormat({
  name: 'tailwind/v4-theme-modes',
  format: ({ dictionary }) => {
    const lightVars = [];
    const darkVars = [];
    const fontVars = [];

    // Read color files directly to avoid token collision issues
    // eslint-disable-next-line no-undef
    const lightColorsPath = path.join(process.cwd(), 'tokens/colors-light.json');
    // eslint-disable-next-line no-undef
    const darkColorsPath = path.join(process.cwd(), 'tokens/colors-dark.json');

    let lightColors = {};
    let darkColors = {};

    try {
      lightColors = JSON.parse(fs.readFileSync(lightColorsPath, 'utf8'));
      darkColors = JSON.parse(fs.readFileSync(darkColorsPath, 'utf8'));
    } catch (error) {
      // eslint-disable-next-line no-console, no-undef
      console.warn('Could not read color files directly:', error.message);
    }

    // Helper function to flatten nested color objects
    const flattenColors = (obj, prefix = '') => {
      const flattened = [];
      for (const [key, value] of Object.entries(obj)) {
        const cleanKey = key.replace(/^\$/, '').toLowerCase().replace(/_/g, '-');
        const newPrefix = prefix ? `${prefix}-${cleanKey}` : cleanKey;

        if (value && typeof value === 'object' && value.$value) {
          // This is a color token
          flattened.push({ name: newPrefix, value: value.$value });
        } else if (value && typeof value === 'object' && !value.$value) {
          // This is a nested object, recurse
          flattened.push(...flattenColors(value, newPrefix));
        }
      }
      return flattened;
    };

    // Process light colors
    const lightColorTokens = flattenColors(lightColors);
    lightColorTokens.forEach(({ name, value }) => {
      lightVars.push(`  --color-${name}: ${value};`);
    });

    // Process dark colors
    const darkColorTokens = flattenColors(darkColors);
    darkColorTokens.forEach(({ name, value }) => {
      darkVars.push(`  --color-${name}: ${value};`);
    });

    // Process other tokens (spacing, typography, etc.) from dictionary
    dictionary.allTokens.forEach((token) => {
      // Skip color tokens as we handled them above
      if (token.type === 'color' || token.$type === 'color') {
        return;
      }

      // Process spacing tokens
      if (token.type === 'spacing' || token.$type === 'spacing') {
        const pathArray = cleanTokenPath(token.path);
        const value = token.value || token.$value;
        const spacingName = pathArray[pathArray.length - 1]; // Get the spacing name (xs, sm, md, etc.)

        const varName = `--spacing-${spacingName}`;
        if (!fontVars.some((v) => v.includes(varName))) {
          fontVars.push(`  ${varName}: ${value};`);
        }
      }

      // Process border-radius tokens
      if (token.type === 'borderRadius' || token.$type === 'borderRadius') {
        const pathArray = cleanTokenPath(token.path);
        const value = token.value || token.$value;
        const radiusName = pathArray[pathArray.length - 1]; // Get the radius name (sm, md, lg, etc.)

        const varName = `--radius-${radiusName}`;
        if (!fontVars.some((v) => v.includes(varName))) {
          fontVars.push(`  ${varName}: ${value};`);
        }
      }

      // Process shadow tokens
      if (token.type === 'boxShadow' || token.$type === 'boxShadow') {
        const pathArray = cleanTokenPath(token.path);
        const value = token.value || token.$value;
        const shadowName = pathArray[pathArray.length - 1]; // Get the shadow name (xs, sm, md, etc.)

        const varName = `--shadow-${shadowName}`;
        if (!fontVars.some((v) => v.includes(varName))) {
          fontVars.push(`  ${varName}: ${value};`);
        }
      }

      // Process typography tokens
      if (
        token.type === 'typography' ||
        token.$type === 'typography' ||
        token.type === 'string' ||
        token.type === 'dimension' ||
        token.type === 'number' ||
        token.$type === 'string' ||
        token.$type === 'dimension' ||
        token.$type === 'number'
      ) {
        const pathArray = cleanTokenPath(token.path);
        const value = token.value || token.$value;

        // Create simplified CSS variable names for typography
        if (token.path.includes('fontFamily')) {
          // Single font family variable
          if (!fontVars.some((v) => v.includes('--font-family:'))) {
            fontVars.push(`  --font-family: "${value}";`);
          }
        } else if (token.path.includes('fontSize')) {
          // Extract size level: typography.h1.regular.fontSize -> h1
          const sizeLevel = pathArray[1]; // h1, h2, title1, etc.
          const varName = `--text-${sizeLevel}`;
          if (!fontVars.some((v) => v.includes(varName))) {
            fontVars.push(`  ${varName}: ${value};`);
          }
        } else if (token.path.includes('fontWeight')) {
          // Extract weight type: typography.h1.regular.fontWeight -> regular
          const weightType = pathArray[2]; // regular, medium, mediumBold
          let weightName;
          if (weightType === 'regular') {
            weightName = 'regular';
          } else if (weightType === 'medium') {
            weightName = 'medium';
          } else if (weightType === 'mediumbold') {
            weightName = 'bold';
          }
          const varName = `--font-weight-${weightName}`;
          if (weightName && !fontVars.some((v) => v.includes(varName))) {
            fontVars.push(`  ${varName}: ${value};`);
          }
        } else if (token.path.includes('lineHeight')) {
          // Extract size level: typography.h1.regular.lineHeight -> h1
          const sizeLevel = pathArray[1]; // h1, h2, title1, etc.
          const varName = `--leading-${sizeLevel}`;
          if (!fontVars.some((v) => v.includes(varName))) {
            fontVars.push(`  ${varName}: ${value};`);
          }
        }
      }
    });

    // Generate @theme block for Tailwind v4 (base theme variables)
    let css = '@theme {\n  --preflight: false;\n';
    if (fontVars.length > 0) {
      css += fontVars.join('\n') + '\n';
    }
    css += '}\n\n';

    // Generate light theme as default :root
    css += ':root {\n';
    css += lightVars.join('\n');
    css += '\n}\n\n';

    // Dark mode via class (manual toggle)
    css += '.dark {\n';
    css += darkVars.join('\n');
    css += '\n}';

    return css;
  },
});

export default {
  source: ['tokens/**/*.json'],
  platforms: {
    // Generate Tailwind v4 @theme CSS with integrated light/dark mode support
    'tailwind-v4': {
      transformGroup: 'css',
      buildPath: 'build/',
      files: [
        {
          destination: 'theme.css',
          format: 'tailwind/v4-theme-modes',
        },
      ],
    },
  },
};
