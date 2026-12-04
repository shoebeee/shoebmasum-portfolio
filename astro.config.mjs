import { defineConfig } from "astro/config";

export default defineConfig({
  site: "https://shoebmasum.me",
  output: "static",
  build: {
    format: "directory"
  }
});
