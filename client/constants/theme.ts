import { Platform } from "react-native";

const tintColorLight = "#FF9B7D";
const tintColorDark = "#FFB299";

export const Colors = {
  light: {
    text: "#2D2D2D",
    textSecondary: "#7A7A7A",
    buttonText: "#FFFFFF",
    tabIconDefault: "#9BA1A6",
    tabIconSelected: tintColorLight,
    link: "#FF9B7D",
    primary: "#FF9B7D",
    primaryDark: "#E6826A",
    backgroundRoot: "#FFFBF7",
    backgroundDefault: "#FFFFFF",
    backgroundSecondary: "#FFF5F0",
    backgroundTertiary: "#FFE8E0",
    success: "#4CAF50",
    warning: "#FF9800",
    error: "#E53935",
    offline: "#9E9E9E",
  },
  dark: {
    text: "#ECEDEE",
    textSecondary: "#9BA1A6",
    buttonText: "#FFFFFF",
    tabIconDefault: "#9BA1A6",
    tabIconSelected: tintColorDark,
    link: "#FFB299",
    primary: "#FFB299",
    primaryDark: "#FF9B7D",
    backgroundRoot: "#1F2123",
    backgroundDefault: "#2A2C2E",
    backgroundSecondary: "#353739",
    backgroundTertiary: "#404244",
    success: "#66BB6A",
    warning: "#FFA726",
    error: "#EF5350",
    offline: "#757575",
  },
};

export const CategoryColors = {
  rent: "#FFB74D",
  shopping: "#E53935",
  groceries: "#42A5F5",
  foodDrink: "#AB47BC",
  transport: "#26A69A",
  internet: "#7CB342",
  entertainment: "#FF7043",
  kids: "#FFEE58",
  clothes: "#FF7043",
  gifts: "#FFEB3B",
  sports: "#2196F3",
  fuel: "#5C6BC0",
  other: "#78909C",
};

export const ChartColors = [
  "#E53935",
  "#42A5F5",
  "#66BB6A",
  "#FFB74D",
  "#AB47BC",
  "#26A69A",
  "#FFEE58",
  "#FF7043",
];

export const Spacing = {
  xs: 4,
  sm: 8,
  md: 12,
  lg: 16,
  xl: 20,
  "2xl": 24,
  "3xl": 32,
  "4xl": 40,
  "5xl": 48,
  inputHeight: 48,
  buttonHeight: 52,
};

export const BorderRadius = {
  xs: 8,
  sm: 12,
  md: 18,
  lg: 24,
  xl: 30,
  "2xl": 40,
  "3xl": 50,
  full: 9999,
};

export const Typography = {
  h1: {
    fontSize: 32,
    lineHeight: 40,
    fontWeight: "700" as const,
  },
  h2: {
    fontSize: 28,
    lineHeight: 36,
    fontWeight: "700" as const,
  },
  h3: {
    fontSize: 24,
    lineHeight: 32,
    fontWeight: "600" as const,
  },
  h4: {
    fontSize: 20,
    lineHeight: 28,
    fontWeight: "600" as const,
  },
  body: {
    fontSize: 16,
    lineHeight: 24,
    fontWeight: "400" as const,
  },
  small: {
    fontSize: 14,
    lineHeight: 20,
    fontWeight: "400" as const,
  },
  link: {
    fontSize: 16,
    lineHeight: 24,
    fontWeight: "400" as const,
  },
};

export const Fonts = Platform.select({
  ios: {
    /** iOS `UIFontDescriptorSystemDesignDefault` */
    sans: "system-ui",
    /** iOS `UIFontDescriptorSystemDesignSerif` */
    serif: "ui-serif",
    /** iOS `UIFontDescriptorSystemDesignRounded` */
    rounded: "ui-rounded",
    /** iOS `UIFontDescriptorSystemDesignMonospaced` */
    mono: "ui-monospace",
  },
  default: {
    sans: "normal",
    serif: "serif",
    rounded: "normal",
    mono: "monospace",
  },
  web: {
    sans: "system-ui, -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, Helvetica, Arial, sans-serif",
    serif: "Georgia, 'Times New Roman', serif",
    rounded:
      "'SF Pro Rounded', 'Hiragino Maru Gothic ProN', Meiryo, 'MS PGothic', sans-serif",
    mono: "SFMono-Regular, Menlo, Monaco, Consolas, 'Liberation Mono', 'Courier New', monospace",
  },
});
