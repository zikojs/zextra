import { defineConfig } from "vite"
import notebookViteResolver from '@zikojs/notebook-vite-resolver'
export default defineConfig({
  server: {
    host: '0.0.0.0'
  },
  plugins : [
    notebookViteResolver({
            modules: [
                "ziko",
                "ziko/dom",
                "ziko/hooks",
                "@zikojs/laeflet"
            ]
        }),
  ]
})
