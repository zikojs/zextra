import { Notebook } from '@zikojs/notebook'

export default function Page() {
  return Notebook({
    cells: [
      {
        code: `import { Sortable } from '@zikojs/sortable'
import { tags } from 'ziko/dom'

        const item = label => tags.li(label).style({
          background: '#f1f5f9',
          border: '1px solid #cbd5e1',
          borderRadius: '6px',
          cursor: 'grab',
          padding: '12px 16px'
        })

Sortable(
  {
    tag: 'ul',
    class: 'sortable-list',
    options: {
      animation: 150,
      onEnd(event) {
                console.log('New order:', [...event.to.children].map(item => item.textContent))
      }
    }
  },
          item('Drag this item'),
          item('Try changing the order'),
          item('SortableJS handles touch too')
).style({
  display: 'grid',
  gap: '8px',
  listStyle: 'none',
  margin: '0',
  padding: '0',
  width: 'min(100%, 420px)'
})
  `
      }
    ]
  })
}
