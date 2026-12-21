import { Notebook } from '@zikojs/notebook'
export default function Page(){
    return Notebook({
        cells : [
            {
                code : `import { Mermaid } from '@zikojs/mermaid'
Mermaid(
    {
        theme : 'forest',
        title : 'Test',
        fontFamily : 'verdana',
        type : 'flowchart',
        direction : 'TD'
    },
     \`
          A[Zikojs] --> B[Component]
          B --> C[DOM]
          C --> D[Browser]
      \`
)`
            }
        ]
    })
}

// globalThis.m = Mermaid(
//     {
//         theme : 'forest',
//         title : 'Test',
//         fontFamily : 'verdana',
//         type : 'flowchart',
//         direction : 'TD'
//     },
//      `
//           A[Zikojs] --> B[Component]
//           B --> C[DOM]
//           C --> D[Browser]
//       `
// ).mount(document.body)