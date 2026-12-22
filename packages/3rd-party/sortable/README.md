# @zikojs/sortable

SortableJS integration for ZikoJS. `Sortable` creates a container whose child
elements can be reordered by dragging.

## Install

```bash
npm install @zikojs/sortable
```

## Usage

```js
import { Sortable } from '@zikojs/sortable'
import { tags } from 'ziko/dom'

const list = Sortable(
  {
    tag: 'ul',
    class: 'sortable-list',
    options: {
      animation: 150,
      onEnd(event) {
        console.log('Moved item from', event.oldIndex, 'to', event.newIndex)
      }
    }
  },
  tags.li('First item'),
  tags.li('Second item'),
  tags.li('Third item')
)

list.mount(document.body)
```

SortableJS options are passed through unchanged. The underlying SortableJS
instance is available as `list.sortable`; use `list.option(name, value)` to
update an option and `list.destroy()` to stop sorting and clean up.
