import type { Config } from "@react-router/dev/config";

export default {
  // GitHub Pages serves static files only; the app runs in the browser.
  ssr: false,
} satisfies Config;
