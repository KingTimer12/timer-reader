import path from "path"
import { defineConfig } from "@farmfe/core";
import tailwind from "@farmfe/js-plugin-tailwindcss";

// @ts-ignore process is a nodejs global
const host = process.env.TAURI_DEV_HOST;

// https://www.farmfe.org/docs/config/configuring-farm
export default defineConfig({
  plugins: ['@farmfe/plugin-react', tailwind()],
  compilation: {
    persistentCache: true,
    resolve: {
      alias: {
        "@": path.resolve(__dirname, "./src"),
      }
    }
  },
  clearScreen: false,
  
  server: {
    
    writeToDisk: true,
    port: 1420,
    strictPort: true,
    host: host || false,
    hmr: host
      ? {
          protocol: "ws",
          host,
          port: 1421,
          watchOptions: {
            ignored: ["**/node_modules/**"],
          }
        }
      : undefined,
  },
});
