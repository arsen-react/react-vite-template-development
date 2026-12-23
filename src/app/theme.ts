import { theme as antdTheme, type ThemeConfig } from "antd";
import { ThemeMode } from "@/enums";

export const themes: Record<ThemeMode, ThemeConfig> = {
  [ThemeMode.Light]: {
    token: {
      colorPrimary: "#4F7212",
      // The tints Ant Design derives from this green are grey and too dark
      colorPrimaryBg: "#F1F7E1",
      colorPrimaryBgHover: "#E4EFC8",
      // The default red and grey are too light to read easily on white
      colorError: "#CF1322",
      colorTextDescription: "rgba(0, 0, 0, 0.6)",
    },
  },
  [ThemeMode.Dark]: {
    algorithm: antdTheme.darkAlgorithm,
    token: {
      colorPrimary: "#5F8716",
      colorPrimaryHover: "#5F7F16",
      colorError: "#FF7875",
    },
    components: {
      // The button green is too dark for text on a dark background
      Menu: { itemSelectedColor: "#A6CE39" },
      Pagination: {
        itemActiveColor: "#A6CE39",
        itemActiveColorHover: "#A6CE39",
      },
    },
  },
};
