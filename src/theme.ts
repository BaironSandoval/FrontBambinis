// src/theme.ts
import { extendTheme, ThemeConfig } from "@chakra-ui/react";

// Configuración inicial del tema
const config: ThemeConfig = {
  initialColorMode: "light", // Puedes cambiar a "dark" si prefieres modo oscuro por defecto
  useSystemColorMode: false,
};

// Paleta de colores personalizada (puedes modificar esto)
const colors = {
  teal: {
    50: "#e6fffa",
    100: "#b2f5ea",
    200: "#81e6d9",
    300: "#4fd1c5",
    400: "#38b2ac",
    500: "#319795", // Color principal
    600: "#2c7a7b",
    700: "#285e61",
    800: "#234e52",
    900: "#1d4044",
  },
  brand: {
    500: "#319795", // Puedes usar este como color principal de marca
  },
};

// Tipografía personalizada (opcional)
const fonts = {
  heading: `'Poppins', sans-serif`,
  body: `'Poppins', sans-serif`,
};

// Extiende el tema por defecto de Chakra
const theme = extendTheme({
  config,
  colors,
  fonts,
});

export default theme;
