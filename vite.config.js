import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
import tailwindcss from "@tailwindcss/vite";

// Hosts allowed to reach the dev server. In the Base44 sandbox the preview is
// served through a rotating proxy host, supplied via
// __VITE_ADDITIONAL_SERVER_ALLOWED_HOSTS (appended by Vite >= 6.1).
export default defineConfig({
  plugins: [react(), tailwindcss()],
  server: {
    host: "0.0.0.0",
    port: 3000,
    strictPort: true,
    // Bind mounts on Linux can miss native file events.
    watch: { usePolling: true, interval: 300 },
  },
});
