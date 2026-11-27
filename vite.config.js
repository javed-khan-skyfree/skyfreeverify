import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";

const localPages = new Map([
  ["/pricing", "/pricing/index.html"],
  ["/pricing/", "/pricing/index.html"],
  ["/api", "/api/index.html"],
  ["/api/", "/api/index.html"],
  ["/contact", "/contact/index.html"],
  ["/contact/", "/contact/index.html"],
  ["/register", "/register/index.html"],
  ["/register/", "/register/index.html"],
  ["/login", "/login/index.html"],
  ["/login/", "/login/index.html"],
  ["/lost-password", "/lost-password/index.html"],
  ["/lost-password/", "/lost-password/index.html"],
  ["/telegram-gateway-api", "/telegram-gateway-api/index.html"],
  ["/telegram-gateway-api/", "/telegram-gateway-api/index.html"],
  ["/otp-via-whatsapp-for-uk-apps", "/otp-via-whatsapp-for-uk-apps/index.html"],
  ["/otp-via-whatsapp-for-uk-apps/", "/otp-via-whatsapp-for-uk-apps/index.html"],
  ["/whatsapp-sending-otp-with-auto-fallback-to-sms", "/whatsapp-sending-otp-with-auto-fallback-to-sms/index.html"],
  [
    "/whatsapp-sending-otp-with-auto-fallback-to-sms/",
    "/whatsapp-sending-otp-with-auto-fallback-to-sms/index.html",
  ],
  ["/cart", "/cart/index.html"],
  ["/cart/", "/cart/index.html"],
  ["/shop", "/shop/index.html"],
  ["/shop/", "/shop/index.html"],
]);

function localPagesRoute() {
  return {
    name: "local-pages-route",
    configureServer(server) {
      server.middlewares.use((req, _res, next) => {
        const pathname = (req.url || "").split("?")[0];
        const target = localPages.get(pathname);
        if (target) req.url = target;
        next();
      });
    },
  };
}

export default defineConfig({ plugins: [react(), localPagesRoute()] });
