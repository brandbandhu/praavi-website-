import { defineConfig } from "vite";
import react from "@vitejs/plugin-react-swc";
import path from "path";
import { componentTagger } from "lovable-tagger";
import fs from "fs";
import { internalSeoPlugin } from "./scripts/lib/internalSeo.mjs";
import { aboutPagePlugin } from "./scripts/lib/aboutPage.mjs";
import { blogPagesPlugin } from "./scripts/lib/blogPages.mjs";
import { publicPagesPlugin } from "./scripts/lib/publicPages.mjs";

// https://vitejs.dev/config/
export default defineConfig(({ mode }) => ({
  build: {
    // The shared WhatsApp icon also needs a file URL in prerendered HTML.
    assetsInlineLimit: file => file.replace(/\\/g, "/").endsWith("/src/assets/whatsapp.svg") ? false : undefined,
  },
  server: {
    host: "::",
    port: 8080,
    hmr: {
      overlay: false,
    },
    proxy: {
      "/api": {
        target: "http://localhost:4000",
        changeOrigin: true,
      },
    },
  },
  plugins: [
    blogPagesPlugin(),
    aboutPagePlugin(),
    internalSeoPlugin(),
    react(),
    mode === "development" && componentTagger(),
    {
      name: "serve-landing-static",
      configureServer(server) {
        server.middlewares.use((req, res, next) => {
          const url = req.url || "";
          if (/^\/diwali-wishes\/?$/.test(url.split("?")[0])) {
            const filePath = path.resolve(__dirname, "public/diwali-wishes/index.html");
            if (fs.existsSync(filePath)) {
              res.setHeader("Content-Type", "text/html; charset=utf-8");
              res.end(fs.readFileSync(filePath, "utf-8"));
              return;
            }
          }
          if (url === "/landing" || url === "/landing/") {
            const filePath = path.resolve(__dirname, "public/landing/index.html");
            if (fs.existsSync(filePath)) {
              res.setHeader("Content-Type", "text/html; charset=utf-8");
              res.end(fs.readFileSync(filePath, "utf-8"));
              return;
            }
          }
          if (url === "/june-offer" || url === "/june-offer/") {
            const filePath = path.resolve(__dirname, "public/june-offer/index.html");
            if (fs.existsSync(filePath)) {
              res.setHeader("Content-Type", "text/html; charset=utf-8");
              res.end(fs.readFileSync(filePath, "utf-8"));
              return;
            }
          }
          if (url === "/thank-you" || url === "/thank-you/") {
            const filePath = path.resolve(__dirname, "public/thank-you/index.html");
            if (fs.existsSync(filePath)) {
              res.setHeader("Content-Type", "text/html; charset=utf-8");
              res.end(fs.readFileSync(filePath, "utf-8"));
              return;
            }
          }
          if (url === "/dm_quotation_maker-myadmin" || url === "/dm_quotation_maker-myadmin/") {
            const filePath = path.resolve(__dirname, "public/dm_quotation_maker-myadmin/index.html");
            if (fs.existsSync(filePath)) {
              res.setHeader("Content-Type", "text/html; charset=utf-8");
              res.end(fs.readFileSync(filePath, "utf-8"));
              return;
            }
          }
          next();
        });
      },
      configurePreviewServer(server) {
        server.middlewares.use((req, res, next) => {
          const url = req.url || "";
          if (/^\/diwali-wishes\/?$/.test(url.split("?")[0])) {
            const filePath = path.resolve(__dirname, "public/diwali-wishes/index.html");
            if (fs.existsSync(filePath)) {
              res.setHeader("Content-Type", "text/html; charset=utf-8");
              res.end(fs.readFileSync(filePath, "utf-8"));
              return;
            }
          }
          if (url === "/landing" || url === "/landing/") {
            const filePath = path.resolve(__dirname, "public/landing/index.html");
            if (fs.existsSync(filePath)) {
              res.setHeader("Content-Type", "text/html; charset=utf-8");
              res.end(fs.readFileSync(filePath, "utf-8"));
              return;
            }
          }
          if (url === "/june-offer" || url === "/june-offer/") {
            const filePath = path.resolve(__dirname, "public/june-offer/index.html");
            if (fs.existsSync(filePath)) {
              res.setHeader("Content-Type", "text/html; charset=utf-8");
              res.end(fs.readFileSync(filePath, "utf-8"));
              return;
            }
          }
          if (url === "/thank-you" || url === "/thank-you/") {
            const filePath = path.resolve(__dirname, "public/thank-you/index.html");
            if (fs.existsSync(filePath)) {
              res.setHeader("Content-Type", "text/html; charset=utf-8");
              res.end(fs.readFileSync(filePath, "utf-8"));
              return;
            }
          }
          if (url === "/dm_quotation_maker-myadmin" || url === "/dm_quotation_maker-myadmin/") {
            const filePath = path.resolve(__dirname, "public/dm_quotation_maker-myadmin/index.html");
            if (fs.existsSync(filePath)) {
              res.setHeader("Content-Type", "text/html; charset=utf-8");
              res.end(fs.readFileSync(filePath, "utf-8"));
              return;
            }
          }
          next();
        });
      },
    },
    publicPagesPlugin(),
  ].filter(Boolean),
  resolve: {
    alias: {
      "@": path.resolve(__dirname, "./src"),
    },
  },
}));
