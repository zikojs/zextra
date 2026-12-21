import { Notebook } from '@zikojs/notebook'
// const c0 = `import { 
//   MindMap, 
//   MindNode,
//   plainTextToMindNodes
//  } from "@zikojs/mind-elixir";

// const map = MindMap(
//   { 
//     height : '400px',
//     data : plainTextToMindNodes(
//   \`
//   - zikojs Ecosystem 
//     - ziko
//       - ziko
//       - create-ziko
//       - @zikojs/jsx
//       - @zikojs/vite-plugin-jsx
//       - @zikojs/html
//       - @zikojs/vite-plugin-html
//     - server
//       - @zikojs/server
//       - @zikojs/express
//       - @zikojs/fastify
//       - @zikojs/polka
//     - notebook
//       - @zikojs/notebook
//       - @zikojs/notebook-vite-resolver
//       - @zikojs/notebook-astro-resolver
//       - @zikojs/astro-notebook
//       - @zikojs/notebook-react-runtime
//     - mdx
//       - @zikojs/mdx
//       - @zikojs/vite-plugin-mdx
//     - zextra
//       - zextra
//       - @zikojs/mind-elixir
//       - @zikojs/lottie
//       - @zikojs/atropos
//       - @zikojs/mermaid
//     - rehype
//       - rehype-three
//       - rehype-youtube
//       - rehype-pdf
//       - rehype-3d-model
//     - icons 
//       - @zikojs/lucide
//       - @zikojs/fa
//       - @zikojs/
//     - 
//   \`)
//   }, 
// )`

const c0 = `import { 
  MindMap, 
  MindNode,
  plainTextToMindNodes
 } from "@zikojs/mind-elixir";

const map = MindMap(
  { 
    height : '400px',
    data : plainTextToMindNodes(
  \`
  - zikojs Notebook
    - Integrations
        - Zikojs
        - Astro
        - React 
        - Preact
        - Solid
        - Svelte
        - Vue
    - Runtimes
        - ziko (built in)
        - react
        - preact 
        - vue
        - svelte
        - pyodide
    - Module Resolvers
        - Vite
        - Astro 
        - CDN 
  \`)
  }, 
)`

export default function Page(){
    return Notebook({
        cells : [
            {
                code : c0
            }
        ]
    })
}
